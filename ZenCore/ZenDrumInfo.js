import {RolandStructuredNamedObject, RolandStructuredObject} from "../RolandStructuredObject.js";
import {RolandFixedArray} from "../RolandStructuredArray.js";

export class ZenDrumInfo extends RolandStructuredNamedObject {
    constructor(file, data, parent, start,  ...childArrayTypes) {
        super(file, data, parent, start, 216, ...childArrayTypes);
        this.propertiesName = "INST_CMN_GROUP";
        this.suppressHex = true;
    }
}

export class ZenDrumKitInfo extends RolandFixedArray {
    constructor(file, data, parent, start, ...childArrayTypes ) {
        super(file, data, parent, start, 88, ZenDrumInfo, ...childArrayTypes);
    }
}