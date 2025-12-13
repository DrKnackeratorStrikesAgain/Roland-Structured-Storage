import ZenProperties from "./ZenCore/ZenProperties.js";
import {copyBuffer} from "./CopyBuffer.js";
import log from 'loglevel';

// change for gh

export const BlockChangeType = Object.freeze({
    sameItem:0,
    newItem:1,
    deletedItem:2
})

export class ChangedItem {
    constructor(blockChangeType, bytesChanged, lengthChanged, leftItem, rightItem) {
        this.blockChangeType = blockChangeType;
        this.bytesChanged = bytesChanged;
        this.lengthChanged = lengthChanged;
        this.leftItem = leftItem;
        this.rightItem = rightItem;
    }

    blockChangeType=0;
    bytesChanged=false;
    lengthChanged=false;

    leftItem=null;
    rightItem=null;
}

let displayModifiers = {
    plusOne: (value) => {
        return `${value} (${value + 1})`;
    },
  
};
/**
 *
 */
export class RolandStructuredObject {
    /*@type RolandStructuredFile*/
    file = null;
    /*@type DataView*/
    data = null;
    /**
     * start of this data in dataView
     * @type {null}
     */
    start = null;
    length = null;
    /**
     * How much of the total length is 'owned' by this enclosing object.
     * E.g. length of children - length.
     * @type {Number}
     */
    ownedLength = null;
    /*@type RolandStructuredObject*/
    parent = null;
    /*@type {RolandStructuredObject[]}*/
    children = [];
    description = undefined;
    childIndex = undefined;
    childIndexName = undefined;

    propertiesName = undefined;
    /**
     * New absolute position in new generated buffer
     * @type {*}
     */
    calculatedNewPosition = undefined;

    suppressCompare = false;
    suppressHex = false;

    /**
     *
     * @param file
     * @param data
     * @param parent
     * @param start
     * @param length
     * @param description used if nothing else available
     */
    constructor(file, data, parent, start, length, description) {
        this.file = file;
        this.data = data;
        this.start = start;
        this.ownedLength = this.length = length;
        this.parent = parent;
    }

    createChild(type, start, length, ...params) {
        return new type(this.file, this.data, this, start, length, ...params);
    }

    /**
     * Create, load and push child. returns New start address
     * @param lc
     * @param childType
     * @param start
     * @param params
     * @returns new start address
     */
    createAndLoadChild(lc, childType, start, ...params) {
        let child;
        child = new childType(this.file, this.data, this, start, ...params);

        child.nestedLoad(lc);
        this.children.push(child);
        return start + child.length;
    }

    /**
     * load item and children
     * @param lc loadContext
     */
    nestedLoad(lc) {
    }

    getString(offset, length) {
        let arr = new Uint8Array(this.data.buffer, this.start + offset, length);
        return String.fromCharCode.apply(String, arr);
    }

    getUint32(offset) {
        return this.data.getUint32(this.start + offset, true);
    }

    getUint16(offset) {
        return this.data.getUint16(this.start + offset, true);
    }

    getUint8(offset) {
        return this.data.getUint8(this.start + offset);
    }

    getInt32(offset) {
        return this.data.getInt32(this.start + offset, true);
    }

    getInt16(offset) {
        return this.data.getInt16(this.start + offset, true);
    }

    getInt8(offset) {
        return this.data.getInt8(this.start + offset);
    }

    setInt32(offset,value) {
        return this.data.setInt32(this.start + offset,value, true);
    }

    setInt16(offset,value) {
        return this.data.setInt16(this.start + offset,value, true);
    }

    setInt8(offset,value) {
        return this.data.setInt8(this.start + offset,value);
    }

    // Define the allowed characters for name string
    static allowedChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&'()+-.=@[]^_`{} ";
    // Create a regular expression from the allowed characters
    static allowedCharsRegex = new RegExp(`^[${this.allowedChars.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')}]*$`);

    /**
     * Sanitze textinput to allowable characters. Trims to 16 chars.
     * @param input
     * @returns {*}
     */
    static sanitizeText(input) {
        return input.split('').filter(char => RolandStructuredObject.allowedChars.includes(char)).join('').substring(0,16);
    }

    /**
     *
     * @param other
     * @param changeList
     */
    compareWith( other, changeList ) {
        if (this.suppressCompare)
            return;

        if (this.ownedLength!==other.ownedLength) {
            changeList.push( new ChangedItem(BlockChangeType.sameItem,false,true,this,other))
            return;
        }

        // Compare each byte
        let left = this.start;
        let right = other.start;
        for (let i = 0; i < this.ownedLength; i++) {
            if (this.data.getUint8(left++) !== other.data.getUint8(right++)) {
                changeList.push( new ChangedItem(BlockChangeType.sameItem,true,false,this,other))
                break;
            }
        }

        let maxChildrenLength = Math.max(this.children.length, other.children.length)
        for(let i=0;i<maxChildrenLength;i++ ) {
            if (i>=this.children.length) {
                changeList.push(new ChangedItem(BlockChangeType.deletedItem, false, false, undefined,other.children[i]))
                continue;
            }

            if (i>=other.children.length) {
                changeList.push(new ChangedItem(BlockChangeType.deletedItem, false, false,  this.children[i],undefined))
                continue;
            }

            this.children[i].compareWith(other.children[i],changeList);
        }
    }

    /**
     * Get the full name of the object, walking up through parents (separated by periods) adding in the
     * name if is a ZenNamedObject or child index if part of a RolandStructuredArrayBase
     * @returns {string} full name
     */
    getFullName() {
        let name = "";
        let obj = this;
        let child = undefined;
        while (obj) {
            let localName = obj.constructor.name;

            if (child && child.childIndex!==undefined)
                localName += "[" + (child.childIndexName ? child.childIndexName: child.childIndex) + "]";

            if (obj.getName!==undefined)
                localName += ' "'+obj.getName()+'"';

            if (obj.description)
                localName += ' '+obj.description;
            name = localName+(name.length>0 ? ("."+name) : "");

            child = obj;
            obj = obj.parent;
        }
        return name;

    }

    /**
     *
     * @param descriptions
     */
    setChildDescriptions(descriptions) {
        for(let i=0; i<descriptions.length && i<this.children.length;i++)
            this.children[i].description = descriptions[i];
    }

    /**
     * Go down the objects calculating the length
     * calculatedNewPosition is the new abosolute position in the new buffer. Only really useful for chunks as only thing
     * with an absolute position.
     */
    calculateLength(destination) {
        this.calculatedNewPosition = destination;
        destination+=this.ownedLength

        let length = this.ownedLength;
        this.children.forEach( (child) => {
            let childLength = child.calculateLength(destination);
            length += childLength;
            destination += childLength;
        });
        this.length = length;
        return length;
    }

    /**
     * nested function to copy this object's owned length, then all its children to a new DataView
     * @param destination
     * @param dv
     * @return new destination, i.e. after this object has been written
     */
    writeDataToView( destination, dv) {
        destination = copyBuffer(destination, dv, this.start, this.data, this.ownedLength);

        this.children.forEach( (child) => {
            destination = child.writeDataToView( destination, dv );
        })
        return destination;
    }

    /**
     * Overwrite the data of this object with the data of another object
     * @param {RolandStructuredObject} source 
     */
    overwriteDataSameSize( source ) {
        if (this.ownedLength!==source.ownedLength || this.length!==source.length)
            throw `Cannot overwrite data of ${this.getFullName()} with ${source.getFullName()} because they have different lengths`;

        copyBuffer(this.start, this.data, source.start, source.data, this.length);
    }

    /**
     * Check if the properties name is a group, not a block
     * @returns {boolean} true if the properties name is a group, false if it is a block
     */
    isPropertiesAGroup() {
        return ZenProperties.groups[this.propertiesName]!==undefined;
    }

    /**
     * Get the named properties (or all if propList undefined) only with information
     * for display/edit added to propList if there is one
     * @param {undefined|Map} propList
     * @param {undefined|Array} propDefs
     */
    getProperties( propDefs=undefined, propList=undefined ) {
        let rv= new Map();

        const block = ZenProperties.blocks[this.propertiesName];
        block.parameters.forEach( (parameter) => {
            if (propList && !propList.includes(parameter.id))
                return;
            rv.set(parameter.id,this.getBlockPropertyValue(0,parameter,true));
            if (propDefs && !propDefs.has(parameter.id))
                propDefs.set(parameter.id,parameter);
        })

        return rv;
    }

    /**
     * Find a property in (default) the current object block, otherwise check other block
     * @param propertyName
     * @param overrideBlock
     * @returns {*}
     */
    findPropertyInBlock(propertyName, overrideBlock=undefined) {
        let props = overrideBlock ? ZenProperties.blocks[overrideBlock] : ZenProperties.blocks[this.propertiesName];
        let param = props.paramLookup[propertyName];
        if (!param)
            throw `Invalid property name ${propertyName}`;
        return param;
    }

    /**
     *
     * @param propertyName
     * @param value
     */
    setBlockPropertyString( propertyName, value) {
        let prop = this.findPropertyInBlock(propertyName);

        value = value.substring(0,16);
        value = value.padEnd(16," ");

        let byteOffset = prop.byteOffset;
        for(let i=0;i<16;i++) {
            const c = value.codePointAt(i) <128 ? value.codePointAt(i) : ' ';
            this.setInt8(byteOffset++,c);
        }
    }

    /**
     * Set an integer value on a property
     * @param propertyName
     * @param value {Number}
     * @param groupOffset offset of address from this point, from a group
     */
    setBlockPropertyRaw( propertyName, value , groupOffset=undefined) {
        let prop = this.findPropertyInBlock(propertyName);

        if (groupOffset===undefined)
            groupOffset=0;

        switch(prop.lengthBytes) {
            case 1:
                this.setInt8( groupOffset + prop.byteOffset,value);
                break;
            case 2:
                this.setInt16(groupOffset + prop.byteOffset,value);
                break;
            case 4:
                this.setInt32(groupOffset + prop.byteOffset,value);
                break;
        }
    }

    /**
     *
     * @param blockName
     * @param blockIndex
     * @param propertyName
     * @param value
     */
    setGroupPropertyRaw( blockName, blockIndex, propertyName, value ) {
        let group = this.findBlockInGroup(blockName);
        let blockByteOffset = group.byteOffset[blockIndex];
        let prop = this.findPropertyInBlock( propertyName, blockName );

        log.debug(`setGroupPropertyRaw ${propertyName} ${value} ${prop.byteLength} ${blockByteOffset} ${prop.byteOffset} ${this.start.toString(16)} ${(this.start+prop.byteOffset+blockByteOffset).toString(16)}`);

        switch(prop.lengthBytes) {
            case 1:
                this.setInt8( blockByteOffset + prop.byteOffset,value);
                break;
            case 2:
                this.setInt16(blockByteOffset + prop.byteOffset,value);
                break;
            case 4:
                this.setInt32(blockByteOffset + prop.byteOffset,value);
                break;
        }
    }

    /**
     *
     * @param blockName
     * @param blockIndex
     * @param propertyName
     * @param indexisOffset if true, blockIndex is an offset from the start of the block, otherwise it is an index
     */
    getGroupPropertyRaw( blockName, blockIndex, propertyName, indexisOffset=false ) {
        let group = this.findBlockInGroup(blockName);
        let blockByteOffset = indexisOffset ? blockIndex :group.byteOffset[blockIndex];
        let prop = this.findPropertyInBlock( propertyName, blockName );


        switch(prop.lengthBytes) {
            case 1:
                return this.getInt8( blockByteOffset + prop.byteOffset);
                break;
            case 2:
                return this.getInt16(blockByteOffset + prop.byteOffset);
                break;
            case 4:
                return this.getInt32(blockByteOffset + prop.byteOffset);
                break;
        }
        throw `Invalid property length bytes ${prop.lengthBytes}`;
    }

    /**
     * Get raw value of block associated with this item. propertiesName must be a block and it starts at 0 offset
     * @param propName
     * @returns {*}
     */
    getBlockPropertyRaw( propName ) {
        let prop = this.findPropertyInBlock( propName );
        return this.getBlockPropertyValue(0,prop,true);
    }
 
    /**
     * Get value of block associated with this item. propertiesName must be a block and it starts at 0 offset
     * @param propName
     * @returns {*}
     */
    getBlockProperty( propName ) {
        let prop = this.findPropertyInBlock( propName );
        return this.getBlockPropertyValue(0,prop);
    }
    /**
     *
     * @param blockName
     * @returns {*}
     */
    findBlockInGroup( blockName ) {
        let props = ZenProperties.groups[this.propertiesName].blockLookup[blockName];
        if (!props)
            throw `Invalid property block name ${blockName}`;
        return props;
    }

    /**
     * Generates an HTML list of the properties of this RolandStructuredObject.
     * If another RolandStructuredObject is provided for comparison, differing values are highlighted.
     * @param {RolandStructuredObject} compareWith - Another RolandStructuredObject to compare values with.
     * @returns {string} - The generated HTML.
     */
    generateHtmlPropertyList(compareWith = null) {
        const propertiesName = this.propertiesName;
        if (ZenProperties.blocks[this.propertiesName])
            return this.generateBlockHtml(0,this.propertiesName, compareWith);

        const group = ZenProperties.groups[propertiesName];
        if (!group)
            return "";

        let html='';

        // Process each block in the group or the block itself
        for (const block of group.blocks) {
            if (block.count === 1) {
                // Single block case
                html += this.generateBlockHtml(block.byteOffset[0],block.blockName, compareWith);
            } else {
                let subBlock = ZenProperties['blocks'][block.blockName];
                html += "<table class='subBlock'><tr><td></td>";
                for(let i=0; i<block.count;i++)
                    html+=`<td>${i+1}</td>`
                html += "</tr><tr>";
                subBlock.parameters.forEach( (prop) => {
                    if (!/NAME_(1[0-6]|[2-9])/.test(prop.id)) {
                        html+=`<tr><td>${prop.description}</td>`;

                        for(let i=0; i<block.count;i++) {
                            let blockByteOffset = block.byteOffset[i];
                            const value = this.getBlockPropertyValue(blockByteOffset, prop);
                            const compareValue = compareWith ? compareWith.getBlockPropertyValue(blockByteOffset, prop) : null;
                            let changed = compareWith ? value !== compareValue : false;
                            if (changed)
                                html += `<td><ch>${value}</ch></td>`;
                            else
                                html += `<td>${value}</td>`;
                        }
                    }
                    html+="</tr>\r\n";
                });
                html += "</table>"
            }
        }

        return html;
    }

    /**
     * Generates HTML for a single block's properties.
     * @param blockByteOffset
     * @param {string} blockName - The block definition from ZenProperties.
     * @param {RolandStructuredObject} compareWith - Another RolandStructuredObject to compare values with.
     * @returns {string} - The generated HTML.
     */
    generateBlockHtml(blockByteOffset,blockName, compareWith) {
        const blockDetails = ZenProperties.blocks[blockName];
        let html="<table class='blockProperties'>";
        blockDetails.parameters.forEach(prop => {
            if (!/NAME_(1[0-6]|[2-9])/.test(prop.id)) {
                const value = this.getBlockPropertyValue(blockByteOffset, prop);
                const compareValue = compareWith ? compareWith.getBlockPropertyValue(blockByteOffset, prop) : null;
                let changed = compareWith ? value !== compareValue : false;
                if (changed)
                    html += `<tr><td><ch>${prop.description}:</ch></td><td><ch>${value}</ch></td></tr>`;
                else
                    html += `<tr><td>${prop.description}:</td><td>${value}</td></tr>`;
            }
        });
        html+="</table>";
        return html;
    }

    /**
     * Retrieves the value of a property within a block.
     * Handles special cases for NAME_1 ... NAME_16 by returning the full string.
     * @param blockByteOffset
     * @param {Object} prop - The property definition from ZenProperties.
     * @param raw {boolean} - If true, return the raw value without any processing.
     * @returns {any} - The property value.
     */
    getBlockPropertyValue(blockByteOffset, prop,raw=false) {
        const offset = blockByteOffset + prop.byteOffset;

        // Handle NAME_1 ... NAME_16 properties
        if (/^NAME_\d+$/.test(prop.id)) {
            // Assuming the lengthBytes property defines the total length of the name
            return this.getString(offset, 16).trimEnd();
        }

        let val;
        switch (prop.lengthBytes) {
            case 1: val = this.getInt8(offset); break;
            case 2: val = this.getInt16(offset); break;
            case 4: val = this.getInt32(offset); break;
            default: return null; // Handle other cases or errors
        }
        if (raw)
            return val;
        if (prop.values) {
            let valString = prop.values[ val-prop.dataRange[0] ];
            if (valString===undefined)
                valString = `Invalid value ${val}`;
            return valString;
        }
        if (prop.displayModifier) {
            if (typeof prop.displayModifier === 'function') {
                val = prop.displayModifier(val,this,blockByteOffset);
            } else {
                if (!displayModifiers[prop.displayModifier])
                    throw `Invalid display modifier ${prop.displayModifier}`;
                else
                    prop.displayModifier = displayModifiers[prop.displayModifier];
                val = prop.displayModifier(val,this,blockByteOffset);
            }
        }
        return val;
    }

    /**
     * Wraps the value in <ch> tags if it differs from the comparison value.
     * @param {any} value - The current value.
     * @param {any} compareValue - The value to compare against.
     * @returns {string} - The original or wrapped value.
     */
    wrapIfDifferent(value, compareValue) {
        if (compareValue !== null && value !== compareValue) {
            return `<ch>${value}</ch>`;
        }
        return value;
    }

    /**
     * Convert a 0 based number to a Roland patch string (XX-YY)
     * @param {*} num 
     * @param {*} maxPatch 
     * @returns {string}     XX-YY
     */
    static toRolandPatch(num, maxPatch = 8) {
        const bank = Math.floor(num / maxPatch) + 1;  // Bank number (1-based)
        const patch = (num % maxPatch) + 1;           // Patch number (1-based)
      
        // Format with leading zeros to "XX-YY"
        const bankStr = String(bank).padStart(2, "0");
        const patchStr = String(patch).padStart(2, "0");
        return `${bankStr}-${patchStr}`;
      }

      /**
       * Add a display modifier
       * @param {string} modifierName 
       * @param {function} modifierFunction
       */
      static addDisplayModifier(modifierName, modifierFunction) {
        displayModifiers[modifierName] = modifierFunction;
      }
}

/**
 *
 */
export class RolandStructuredNamedObject extends RolandStructuredObject {
    stringAddress=0;

    constructor(file, data, parent, start, length,stringAddress=0) {
        super(file, data, parent, start, length);
        this.stringAddress=stringAddress;
    }

    getName() {
        return this.getString(this.stringAddress, 16).trimEnd();
    }

    setName(value) {
        value = value.replace(/[^\x20-\x7F]/g, "");
        value = value.substring(0,16);
        value = value.padEnd(16," ");

        for(let i=0;i<16;i++) {
            const c = value.codePointAt(i) || ' ';
            this.setInt8(this.stringAddress+i,c);
        }
    }
}
