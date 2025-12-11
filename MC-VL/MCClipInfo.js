import {RolandStructuredNamedObject, RolandStructuredObject} from "../RolandStructuredObject.js";

export class MCClipInfo extends RolandStructuredNamedObject {
    constructor(file, data, parent, start, length, description) {
        super(file, data, parent, start, length, description);
        this.length=23616;
        this.propertiesName = "CLIPINFO";
    }
}