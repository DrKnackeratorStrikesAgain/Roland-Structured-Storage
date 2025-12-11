import {RolandStructuredFileHeaderA} from "../RolandStructuredFile.js";
import {RolandStructuredVariableArray} from "../RolandStructuredArray.js";
import {RolandStructuredObject} from "../RolandStructuredObject.js";
import {MCUSR} from "./MCUSR.js";
import {MCPRJ} from "./MCPRJ.js";
import {MCUSD} from "./MCUSD.js";
import {MCLPD, MCLPDItem} from "./MCLPD.js";

/**
 * MC707/MC101 project file
 */
export class MCFile extends RolandStructuredFileHeaderA {

    constructor(file,data,length,fileName) {
        super(file,data,length,fileName,"mcProject");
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
            case 'USRa':
                rv[1] = MCUSR;
                break;
            case 'PRJa':
                rv[1] = MCPRJ;
                break;
            case 'USDa':
                rv[1] = MCUSD;
                break;
            case 'LPDa':
                rv[0] = MCLPD;
                rv[1] = MCLPDItem;
                break;
    
        }
        return rv;
    }

    
    /**
     * Get the USRa object
     * @returns {MCUSR}
     */
    getUSRa() {
        return this.getChunkFirstChild("USRa");
    }

    /**
     * Get the PRJa object
     * @returns {MCPRJ}
     */
    getPRJa() {
        return this.getChunkFirstChild("PRJa");
    }

    /**
     *
     * @param event
     * @returns {Object} {props:rv, propList:propList}
     */
    getClipInfo() {
        let rv = [];
        let propDefs = new Map();
        let PRJa = this.getPRJa();
        for(let track=0;track<8;track++) {
            let clips = [];
            for(let clip=0;clip<=16;clip++) {
                let c = PRJa.getClipInfo(track,clip);
                clips.push( c.getProperties(propDefs, ["NAME_1", "TRACK_TYPE"]));
            }
            rv.push( clips );
        }
        return {props:rv, propDefs:propDefs};
    }

    /**
     *
     * @param event
     * @returns {Object} {props:rv, propList:propList}
     */
    getInstrumentInfo() {
        let rv = [];
        let propDefs = new Map();
        let PRJa = this.getPRJa();
        for(let track=0;track<8;track++) {
            let clips = [];
            for (let clip = 0; clip <= 16; clip++) {
                let trackType = PRJa.getClipInfo(track,clip).getBlockPropertyRaw("TRACK_TYPE");
                let target=null;

                switch(trackType) {
                    case -1:
                        break;
                    case 0:
                        target = PRJa.getTone(track,clip);
                        break;
                    case 1:
                        target = PRJa.getKit(track,clip);
                        break;
                    case 2:
                        target = PRJa.getLooperClipInfo(track,clip);
                        break;
                }

                let m = new Map();
                m.set("TRACK_TYPE", trackType);
                m.set("NAME_1", target!==null ? target.getName() : "" );
                clips.push(m);
            }
            rv.push( clips );
        }
        return {props:rv, propDefs:propDefs};
    }

    /**
     *
     * @param event
     * @returns {Object} {props:rv, propList:propList}
     */
    getTrackInfo() {
        let rv = [];
        let propDefs = new Map();
        let PRJa = this.getPRJa();
        for(let track=0;track<8;track++) {
            let p = PRJa.getTrackInfo(track);
            rv.push( p.getProperties(propDefs) );
        }
        return {props:rv, propDefs:propDefs}
    }

    /**
     * Change the text on an object
     * @param track
     * @param clip
     * @param source
     */
    changeText(track,clip,source,text) {
        const PRJ = this.getPRJa();
        switch(source) {
            case 'clipInfo':
                PRJ.getClipInfo(track,clip).setName(text);
                break;
            case 'instruments':
                const tt = PRJ.getTrackInfo(track).getBlockPropertyRaw("TRACK_TYPE");
                if (tt===0)
                    PRJ.getTone(track,clip).setName(text);
                else if (tt===1)
                    PRJ.getKit(track,clip).setName(text);
                else if (tt===2)
                    PRJ.getLooperClipInfo(track,clip).setName(text);
                break;
        }
    }

    /**
     *
     */
    getSamplesInfo() {
        const USDa = this.getChunkFirstChild("USDa");
        if (!USDa)
            return null;

        const props = [];
        const propDefs = new Map();
        const USRa = this.getUSRa();

        USDa.children.forEach((item) => {
            let sampleDataProps = item.getProperties(propDefs);
            let sampleHeaderProps = USRa.getSampleInfo( sampleDataProps.get("SAMPLE_NUMBER")).getProperties(propDefs);
            sampleHeaderProps.forEach((value, key) => {
                sampleDataProps.set(key, value);
            });
            props.push( sampleDataProps );
        });
        return {props:props, propDefs:propDefs};
    }
}