import {RolandStructuredObject} from "./RolandStructuredObject.js";
import {copyBuffer} from "./CopyBuffer.js";

/**
 * This file contains all the classes for the structured arrays in a Roland file.
 */

/**
 * Base class for all structured arrays.
 */
class RolandStructuredArrayBase extends RolandStructuredObject {
    /**
     *
     * @param file
     * @param data
     * @param start
     * @param length
     * @param parent
     * @param type
     * @param childArrayTypes if type is of an array, this is the child of that array
     */
    constructor(file, data,parent,start,length,type,...childArrayTypes) {
        super(file, data, parent, start, length);
        this.childType = type;
        this.childArrayTypes = childArrayTypes===undefined ? [] : childArrayTypes;
    }

    /**
     * Type of child object
     * @type {typeof RolandStructuredObject}
     */
    childType=null;

    /**
     * If the childType was an array type, this is the child types of that array
     */
    childArrayTypes=null;
    childObjectLength=undefined;
    childObjectCount=0;
    headerSize=0;

    /**
     * Get the names of the children (assuming they are RolandNamedObjects)
     */
    getNames() {
        let names=[];
        for (let child of this.children) {
            names.push(child.getName());
        }
        return names;
    }

    /**
     * Return first matching child or undefined if not found
     * @param {*} name 
     */
    findName(name) {
        for (let i=0; i<this.children.length; i++) {
            if (this.children[i].getName()===name) {
                return this.children[i];
            }
        }
        return undefined;
    }

    /**
     * Return first matching child index or undefined if not found
     * @param {*} name 
     */
    findNameIndex(name) {
            for (let i=0; i<this.children.length; i++) {
                if (this.children[i].getName()===name) {
                    return i;
                }
            }
            return undefined;
        }

    /**
     * Return an array of child indexes that do not match the name. Useful for finding items that are not 'INIT PATCH' for example.
     * @param {*} name 
     */
    findNotName(name) {
        let indexes=[];
        for (let i=0; i<this.children.length; i++) {
            if (this.children[i].getName()!==name) {
                indexes.push(i);
            }
        }
        return indexes;
    }

    /**
     * Return an array of child indexes that match the name. Useful for finding all items that are 'INIT PATCH' for example.
     * @param {*} name
     * @returns 
     */
    findAllOfName(name) {
        let indexes=[];
        for (let i=0; i<this.children.length; i++) {
            if (this.children[i].getName()===name) {
                indexes.push(i);
            }
        }
        return indexes;
    }

    toString() {
        return `${this.description} ${this.childType} ${this.childArrayTypes} ${this.childObjectCount} ${this.childObjectLength} ${this.headerSize}`;
    }   
}

/**
* An array of objects, variable in size with variable sized header
* Uint32 count
* Uint32 object size
* Uint32 this header size (at least 16)
* Uint32 random
*/
export class RolandStructuredVariableArray extends RolandStructuredArrayBase {
    /**
     *
     * @param file
     * @param data
     * @param start
     * @param length
     * @param parent
     * @param type
     * @param childArrayTypes if type is of an array, this is the child of that array
     */
    constructor(file, data,parent,start,length,type,...childArrayTypes) {
        super(file,data,parent,start,length,type,...childArrayTypes);
    }

    nestedLoad(lc) {
        this.childObjectCount = this.getUint32(0);
        this.childObjectLength = this.getUint32(4 );
        this.ownedLength = this.headerSize = this.getUint32(8);
                
        this.loadArrayChildren(lc);

        if (this.childObjectCount>0 && this.childObjectLength>0)
            this.child = this.children[0];
    }

    /**
     * Set the length of the item in the array. Generally you do no need to do this as lengths in arrays are fixed
     * But more specialised/bastardised arrays may need to do this as its the length of the data not the child.
     * @param {Number} length 
     */
    setItemLength(length) {
        console.log(`setItemLength: ${length}`);
        this.setInt32(4,length);
    }

    /**
     * Load the children of the array.
     * @param lc
     * @returns address after last child
     */
    loadArrayChildren(lc) {
        let start = this.start + this.headerSize;

        if (this.childType !== undefined && this.childObjectLength > 0) {
            for (let i = 0; i < this.childObjectCount; i++) {
                let child = new this.childType(this.file, this.data, this, start, this.childObjectLength, ...this.childArrayTypes);
                child.childIndex = i;
                child.nestedLoad(lc);
                this.children.push(child);
                start += this.childObjectLength;
            }
        }
        return start;
    }

    /**
     * Add a child to the array.
     * @param child
     */
    addChild(child) {
        this.childObjectCount++;
        if ( this.getUint32(4)===0 && this.children.length==0) {
            this.setInt32(4, child.length);
            this.length += child.length;
        } else {
            this.length += this.childObjectLength;
            this.setInt32(0, this.childObjectCount);
        }
        this.children.push(child);
        // if its a new single item object and we have no length (i.e. empty USDa)

        if (this.children.length==1)
            this.child=child;
        else
            this.child=undefined;
    }

    /**
     * only for single array item
     * @param length
     */
    addSingleItemLength(length) {
        if (this.children.length!=1)
            throw "addSingleItemLength should only be called on a RolandStructuredArray with a single item";
        this.length+=length;
        this.setInt32(4,this.length-16);        // remove header
    }

    toString() {
        return `${this.description} ${this.childType} ${this.childArrayTypes} ${this.childObjectCount} ${this.childObjectLength} ${this.headerSize}`;
    }   
}

/**
 * An array of objects, fixed in size with no header
 */
export class RolandFixedArray extends RolandStructuredArrayBase {
    /**
     *
     * @param file
     * @param data
     * @param start
     * @param length
     * @param parent
     * @param count
     * @param type
     * @param childArrayTypes if type is of an array, this is the child of that array
     */
    constructor(file, data,parent,start,childObjectCount,type,...childArrayTypes) {
        super(file,data,parent,start,0,type,...childArrayTypes);
        this.childObjectCount = childObjectCount;
        this.childObjectLength = new type(null,null,null,0,type,...childArrayTypes).length;
        this.ownedLength=0;
        this.length = this.childObjectLength*this.childObjectCount;
    }

    nestedLoad(lc) {
        this.ownedLength = 0;
        if (this.childType!==undefined) {
            let start = this.start;
            for(let i=0; i<this.childObjectCount; i++) {
                let child = new this.childType(this.file,this.data,this,start,this.childObjectLength, ...this.childArrayTypes);
                child.childIndex=i;
                child.nestedLoad(lc);
                this.children.push(child);
                start += this.childObjectLength;
            }
        }
    }
}
