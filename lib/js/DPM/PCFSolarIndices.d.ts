import * as flatbuffers from 'flatbuffers';
/**
 * Constant study inputs in SFU and their centered 81-day averages. These
 * apply to a complete, constant design case. NaN means not given; zero is a
 * value. Omit SOLAR_INDICES when none of those inputs is available.
 */
export declare class PCFSolarIndices implements flatbuffers.IUnpackableObject<PCFSolarIndicesT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PCFSolarIndices;
    static getRootAsPCFSolarIndices(bb: flatbuffers.ByteBuffer, obj?: PCFSolarIndices): PCFSolarIndices;
    static getSizePrefixedRootAsPCFSolarIndices(bb: flatbuffers.ByteBuffer, obj?: PCFSolarIndices): PCFSolarIndices;
    S10(): number;
    S10_CENTRED_81(): number;
    M10(): number;
    M10_CENTRED_81(): number;
    Y10(): number;
    Y10_CENTRED_81(): number;
    /**
     * Dst-derived exospheric temperature correction, kelvin.
     */
    DTC_K(): number;
    static startPCFSolarIndices(builder: flatbuffers.Builder): void;
    static addS10(builder: flatbuffers.Builder, S10: number): void;
    static addS10Centred81(builder: flatbuffers.Builder, S10_CENTRED_81: number): void;
    static addM10(builder: flatbuffers.Builder, M10: number): void;
    static addM10Centred81(builder: flatbuffers.Builder, M10_CENTRED_81: number): void;
    static addY10(builder: flatbuffers.Builder, Y10: number): void;
    static addY10Centred81(builder: flatbuffers.Builder, Y10_CENTRED_81: number): void;
    static addDtcK(builder: flatbuffers.Builder, DTC_K: number): void;
    static endPCFSolarIndices(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPCFSolarIndices(builder: flatbuffers.Builder, S10: number, S10_CENTRED_81: number, M10: number, M10_CENTRED_81: number, Y10: number, Y10_CENTRED_81: number, DTC_K: number): flatbuffers.Offset;
    unpack(): PCFSolarIndicesT;
    unpackTo(_o: PCFSolarIndicesT): void;
}
export declare class PCFSolarIndicesT implements flatbuffers.IGeneratedObject {
    S10: number;
    S10_CENTRED_81: number;
    M10: number;
    M10_CENTRED_81: number;
    Y10: number;
    Y10_CENTRED_81: number;
    DTC_K: number;
    constructor(S10?: number, S10_CENTRED_81?: number, M10?: number, M10_CENTRED_81?: number, Y10?: number, Y10_CENTRED_81?: number, DTC_K?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PCFSolarIndices.d.ts.map