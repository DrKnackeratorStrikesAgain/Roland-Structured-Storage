import { RolandStructuredNamedObject, RolandStructuredObject } from "../RolandStructuredObject.js";


export class SH4dPattern extends RolandStructuredNamedObject {
    constructor(file, data, parent, start, length) {
        super(file, data, parent, start, length);
 //       this.ownedLength = 0;
        this.propertiesName = "PATTERN_SH4D";
    }

    /**
     * Convert a pattern number (0-127) to a Roland patch string (01-16)
     * @param {number} num 
     * @returns {string}
     */
    static toRolandPatch(num) {
        return RolandStructuredObject.toRolandPatch(num,16);
    }
}