import {RolandStructuredObject} from "../RolandStructuredObject.js";

export class MCUnknown4 extends RolandStructuredObject {
    constructor(file, data, parent, start, description) {
        super(file, data, parent, start, 12, description);
    }
}