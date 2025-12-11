import {RolandStructuredNamedObject, RolandStructuredObject} from "../RolandStructuredObject.js";
import {RolandFixedArray} from "../RolandStructuredArray.js";
import {MCTrackInfo} from "./MCTrackInfo.js";
import {MCUnknown4} from "./MCUnknown4.js";
import {MCClipInfo} from "./MCClipInfo.js";
import {MC16ClipsOrTrack} from "./MC16ClipsOrTrack.js";
import {MC8Tracks} from "./MC8Tracks.js";
import {ZencoreTone} from "../ZenCore/ZencoreTone.js";
import {ZencoreKit} from "../ZenCore/ZencoreKit.js";
import {ZenDrumKitInfo} from "../ZenCore/ZenDrumInfo.js";
import {MCLooperClipInfo} from "./MCLooperClipInfo.js";

export class MCPRJ extends RolandStructuredNamedObject {

    constructor(file, data, parent, start, length) {
        super(file, data, parent, start, length);
        this.ownedLength = 16;
    }

    nestedLoad(lc) {
        // skip name
        let start = this.start + 16;
        let child;

        start = this.createAndLoadChild(lc, RolandStructuredObject,          start,      496,     "no idea");
        start = this.createAndLoadChild(lc, MC8Tracks,          start, MCTrackInfo);
        start = this.createAndLoadChild(lc, MC8Tracks,          start, MCUnknown4);
        start = this.createAndLoadChild(lc, RolandStructuredObject,          start, 0x680,   "no idea");
        start = this.createAndLoadChild(lc, MC8Tracks,          start, MC16ClipsOrTrack,   MCClipInfo);
        start = this.createAndLoadChild(lc, MC8Tracks,          start, MC16ClipsOrTrack,   ZencoreTone);
        start = this.createAndLoadChild(lc, MC8Tracks,          start, MC16ClipsOrTrack,   ZencoreKit );
        start = this.createAndLoadChild(lc, MC8Tracks,          start, MC16ClipsOrTrack,   ZenDrumKitInfo);
        start = this.createAndLoadChild(lc, MC8Tracks,          start, MC16ClipsOrTrack,   MCLooperClipInfo);
    }

    getTrackInfo(track,clip=undefined) {
        if (clip !== undefined)
            return this.children[1].children[track].children[clip];
        return this.children[1].children[track];
    }

    /**
     *
     * @param track
     * @param clip
     * @returns {MCClipInfo | ZenFixedArray}
     */
    getClipInfo(track, clip=undefined) {
        if (clip !== undefined) {
            return this.children[4].children[track].children[clip];
        }
        return this.children[4].children[track];
    }

    /**
     *
     * @param track
     * @param clip
     * @returns {ZenFixedArray|ZencoreTone}
     */
    getTone(track,clip=undefined) {
        if (clip !== undefined)
            return this.children[5].children[track].children[clip];
        return this.children[5].children[track];
    }

    /**
     *
     * @param track
     * @param clip
     * @returns {ZenFixedArray|ZencoreKit}
     */
    getKit(track,clip=undefined) {
        if (clip !== undefined) {
            return this.children[6].children[track].children[clip];
        }
        return this.children[6].children[track];
    }

    /**
     *
     * @param track
     * @param clip
     * @param drum
     * @returns {ZenFixedArray|MCDrumInfo}
     */
    getKitDrumInfo(track,clip=undefined,drum=undefined) {
        if (clip !== undefined)
            return this.children[7].children[track].children[clip].children[drum];
        return this.children[7].track[track];
    }

    /**
     *
     * @param track
     * @param clip
     * @returns {ZenFixedArray|MCLooperClipInfo}
     */
    getLooperClipInfo(track,clip=undefined) {
        if (clip !== undefined)
            return this.children[8].children[track].children[clip];
        return this.children[8].track[track];
    }
}
