import {RolandStructuredNamedObject} from "../RolandStructuredObject.js";

export class MCSampleInfo extends RolandStructuredNamedObject {
    constructor(file, data, parent, start,  ...childArrayTypes) {
        super(file, data, parent, start, 84, ...childArrayTypes);
            this.propertiesName = "SAMPLE_INFO";
//        this.suppressHex = true;
    }
}
