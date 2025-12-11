import {RolandStructuredFile} from "./RolandStructuredFile.js";
import {MCFile} from "./MC-VL/MCFile.js";
import {RolandStructuredFileHeaderA} from "./RolandStructuredFile.js";
import {RolandStructuredFileHeaderB} from "./RolandStructuredFile.js";
import {SH4dFile} from "./SH-4d/SH4dFile.js";

export class RolandStructuredFileFactory {

    /**
     * Create a RolandStructuredFile object (or a derived class) from databuffer depending on the file type.
     * 
     * @param buffer
     * @param fileName
     * @returns {RolandStructuredFile|MCFile}
     */
    static createFromBuffer(buffer,fileName) {
        const view = new DataView(buffer);
        const fileType = RolandStructuredFileFactory.getFileTypeFromView(view);
        let file;
        if (fileType[0]==="mcProject")
            file = new MCFile(null, view, fileName, fileType[0], fileType[1] );
        else if (fileType[0]==="sh4dProject")
            file = new SH4dFile(null, view, fileName, fileType[0], fileType[1] );
        else {
            let guessedHeaderType = RolandStructuredFileFactory.guessHeaderType(view);
            if (guessedHeaderType==="A") {
                file = new RolandStructuredFileHeaderA(null, view, fileName, fileType[0], fileType[1] );
            } else if (guessedHeaderType==="B") {
                file = new RolandStructuredFileHeaderB(null, view, fileName, fileType[0], fileType[1] );
            } else {
                throw "Unknown file type";
            }
        }

        file.nestedLoad({});

        return file;
    }

     /**
     * Guess the header type from the file content
     * @param {DataView} data - The data view containing the file content
     * @returns {string} The header type
     */
    static guessHeaderType(data) {
        if (data.getUint16(0,true) <= 255) {
            return "A";
        } else {
            let numChunks = data.getUint8(0x04);
            if (numChunks>=2 && numChunks<=30) 
                return "B";                
        }
        return "unknown";
    }        

    /**
     * Get the file type from the view.
     * 
     * @param {DataView} view
     * @returns [{string,string}]
     */
    static getFileTypeFromView(view) {
        let id = view.getUint16(0,false);
        let id2 = view.getUint16(2,false);
        let modelCode = view.getUint32(0x14,false);
        
        if (id===0x5356 && id2===0x5a61) {      // SV Za
            return ["SVZa",""];
        }

        switch(id2) {
            case 0x5052:    // MC
                return ["mcProject",""];

            case 0x5356:    // SV
                {
                    switch(modelCode) {
                        case 0x4A502D4D:
                            return ["sh4dProject",""];
                    }                    
                }                
        }
        return ["unknown",""];
    }

}