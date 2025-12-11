import {RolandStructuredNamedObject, RolandStructuredObject} from "../RolandStructuredObject.js";
import {RolandFixedArray} from "../RolandStructuredArray.js";
import {ZencoreTone} from "../ZenCore/ZencoreTone.js";
import {ZencoreKit} from "../ZenCore/ZencoreKit.js";
import {ZenDrumKitInfo} from "../ZenCore/ZenDrumInfo.js";
import {MCSampleInfo} from "./MCSampleInfo.js";
import {MCUnknown1} from "./MCUnknown1.js";

export class MCUSR extends RolandStructuredObject {

    constructor(file, data, parent, start, length) {
        super(file, data, parent, start, length);
        this.ownedLength = 0;
    }

    getTone(index) {
        if (index !== undefined)
            return this.children[0].children[index];
        return this.children[0];
    }

    getKit(index) {
        if (index !== undefined)
            return this.children[1].children[index];
        return this.children[1];
    }

    getKitInfo(index) {
        if (index !== undefined)
            return this.children[2].children[index];
        return this.children[2];
    }

    /**
     *
     * @param index
     * @returns {MCSampleInfo|ZenFixedArray}
     */
    getSampleInfo(index) {
        if (index !== undefined)
            return this.children[3].children[index];
        return this.children[3];
    }

    /**
     * Look for samples
     */
    scanAvailableSamples() {
        let rv=[];
        const si = this.children[3];
        for(let i=0;i<si.children.length;i++) {
            const sample = si.children[i];


        }
    }

    nestedLoad(lc) {
        // skip name
        let start = this.start;

        start = this.createAndLoadChild(lc, RolandFixedArray,      start, 64,ZencoreTone);
        start = this.createAndLoadChild(lc, RolandFixedArray,      start, 64,ZencoreKit);
        start = this.createAndLoadChild(lc, RolandFixedArray,      start, 64,ZenDrumKitInfo);
        start = this.createAndLoadChild(lc, RolandFixedArray,      start, 500,MCSampleInfo);

        start = this.createAndLoadChild(lc, RolandFixedArray,      start, 128,MCUnknown1);

        this.setChildDescriptions( ["ZencoreTone Array","ZencodeKit Array","MCDrumKitInfo Array","MCSampleInfo Array"]);
    }

}
