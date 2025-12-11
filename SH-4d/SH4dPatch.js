import { RolandStructuredNamedObject, RolandStructuredObject } from "../RolandStructuredObject.js";
import { ZencoreTone } from "../ZenCore/ZencoreTone.js";
import { SH4dPatchHeader } from "./SH4dPatchHeader.js";

export class SH4dPatch extends RolandStructuredNamedObject {
    constructor(file, data, parent, start, length) {
        super(file, data, parent, start, length,16);
        this.ownedLength = 0;
    }

    nestedLoad(lc) {
        // skip name
        let start = this.start;

        start = this.createAndLoadChild(lc, SH4dPatchHeader,    start,      16     );
        start = this.createAndLoadChild(lc, ZencoreTone,    start,      1632     );
        start = this.createAndLoadChild(lc, RolandStructuredObject,          start, 400,   "Model?");
        
    }
}

