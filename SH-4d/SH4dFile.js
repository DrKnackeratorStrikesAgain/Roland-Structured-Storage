import {RolandStructuredObject} from "../RolandStructuredObject.js";
import {RolandStructuredVariableArray} from "../RolandStructuredArray.js";
import {RolandStructuredFileHeaderA} from "../RolandStructuredFile.js";
import { ZencoreKit } from "../ZenCore/ZencoreKit.js";
import { ZenDrumKitInfo } from "../ZenCore/ZenDrumInfo.js";
import { SH4dPatch } from "./SH4dPatch.js";
import { SH4dPattern } from "./SH4dPattern.js";
import { SH4dSystemPatches, SH4dSystemDrumkits } from "./SH4dSystemPatches.js";
import {copyBuffer} from "../CopyBuffer.js";
import log from "loglevel"; 

/**
 * SH-4d project file
 */
export class SH4dFile extends RolandStructuredFileHeaderA {

    constructor(file,data,length,fileName) {
        super(file,data,length,fileName,"SH4dProject");
        RolandStructuredObject.addDisplayModifier("SH4dPatchNumber", SH4dFile.SH4dPatchNumber);
    }

    /**
     * 
     * @param {string} tagName 
     * @param {string} model 
     * @returns 
     */
    getChunkClass(tagName, model) {
        let rv=[ RolandStructuredVariableArray, RolandStructuredObject ];
        switch(tagName) {
            case 'RHYa':
                rv[1] = ZencoreKit;
                break;
            case 'RHIa':
                rv[1] = ZenDrumKitInfo;
                break;
            case 'PATc':
                rv[1] = SH4dPatch;
                break;
            case 'PRFd':
                rv[1] = SH4dPattern;
                break;
        }
        return rv;
    }

    /**
     * Find one or more patterns using one or more user patches
     * @param {number|array} patchno 
     * @returns {object} an object with pattern number as key and pattern number(in roland format) and pattern name as value
     */
    findPatternsUsingUserPatch(patchno) {
        if (typeof patchno !== 'Object') {
            patchno = [patchno];
        }
        
        let rv = {}; // an object with pattern number as key and pattern number(in roland format) and pattern name as value

        let patterns = this.getChunk('PRFd').children;
        let patternNum = -1;
        for (let pattern of patterns) {
            patternNum++;
            for (let part=0; part<4; part++) {
                if (pattern.getGroupPropertyRaw('PARTINFO_SH4D',part,'BANK')!==0) 
                    continue;
                let patch = pattern.getGroupPropertyRaw('PARTINFO_SH4D',part,'PATCH');
                if ( patchno.includes(patch) ) {
                    rv[patternNum] =  `${RolandStructuredObject.toRolandPatch(patternNum,16)} : ${pattern.getName()}`;
                }
            }

        }
        return rv;
    }

    /**
     * Find one or more drumkits using one or more user patches
     * @param {number|array} patchno 
     * @returns {object} an object with patch number as key and drumkit number(in roland format) and drumkit name as value
     */
    findPatternsUsingUserDrumkit(patchno) {
        if (typeof patchno !== 'Object') {
            patchno = [patchno];
        }
        let rv = {}; // an object with patch number as key and drumkit number(in roland format) and drumkit name as value
        let patterns = this.getChunk('PRFd').children;
        let patternNum = -1;
        for (let pattern of patterns) {
            patternNum++;
            if (pattern.getGroupPropertyRaw('PARTINFO_SH4D',4,'BANK')!==0) 
                continue;
            if (patchno.includes(pattern.getGroupPropertyRaw('PARTINFO_SH4D',4,'PATCH')) ) {
                rv[patternNum] =  `${RolandStructuredObject.toRolandPatch(patternNum,16)} : ${pattern.getName()}`;
            }

        }
        return rv;
    }

    /**
     * Swap two patterns by their indices
     * @param {number} patternIndex1 - First pattern index (0-based)
     * @param {number} patternIndex2 - Second pattern index (0-based)
     * @returns {boolean} true if swap was successful, false otherwise
     */
    swapPatterns(patternIndex1, patternIndex2) {
        try {
            const patterns = this.getChunk('PRFd').children;
            
            // Validate indices
            if (patternIndex1 < 0 || patternIndex1 >= patterns.length || 
                patternIndex2 < 0 || patternIndex2 >= patterns.length) {
                log.error(`Invalid pattern indices: ${patternIndex1}, ${patternIndex2}. Valid range: 0-${patterns.length - 1}`);
                return false;
            }
            
            if (patternIndex1 === patternIndex2) {
                log.warn('Cannot swap pattern with itself');
                return false;
            }
            
            // Get pattern names for logging
            const pattern1Name = patterns[patternIndex1].getName();
            const pattern2Name = patterns[patternIndex2].getName();
            
            // Create temporary storage for pattern data
            const pattern1 = patterns[patternIndex1];
            const pattern2 = patterns[patternIndex2];
            const tempBuffer = new Uint8Array(pattern1.length);
            
            // Copy pattern1 to temporary buffer
            for (let i = 0; i < pattern1.length; i++) {
                tempBuffer[i] = pattern1.data.getUint8(pattern1.start + i);
            }
            
            // Copy pattern2 to pattern1
            pattern1.overwriteDataSameSize(pattern2);
            
            // Copy temporary buffer to pattern2
            for (let i = 0; i < pattern1.length; i++) {
                pattern2.data.setUint8(pattern2.start + i, tempBuffer[i]);
            }
            
            log.info(`Swapped patterns: ${patternIndex1} (${pattern1Name}) ↔ ${patternIndex2} (${pattern2Name})`);
            return true;
            
        } catch (error) {
            log.error(`Error swapping patterns ${patternIndex1} and ${patternIndex2}:`, error);
            return false;
        }
    }

    /**
     * Swap two patches by their indices
     * @param {number} patchIndex1 - First patch index (0-based)
     * @param {number} patchIndex2 - Second patch index (0-based)
     * @returns {boolean} true if swap was successful, false otherwise
     */
    swapPatches(patchIndex1, patchIndex2) {
        try {
            const patches = this.getChunk('PATc').children;
            
            // Validate indices
            if (patchIndex1 < 0 || patchIndex1 >= patches.length || 
                patchIndex2 < 0 || patchIndex2 >= patches.length) {
                log.error(`Invalid patch indices: ${patchIndex1}, ${patchIndex2}. Valid range: 0-${patches.length - 1}`);
                return false;
            }
            
            if (patchIndex1 === patchIndex2) {
                log.warn('Cannot swap patch with itself');
                return false;
            }
            
            // Get patch names for logging
            const patch1Name = patches[patchIndex1].getName();
            const patch2Name = patches[patchIndex2].getName();
            
            // Create temporary storage for patch data
            const patch1 = patches[patchIndex1];
            const patch2 = patches[patchIndex2];
            const tempBuffer = new Uint8Array(patch1.length);
            
            // Copy patch1 to temporary buffer
            for (let i = 0; i < patch1.length; i++) {
                tempBuffer[i] = patch1.data.getUint8(patch1.start + i);
            }
            
            // Copy patch2 to patch1
            patch1.overwriteDataSameSize(patch2);
            
            // Copy temporary buffer to patch2
            for (let i = 0; i < patch1.length; i++) {
                patch2.data.setUint8(patch2.start + i, tempBuffer[i]);
            }
            
            log.info(`Swapped patches: ${patchIndex1} (${patch1Name}) ↔ ${patchIndex2} (${patch2Name})`);
            return true;
            
        } catch (error) {
            log.error(`Error swapping patches ${patchIndex1} and ${patchIndex2}:`, error);
            return false;
        }
    }

    /**
     * Swap two drumkits by their indices
     * @param {number} drumkitIndex1 - First drumkit index (0-based)
     * @param {number} drumkitIndex2 - Second drumkit index (0-based)
     * @returns {boolean} true if swap was successful, false otherwise
     */
    swapDrumkits(drumkitIndex1, drumkitIndex2) {
        try {
            const drumkits = this.getChunk('RHYa').children;
            const drumInstruments = this.getChunk('RHIa').children;
            
            // Validate indices
            if (drumkitIndex1 < 0 || drumkitIndex1 >= drumkits.length || 
                drumkitIndex2 < 0 || drumkitIndex2 >= drumkits.length) {
                log.error(`Invalid drumkit indices: ${drumkitIndex1}, ${drumkitIndex2}. Valid range: 0-${drumkits.length - 1}`);
                return false;
            }
            
            if (drumkitIndex1 === drumkitIndex2) {
                log.warn('Cannot swap drumkit with itself');
                return false;
            }
            
            // Get drumkit names for logging
            const drumkit1Name = drumkits[drumkitIndex1].getName();
            const drumkit2Name = drumkits[drumkitIndex2].getName();
            
            // Create temporary storage for drumkit and instrument data
            const drumkit1 = drumkits[drumkitIndex1];
            const drumkit2 = drumkits[drumkitIndex2];
            const instrument1 = drumInstruments[drumkitIndex1];
            const instrument2 = drumInstruments[drumkitIndex2];
            
            const tempDrumkitBuffer = new Uint8Array(drumkit1.length);
            const tempInstrumentBuffer = new Uint8Array(instrument1.length);
            
            // Copy drumkit1 and instrument1 to temporary buffers
            for (let i = 0; i < drumkit1.length; i++) {
                tempDrumkitBuffer[i] = drumkit1.data.getUint8(drumkit1.start + i);
            }
            for (let i = 0; i < instrument1.length; i++) {
                tempInstrumentBuffer[i] = instrument1.data.getUint8(instrument1.start + i);
            }
            
            // Copy drumkit2 and instrument2 to drumkit1 and instrument1
            drumkit1.overwriteDataSameSize(drumkit2);
            instrument1.overwriteDataSameSize(instrument2);
            
            // Copy temporary buffers to drumkit2 and instrument2
            for (let i = 0; i < drumkit1.length; i++) {
                drumkit2.data.setUint8(drumkit2.start + i, tempDrumkitBuffer[i]);
            }
            for (let i = 0; i < instrument1.length; i++) {
                instrument2.data.setUint8(instrument2.start + i, tempInstrumentBuffer[i]);
            }
            
            log.info(`Swapped drumkits: ${drumkitIndex1} (${drumkit1Name}) ↔ ${drumkitIndex2} (${drumkit2Name})`);
            return true;
            
        } catch (error) {
            log.error(`Error swapping drumkits ${drumkitIndex1} and ${drumkitIndex2}:`, error);
            return false;
        }
    }

    /**
     * 
     * @param {number} value 
     * @param {RolandStructuredObject} rs 
     * @param {number} blockByteOffset 
     * @returns 
     */
    static SH4dPatchNumber(value,rso,blockByteOffset) {
        log.debug("SH4dPatchNumber", value, rso, blockByteOffset);
        let bank = rso.getGroupPropertyRaw("PARTINFO_SH4D",blockByteOffset,"BANK",true);
        
        let patchName;

        if (blockByteOffset===400) {     // drumkit
            if (bank===0) 
                patchName = rso.file.getChunk('RHYa').children[value].getName();
            else
                patchName = SH4dSystemDrumkits[bank][value];
        } else {                        // patch
            if (bank===0) 
                patchName = rso.file.getChunk('PATc').children[value].getName();
            else
                patchName = SH4dSystemPatches[bank][value];
        } 

        if (patchName) {
            return `${value+1} : ${patchName}`;
        }
        return `${value} (${value+1})`; 
    }

    /**
     * Find all patterns with NEXT_PATTERN set to the given pattern index
     * @param {number} patternIndex 
     * @returns {object} an object with pattern number as key and pattern number(in roland format) and pattern name as value
     */
    findPatternWithNextPattern(patternIndex) {
        const patterns = this.getChunk('PRFd').children;
        const rv = {};
        for (let i = 0; i < patterns.length; i++) {
            if (patterns[i].getGroupPropertyRaw('PARTINFO_SH4D',4,'NEXT_PATTERN')===patternIndex) {
                rv[i] = `${RolandStructuredObject.toRolandPatch(i,16)} : ${patterns[i].getName()}`;
            }
        }
        return rv;
    }
}