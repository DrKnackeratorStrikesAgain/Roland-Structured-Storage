import {RolandFixedArray} from "../RolandStructuredArray.js";

export class MC8Tracks extends RolandFixedArray {
    constructor(file, data, parent, start, type, ...childArrayTypes) {
        super(file, data, parent, start, 8, type, ...childArrayTypes);
    }


    nestedLoad(lc) {
        super.nestedLoad(lc);
        for(let i=0;i<8;i++) {
            this.children[i].childIndexName = `Track ${i+1}`;
        }
    }
}