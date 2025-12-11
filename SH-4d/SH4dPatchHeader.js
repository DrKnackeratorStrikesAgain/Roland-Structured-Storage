import { RolandStructuredObject } from "../RolandStructuredObject.js";

export class SH4dPatchHeader extends RolandStructuredObject {
    constructor(file, data, parent, start, length) {
        super(file, data, parent, start, length);
        this.ownedLength = 16;
        this.propertiesName = "PATC_HEADER";
    }
}
