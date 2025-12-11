import {RolandStructuredNamedObject} from "../RolandStructuredObject.js";

export class ZencoreKit extends RolandStructuredNamedObject {
    constructor(file, data, parent, start, length) {
        super(file, data, parent, start, 3328);
        this.propertiesName = "PCMR";
        this.suppressHex = true;
    }
}