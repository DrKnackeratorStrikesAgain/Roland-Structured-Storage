import {BlockChangeType, ChangedItem, RolandStructuredObject} from "./RolandStructuredObject.js";
import {RolandStructuredVariableArray} from "./RolandStructuredArray.js";
import {MCUSD} from "./MC-VL/MCUSD.js";
import log from 'loglevel';

/**
 * Represents a chunk header in a Roland structured file.
 * Contains metadata about a data chunk including its tag name, model, start position, and length.
 */
export class ChunkHeader {
    /** @type {string} The tag name identifying the chunk type */
    tagName;
    /** @type {string} The model identifier for the chunk */
    model;
    /** @type {number} The starting byte offset of the chunk data */
    start;
    /** @type {number} The length of the chunk data in bytes */
    length;
    /** @type {RolandStructuredObject} The structured object representation of this chunk */
    structuredObject;

    /**
     * Creates a new ChunkHeader instance.
     * @param {string} tagName - The tag name identifying the chunk type
     * @param {string} model - The model identifier for the chunk
     * @param {number} start - The starting byte offset of the chunk data
     * @param {number} length - The length of the chunk data in bytes
     */
    constructor(tagName, model, start, length) {
        this.tagName = tagName;
        this.model = model;
        this.start = start;
        this.length = length;
    }
}

/**
 * Represents a Roland structured file that contains multiple data chunks.
 * Extends RolandStructuredObject to provide file-level operations and chunk management.
 */
export class RolandStructuredFile extends RolandStructuredObject {
    /** @type {string|null} The type of the file */
    fileType = null;
    /** @type {string|null} The subtype of the file */
    fileSubType = null;
    /** @type {string|null} The name of the file */
    fileName = null;
    /** @type {number} The number of chunks in the file */
    numChunks = 0;
    /** @type {number} The starting offset of chunk headers */
    chunkHeaderStart = 16;
    /**
     * @type {ChunkHeader[]}
     */
    chunkHeaders = [];
    /**
     * @type {Map<string, ChunkHeader>}
     */
    chunkHeaderMap = new Map();

    /**
     * Don't call this directly, use the static function create
     * @param {File} file - The file object
     * @param {DataView} data - The data view containing the file content
     * @param {string} fileName - The name of the file
     * @param {string} fileType - The type of the file
     * @param {string} fileSubType - The subtype of the file
     */
    constructor(file, data, fileName, fileType, fileSubType) {
        super(file, data, undefined, 0, data.byteLength);
        this.fileName = fileName;
        this.fileType = fileType;
        this.fileSubType = fileSubType;
    }

    /**
     * Calculate the number of chunks in the file, depends on the file type.
     * May adjust the chunkDataStart value.
     */
    calcNumChunks() {
        throw new Error("calcNumChunks pure virtual call");
    }

    /**
     * Load the object (and sub objects) from the view data
     * @override
     * @param {any} lc - Load context parameter
     * @returns {string[]} Array containing the file type
     */
    nestedLoad(lc) {
        this.calcNumChunks();
        // this is 16 bytes starting at 0 which is a header
        // then a number of 16 byte chunk descriptors

        if (this.numChunks>10 || this.numChunks<2) {
            throw "Invalid file format";
        }

        this.ownedLength = this.chunkHeaderStart+this.numChunks*16;

        this.readChunkHeaders();
        this.readChunks(lc);
        
        return [this.fileType];
    }

    /**
     * Read the chunk header data in, these point to their data items
     */
    readChunkHeaders() {
        let offset=16;      // start at 16
        for(let i = 0; i < this.numChunks; i++) {
            let ch = new ChunkHeader( this.getString(offset,4),
                this.getString(offset+4,4),
                this.getUint32(offset+8),
                this.getUint32(offset+12) );

            if (ch.length>this.length || ch.start+ch.length>this.length)
                throw "Invalid file format";

            this.chunkHeaders.push( ch );
            this.chunkHeaderMap.set(ch.tagName,ch);
            offset+=16;
        }
    }

    /**
     * The USDa chunk might just be a variable array with no objects
     * @returns {MCUSD} The USDa chunk object
     */
    getOrCreateUSDa() {
        let USDa = this.getChunkFirstChild("USDa");
        if (USDa)
            return USDa;

        let data = MCUSD.createNewBuffer();
        let parentArray = this.chunkHeaderMap.get("USDa").structuredObject;
        USDa = new MCUSD(this, data, parentArray,0, data.byteLength );
        parentArray.addChild(USDa);
        return USDa;
    }

    /**
     * Check if the file contains a chunk with the specified tag name
     * @param {string} tagName - The tag name to check for
     * @returns {boolean} True if the chunk exists, false otherwise
     */
    hasChunk(tagName) {
        return this.chunkHeaderMap.has(tagName);
    }

    /**
     * Get the first child of a hunk by its tag name
     * @param {string} tagName - The tag name of the chunk to retrieve
     * @returns {RolandStructuredArray} The chunk object, or undefined if not found
     */
    getChunkFirstChild(tagName) {
        return this.chunkHeaderMap.get(tagName).structuredObject.children[0];
    }

    /**
     * Get the raw chunk by its tag name. 99.99% of the time this will be a RolandStructuredVariableArray
     * @param {string} tagName - The tag name of the chunk to retrieve
     * @returns {RolandStructuredArray} The chunk object, or undefined if not found
     */
    getChunk(tagName) {
        return this.chunkHeaderMap.get(tagName).structuredObject;
    }
    
    /**
     * Get the class for a chunk
     * @param {string} tagName 
     * @param {string} model 
     * @returns {Array} [ parentArrayClass, class ]
     */
    getChunkClass(tagName, model) {
        let rv=[ RolandStructuredVariableArray,RolandStructuredObject ];
        return rv;
    }

    /**
     * Read chunks and create child objects.
     * @param {any} lc - Load context parameter
     */
    readChunks(lc) {
        for(let ch of this.chunkHeaders) {
            let chunk = null;

            let [parentArrayClass, childClass] = this.getChunkClass(ch.tagName, ch.model);

            chunk = new parentArrayClass(this,this.data,this,ch.start,ch.length,childClass);

            if (chunk!=null) {
                ch.structuredObject = chunk;
                chunk.description = ch.tagName+" Chunk";
                this.children.push(chunk);
                // DUMY is 0 length at end of file
                if (ch.length>0)
                    chunk.nestedLoad(lc);
            }
        }
    }

    /**
     * Compare this file with another RolandStructuredFile and record differences
     * @param {RolandStructuredFile} other - The other file to compare with
     * @param {ChangedItem[]} resultsArray - Array to store the comparison results
     */
    compareWith(other, resultsArray) {
       let differences = [];
       let additions = [];
       let removals = [];

       for( let [key,value] of other.chunkHeaderMap )
           if (!this.chunkHeaderMap.has(key))
               resultsArray.push( new ChangedItem(BlockChangeType.newItem,false,false,null,other));

       for( let [key,value] of this.chunkHeaderMap )
           if (!other.chunkHeaderMap.has(key))
               resultsArray.push( new ChangedItem(BlockChangeType.deletedItem,false,false,null,other));

       for( let [key,chunk] of this.chunkHeaderMap )
        if (other.chunkHeaderMap.has(key))
            this.chunkHeaderMap.get(key).structuredObject.compareWith(other.chunkHeaderMap.get(key).structuredObject, resultsArray);
    }

    /**
     * Prepare the output data view for writing the file
     * @return {DataView} The prepared data view
     */
    prepareOutputDataView( ) {
        let returnedLength = this.calculateLength(0);
        console.log(`File length After Calculate Length: ${returnedLength}`);

        // update chunkHeaders with right size and length;
        let address = 24;      // first chunk address point. 16 bytes head + 8 bytes tag.
        this.children.forEach( (chunk) => {
            this.setInt32(address, chunk.calculatedNewPosition);
            this.setInt32(address +4, chunk.length);
            address+=16;
        });

        let dv = new DataView(new ArrayBuffer(this.length));

        console.log(`DataView length After Calculate Length: ${this.length}`);
        this.writeDataToView(0, dv);

        return dv;
    }

    /**
     * Dump information about all child objects to the console
     */
    dump() {
        this.children.forEach( (child) => {
            log.debug(`${child.constructor.name} ${child.description} ${child.start} ${child.start.toString(16)} ${child.length} ${child.length.toString(16)} `);
        })
    }

}

/**
 * Header type 'A'.
 * Chunk header start at 16 bytes
 * 16 bits LE at byte 0 is number of bytes (after this) to the start of chunk data.
 * numChunks = (this.getUint16(0) + 2 - 16) / 16;
 */
export class RolandStructuredFileHeaderA extends RolandStructuredFile {
    /**
     * Creates a new RolandStructuredFileHeaderA instance.
     * @param {File} file - The file object
     * @param {DataView} data - The data view containing the file content
     * @param {string} fileName - The name of the file
     * @param {string} fileType - The type of the file
     * @param {string} fileSubType - The subtype of the file
     */
    constructor(file, data, fileName, fileType, fileSubType) {
        super(file, data, fileName, fileType, fileSubType);
    }

    /**
     * Calculate the number of chunks in the file
     */
    calcNumChunks() {
        this.numChunks = (this.getUint16(0) + 2 - 16) / 16;
    }

}

/**
 * Header type 'B'.
 * Chunk header start at 16 bytes
 * byte at 0x04 is number of chunks
 */
export class RolandStructuredFileHeaderB extends RolandStructuredFile {
    /**
     * Creates a new RolandStructuredFileHeaderB instance.
     * @param {File} file - The file object
     * @param {DataView} data - The data view containing the file content
     * @param {string} fileName - The name of the file
     * @param {string} fileType - The type of the file
     * @param {string} fileSubType - The subtype of the file
     */
    constructor(file, data, fileName, fileType, fileSubType) {
        super(file, data, fileName, fileType, fileSubType);
    }

    calcNumChunks() {
        this.numChunks = this.getUint8(0x04)
       }

}
