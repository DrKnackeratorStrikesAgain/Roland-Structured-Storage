import {RolandStructuredObject} from "../RolandStructuredObject.js";

export class MCTrackInfo extends RolandStructuredObject {
    constructor(file, data, parent, start, length, description) {
        super(file, data, parent, start, 256, description);
        this.propertiesName="TRACKINFO";
    }
}