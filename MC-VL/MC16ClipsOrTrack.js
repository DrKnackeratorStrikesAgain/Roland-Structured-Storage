import {RolandStructuredObject} from "../RolandStructuredObject.js";
import {RolandFixedArray} from "../RolandStructuredArray.js";

/**
 * MC/MV structure - space for 17 elements, 16 for each clip based item, then 1 for the track based item
 */
export class MC16ClipsOrTrack extends RolandFixedArray {

 constructor(file, data,parent, start, parentType, childType, ...childConstructorParams ) {
          super(file, data, parent, start, 17,childType,...childConstructorParams);
    }

    clipBased = Array(16);
    trackBased = null;

    nestedLoad(lc) {
        super.nestedLoad(lc);

        for(let i=0;i<16;i++) {
            this.children[i].childIndex = i;
            this.children[i].childIndexName = `Clip ${i+1}`
        }
        this.children[16].childIndex = 16;
        this.children[16].childIndexName = `Track`;
    }
}