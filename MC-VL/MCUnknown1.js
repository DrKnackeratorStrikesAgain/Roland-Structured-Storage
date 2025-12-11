import {RolandStructuredObject} from "../RolandStructuredObject.js";

export class MCUnknown1 extends RolandStructuredObject {
    constructor(file, data, parent, start, description) {
        super(file, data, parent, start, 528, description);
    }
}