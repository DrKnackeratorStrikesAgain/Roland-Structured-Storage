import {RolandStructuredNamedObject, RolandStructuredObject} from "../RolandStructuredObject.js";

export class MCLooperClipInfo extends RolandStructuredNamedObject {
    constructor(file, data, parent, start, description) {
        super(file, data, parent, start, 212, description);
    }
}