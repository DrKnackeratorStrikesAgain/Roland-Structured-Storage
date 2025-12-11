import {RolandStructuredNamedObject} from "../RolandStructuredObject.js";

export class ZencoreTone extends RolandStructuredNamedObject {

    constructor(file, data, parent, start, length) {
        super(file, data, parent, start, 1632);
        this.propertiesName = 'PCMEX';
    }
}