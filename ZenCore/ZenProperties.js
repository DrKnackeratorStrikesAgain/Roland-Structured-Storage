
import JupiterProperties from '../jupiter.js';

JupiterProperties.blocks.NAME = {
    name: "NAME",
    byteLength: 16,
    parameters: [
        {
            id: "NAME_1",
            description: "Name 1",
            byteOffset: 0,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_2",
            description: "Name 2",
            byteOffset: 1,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_3",
            description: "Name 3",
            byteOffset: 2,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_4",
            description: "Name 4",
            byteOffset: 3,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_5",
            description: "Name 5",
            byteOffset: 4,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_6",
            description: "Name 6",
            byteOffset: 5,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_7",
            description: "Name 7",
            byteOffset: 6,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_8",
            description: "Name 8",
            byteOffset: 7,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_9",
            description: "Name 9",
            byteOffset: 8,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_10",
            description: "Name 10",
            byteOffset: 9,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_11",
            description: "Name 11",
            byteOffset: 10,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_12",
            description: "Name 12",
            byteOffset: 11,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_13",
            description: "Name 13",
            byteOffset: 12,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_14",
            description: "Name 14",
            byteOffset: 13,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_15",
            description: "Name 15",
            byteOffset: 14,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        },
        {
            id: "NAME_16",
            description: "Name 16",
            byteOffset: 15,
            lengthBytes: 1,
            dataRange: [32, 127],
            initValue: 32,
            values: null,
            displayMeasurement: "ASCII"
        }
    ]
};

//---------------------------------------------------------------
// MC101/101/MV-1
//---------------------------------------------------------------


JupiterProperties.blocks.CLIPINFO = {
    name:"ClipInfo",
    byteLength:23616,
    parameters: [
        {
            "id": "NAME_1",
            "description": "Clip Name",
            "byteOffset": 0,
            "lengthBytes": 16,
            "dataRange": null,
            "initValue": null,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "TRACK_TYPE",
            "description": "Track Type",
            "byteOffset": 18,
            "lengthBytes": 1,
            "dataRange": [-1, 2],
            "initValue": -1,
            "values": ["None", "Synth", "Drum", "DrumAndComp"],
            "displayMeasurement": null
        },
        {
            "id": "TX_PROGRAM_CHANGE_NUMBER",
            "description": "Tx Program Change Number",
            "byteOffset": 24,
            "lengthBytes": 1,
            "dataRange": [0, 127],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "TX_PROGRAM_CHANGE_LSB",
            "description": "Tx Program Change LSB",
            "byteOffset": 25,
            "lengthBytes": 1,
            "dataRange": [0, 127],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "TX_PROGRAM_CHANGE_MSB",
            "description": "Tx Program Change MSB",
            "byteOffset": 26,
            "lengthBytes": 1,
            "dataRange": [0, 127],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "SCALE",
            "description": "Scale",
            "byteOffset": 768,
            "lengthBytes": 1,
            "dataRange": [0, 5],
            "initValue": 0,
            "values": ["1/8","1/16","1/32","1/4T","1/8T","1/16T"],
            "displayMeasurement": null
        },
        {
            "id": "STEP_LEN",
            "description": "Step Length",
            "byteOffset": 769,
            "lengthBytes": 2,
            "dataRange": [1, 512],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "SHUFFLE",
            "description": "Shuffle",
            "byteOffset": 776,
            "lengthBytes": 1,
            "dataRange": [-50, 50],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "DIRECTION",
            "description": "Direction",
            "byteOffset": 777,
            "lengthBytes": 1,
            "dataRange": [0, 4],
            "initValue": 0,
            "values": ["Forward", "Reverse", "Forward+Reverse", "Inverse", "Random"],
            "displayMeasurement": null
        },
        {
            "id": "NEXT_CLIP",
            "description": "Next Clip",
            "byteOffset": 779,
            "lengthBytes": 1,
            "dataRange": [-2, 15],
            "initValue": -2,
            "values": [
                "Stay", "Stop",
                "Clip1", "Clip2", "Clip3", "Clip4", "Clip5", "Clip6", "Clip7", "Clip8",
                "Clip9", "Clip10", "Clip11", "Clip12", "Clip13", "Clip14", "Clip15", "Clip16"
            ],
            "displayMeasurement": null
        }
    ]
};

JupiterProperties.blocks.TRACKINFO = {
    name:"TrackInfo",
    byteLength:256,
    parameters: [
        {
            "id": "TRACK_TYPE",
            "description": "Track Type",
            "byteOffset": 4,
            "lengthBytes": 1,
            "dataRange": [-1, 3],
            "initValue": 0,
            "values": ["None","Tone", "Drum", "Looper"],
            "displayMeasurement": null
        },
        {
            "id": "SOURCE",
            "description": "Sound Source",
            "byteOffset": 5,
            "lengthBytes": 1,
            "dataRange": [0, 1],
            "initValue": 0,
            "values": ["Track", "Clip"],
            "displayMeasurement": null
        },
        {
            "id": "OUTPUT",
            "description": "Output Source",
            "byteOffset": 19,  // Account for 2 bytes of padding
            "lengthBytes": 1,
            "dataRange": [0, 1],
            "initValue": 0,
            "values": ["Main Mix", "Assign Out"],
            "displayMeasurement": null
        },
        {
            "id": "TRACK_COLOR",
            "description": "Track Colour",
            "byteOffset": 36, // Account for 16 bytes of padding
            "lengthBytes": 1,
            "dataRange": [0, 19],
            "initValue": 0,
            "values": ["Red", "Orange", "Yellow", "Green", "Blue", "Purple", "Pink", "White", "Sky Blue", "P.Yellow", "P.Blue", "P.Pink", "L.Red", "L.Orange", "L.Yellow", "L.Green", "P.Green", "L.Sky Blue", "L.Blue", "L.Purple"],
            "displayMeasurement": null
        }
    ]
}

JupiterProperties.blocks.SMPd = {
    "name": "SMPd",
    "byteLength": 40,
    "parameters": [
        {
            "id": "U1",
            "description": "Unknown 1",
            "byteOffset": 4,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "TOTAL_SAMPLE_DATA_SIZE",
            "description": "Total Sample Data Size",
            "byteOffset": 8,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "CHANNEL_SAMPLE_DATA_SIZE",
            "description": "Size of actual data for channel",
            "byteOffset": 12,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "NAME_1",
            "description": "Sample Name",
            "byteOffset": 16,
            "lengthBytes": 16,
            "dataRange": [
                0,
                0
            ],
            "initValue": null,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "SAMPLE_NUMBER",
            "description": "Sample Number",
            "byteOffset": 32,
            "lengthBytes": 1,
            "dataRange": [
                0,
                255
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "STEREO_FLAG",
            "description": "Stereo Flag",
            "byteOffset": 33,
            "lengthBytes": 1,
            "dataRange": [
                0,
                128
            ],
            "initValue": 0,
            "values": {
                "0":"Mono",
                "128": "Stereo"
            },
            "displayMeasurement": null
        },
        {
            "id": "SAMPLE_RATE",
            "description": "Sample Rate",
            "byteOffset": 36,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "U3",
            "description": "Unknown 3",
            "byteOffset": 40,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "U4",
            "description": "Unknown 4",
            "byteOffset": 44,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        }
    ]
}

JupiterProperties.blocks.SAMPLE_INFO = {
    "name": "SampleInfo",
    "byteLength": 84,
    "parameters": [
        {
            "id": "NAME_1",
            "description": "Sample Name",
            "byteOffset": 0,
            "lengthBytes": 16,
            "dataRange": [
                0,
                255
            ],
            "initValue": "                ",
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "PLAY_MODE",
            "description": "Play Mode",
            "byteOffset": 64,
            "lengthBytes": 1,
            "dataRange": [
                0,
                3
            ],
            "initValue": 1,
            "values": [ "FWD","ONE-SHOT","REV","REV-ONE"],
            "displayMeasurement": null
        },
        {
            "id": "VOLUME",
            "description": "Sample Volume",
            "byteOffset": 65,
            "lengthBytes": 1,
            "dataRange": [
                0,
                127
            ],
            "initValue": 127,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "TUNE",
            "description": "Sample Tune",
            "byteOffset": 66,
            "lengthBytes": 1,
            "dataRange": [
                -127,
                128
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": "cents"
        },
        {
            "id": "GAIN",
            "description": "Sample Gain",
            "byteOffset": 68,
            "lengthBytes": 1,
            "dataRange": [
                0,
                2
            ],
            "initValue": 0,
            "values": ["0db","6db","12db"],
            "displayMeasurement": null
        },
        {
            "id": "ORG_KEY",
            "description": "Original Key",
            "byteOffset": 69,
            "lengthBytes": 1,
            "dataRange": [
                0,
                255
            ],
            "initValue": 60,
            "values": null,
            "displayMeasurement": "key"
        },
        {
            "id": "START_FRAME",
            "description": "Sample Start Frame",
            "byteOffset": 72,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "LOOP_FRAME",
            "description": "Sample Loop Frame",
            "byteOffset": 76,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 0,
            "values": null,
            "displayMeasurement": null
        },
        {
            "id": "END_FRAME",
            "description": "Sample End Frame",
            "byteOffset": 80,
            "lengthBytes": 4,
            "dataRange": [
                0,
                4294967295
            ],
            "initValue": 88200,
            "values": null,
            "displayMeasurement": null
        }
    ]
}

//---------------------------------------------------------------
// SH-4d
//---------------------------------------------------------------


JupiterProperties.blocks.PATC_HEADER = {
    name: "PATcHeader",
    byteLength: 16,
    parameters: [
        {
            id: "UNKNOWN",
            description: "Unknown bytes",
            byteOffset: 0,
            lengthBytes: 6,
            dataRange: null,
            initValue: null,
            values: null,
            displayMeasurement: null
        },
        {
            id: "FLAG1",
            description: "Flag1 (6 for most, 7 for Wavetable/Drawing)",
            byteOffset: 6,
            lengthBytes: 1,
            dataRange: [0, 255],
            initValue: null,
            values: null,
            displayMeasurement: null
        },
        {
            id: "UNKNOWN2",
            description: "UNKNOWN",
            byteOffset: 7,
            lengthBytes: 1,
            dataRange: null,
            initValue: null,
            values: null,
            displayMeasurement: null
        },
        {
            id: "MODEL",
            description: "Model Type",
            byteOffset: 8,
            lengthBytes: 1,
            dataRange: [16, 23],
            initValue: null,
            values: [
                "SH-4d", "SH-3d", "Sync", "SH-101",
                "Cross FM", "Ring", "Wavetable", "Drawing",
                "Chord", "Juno 106", "PCM", "Scep", "Harmonic"
            ],
            displayMeasurement: null
        },
        {
            id: "UNKNOWN3",
            description: "UNKNOWN",
            byteOffset: 9,
            lengthBytes: 7,
            dataRange: null,
            initValue: null,
            values: null,
            displayMeasurement: null
        }
    ]
};

JupiterProperties.blocks.PATTERNINFO_SH4D = {
    name: "PatternInfoSH4D",
    byteLength: 45,
    parameters: [
        {
            id: "PATTERN_LEVEL",
            description: "Pattern Level",
            byteOffset: 0,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 100,
            values: null,
            displayMeasurement: "dB"
        },
        {
            id: "VOICE_RESERVE_P1",
            description: "Voice Reserve Part 1",
            byteOffset: 21,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "VOICE_RESERVE_P2",
            description: "Voice Reserve Part 2",
            byteOffset: 21,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "VOICE_RESERVE_P3",
            description: "Voice Reserve Part 3",
            byteOffset: 21,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "VOICE_RESERVE_P4",
            description: "Voice Reserve Part 4",
            byteOffset: 21,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "VOICE_RESERVE_P5",
            description: "Voice Reserve Rhythm",
            byteOffset: 21,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },

        {
            id: "CHAIN_LENGTH",
            description: "Chain Length",
            byteOffset: 29,
            lengthBytes: 1,
            dataRange: [0, 128],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "NEXT_PATTERN",
            description: "Next Pattern",
            byteOffset: 30,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: [
                "Next",
                "01-01","01-02","01-03","01-04","01-05","01-06","01-07","01-08","01-09","01-10","01-11","01-12","01-13","01-14","01-15","01-16",
                "02-01","02-02","02-03","02-04","02-05","02-06","02-07","02-08","02-09","02-10","02-11","02-12","02-13","02-14","02-15","02-16",
                "03-01","03-02","03-03","03-04","03-05","03-06","03-07","03-08","03-09","03-10","03-11","03-12","03-13","03-14","03-15","03-16",
                "04-01","04-02","04-03","04-04","04-05","04-06","04-07","04-08","04-09","04-10","04-11","04-12","04-13","04-14","04-15","04-16",
                "05-01","05-02","05-03","05-04","05-05","05-06","05-07","05-08","05-09","05-10","05-11","05-12","05-13","05-14","05-15","05-16",
                "06-01","06-02","06-03","06-04","06-05","06-06","06-07","06-08","06-09","06-10","06-11","06-12","06-13","06-14","06-15","06-16",
                "07-01","07-02","07-03","07-04","07-05","07-06","07-07","07-08","07-09","07-10","07-11","07-12","07-13","07-14","07-15","07-16",
                "08-01","08-02","08-03","08-04","08-05","08-06","08-07","08-08","08-09","08-10","08-11","08-12","08-13","08-14","08-15","08-16"
              ]
              ,
            displayMeasurement: null
        }
    ]
};

JupiterProperties.blocks.PARTINFO_SH4D = {
    name: "PartInfoSH4D",
    byteLength: 88,
    parameters: [
        {
            id: "BANK",
            description: "Bank",
            byteOffset: 11,
            lengthBytes: 1,
            dataRange: [0, 255],
            initValue: 0,
            values: {
                0: "User",
                64: "SH4-D 2",
                65: "SH4-D 3",
                66: "SH4-D 4",
                67: "SH4-D 5",
                68: "SH-3d 1",
                69: "Sync",
                70: "SH-101d",
                71: "Juno 106",
                72: "Cross FM",
                73: "Ring",
                74: "Wavetable",
                75: "Chord",
                76: "Drawing",
                78: "PCM",
                79: "Scep",
                80: "Harmonic"
                },                  
            displayMeasurement: null
        },
        {
            id: "PATCH",
            description: "Patch Number",
            byteOffset: 12,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayModifier: "SH4dPatchNumber"
        },
        {
            id: "LEVEL",
            description: "Part Level",
            byteOffset: 13,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 100,
            values: null,
            displayMeasurement: ""
        },
        {
            id: "PAN",
            description: "Pan",
            byteOffset: 14,
            lengthBytes: 1,
            dataRange: [-64, 63],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "CHORUS",
            description: "Chorus Send",
            byteOffset: 34,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "REVERB",
            description: "Reverb Send",
            byteOffset: 35,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "DELAY",
            description: "Delay Send",
            byteOffset: 36,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "FLAG1",
            description: "Flag1",
            byteOffset: 86,
            lengthBytes: 1,
            dataRange: [0, 255],
            initValue: 0,
            values: null,
            displayMeasurement: null
        },
        {
            id: "MIXER_LEVEL",
            description: "Mixer Level",
            byteOffset: 87,
            lengthBytes: 1,
            dataRange: [0, 127],
            initValue: 100,
            values: null,
            displayMeasurement: "dB"
        }
    ]
};

JupiterProperties.blocks.PARTINFO_SH4D_2 = {
    name: "PartInfoSH4D_2",
    byteLength: 24,
    parameters: [
        { id: "STEP_LENGTH", description: "Step Length", byteOffset: 0, lengthBytes: 1, dataRange: [0, 255], initValue: 0, values: null, displayMeasurement: "steps", displayModifier: "plusOne" },
        { id: "FIRST_STEP", description: "First Step", byteOffset: 1, lengthBytes: 1, dataRange: [0, 255], initValue: 0, values: null, displayMeasurement: "step" },
        { id: "FIRST_STEP_ON", description: "First Step On", byteOffset: 2, lengthBytes: 1, dataRange: [0, 1], initValue: 0, values: ["Off", "On"], displayMeasurement: null },
        { id: "LAST_STEP", description: "Last Step", byteOffset: 3, lengthBytes: 1, dataRange: [0, 255], initValue: 0, values: null, displayMeasurement: "step", displayModifier: "plusOne"     },
        { id: "LAST_STEP_ON", description: "Last Step On", byteOffset: 4, lengthBytes: 1, dataRange: [0, 1], initValue: 0, values: ["Off", "On"], displayMeasurement: null },
        { id: "SCALE", description: "Scale", byteOffset: 5, lengthBytes: 1, dataRange: [0, 5], initValue: 0, values: ["1/8", "1/16", "1/32", "1/4t", "1/8t", "1/16t"], displayMeasurement: null },
        { id: "PLAY_MODE", description: "Play Mode", byteOffset: 6, lengthBytes: 1, dataRange: [0, 4], initValue: 0, values: ["Forward", "Reverse", "Fwd+Rev", "Invert", "Random"], displayMeasurement: null },
        { id: "GATE_LENGTH_OFFSET", description: "Gate Length Offset", byteOffset: 7, lengthBytes: 1, dataRange: [0, 127], initValue: 80, values: null, displayMeasurement: null },
        { id: "SHUFFLE", description: "Shuffle", byteOffset: 8, lengthBytes: 1, dataRange: [0, 127], initValue: 0, values: null, displayMeasurement: "%" },
        { id: "SMOOTH", description: "Smooth", byteOffset: 9, lengthBytes: 1, dataRange: [0,1, 2], initValue: 1, values: ["Auto","Off", "On"], displayMeasurement: null },
        { id: "MOTION_RECORDING", description: "Motion Recording", byteOffset: 10, lengthBytes: 1, dataRange: [0, 1], initValue: 0, values: ["Off", "On"], displayMeasurement: null },
        { id: "MUTE", description: "Mute", byteOffset: 11, lengthBytes: 1, dataRange: [0, 1], initValue: 0, values: ["Off", "On"], displayMeasurement: null }
    ]
};

JupiterProperties.blocks.PARTINFO_SH4D_3 = { name:"PartInfoSH4D_3", byteLength:12, parameters:[] };
JupiterProperties.blocks.PARTINFO_SH4D_4 = { name:"PartInfoSH4D_4", byteLength:84, parameters:[] };

JupiterProperties.groups.PATTERN_SH4D = {
    name: "PATTERN_SH4D",
    blocks: [
        {
            blockName: "NAME",
            count: 1,
            byteOffset: [0],
            blockByteLength: 16,
            totalByteLength: 16
        },
        {
            blockName: "PATTERNINFO_SH4D",
            count: 1,
            byteOffset: [16],
            blockByteLength: 32,
            totalByteLength: 32
        },
        {
            blockName: "PARTINFO_SH4D",
            count: 5,
            byteOffset: [48, 136, 224, 312, 400],
            blockByteLength: 88,
            totalByteLength: 440
        },
        {
            blockName: "PARTINFO_SH4D_3",
            count: 5,
            byteOffset: [505, 517, 529, 541, 553],
            blockByteLength: 12,
            totalByteLength: 60
        },
        {
            blockName: "PARTINFO_SH4D_4",
            count: 5,
            byteOffset: [565, 649, 733, 817, 901],
            blockByteLength: 84,
            totalByteLength: 420
        },
        {
            blockName: "PARTINFO_SH4D_2",
            count: 5,
            byteOffset: [2228, 2252, 2276, 2300, 2324],
            blockByteLength: 24,
            totalByteLength: 120
        }
    ],
    totalByteLength: 2360
};



//---------------------------------------------------------------
// End SH-4d
//---------------------------------------------------------------




// create block shortcuts
for ( let [key, value] of Object.entries(JupiterProperties.blocks)) {
    value.paramLookup={};
    value.parameters.forEach( (param) => {
        value.paramLookup[param.id] = param;
    });
}

// create Group shortcuts
for ( let [key, value] of Object.entries(JupiterProperties.groups)) {
    value.blockLookup={};
    value.blocks.forEach( (param) => {
        value.blockLookup[param.blockName] = param;
    });
}

export default JupiterProperties;

