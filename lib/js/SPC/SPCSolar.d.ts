import * as flatbuffers from 'flatbuffers';
/**
 * Solar cell or array ratings. A rating describes one cell or the specified array.
 */
export declare class SPCSolar implements flatbuffers.IUnpackableObject<SPCSolarT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCSolar;
    static getRootAsSPCSolar(bb: flatbuffers.ByteBuffer, obj?: SPCSolar): SPCSolar;
    static getSizePrefixedRootAsSPCSolar(bb: flatbuffers.ByteBuffer, obj?: SPCSolar): SPCSolar;
    SOLAR_PEAK_W(): number;
    SOLAR_BOL_W(): number;
    SOLAR_EOL_W(): number;
    SOLAR_RATED_W(): number;
    SOLAR_VMP_V(): number;
    SOLAR_IMP_A(): number;
    SOLAR_MAX_V(): number;
    SOLAR_MAX_A(): number;
    /**
     * -1: not stated.
     */
    CELL_COUNT(): number;
    EFFICIENCY_PCT(): number;
    static startSPCSolar(builder: flatbuffers.Builder): void;
    static addSolarPeakW(builder: flatbuffers.Builder, SOLAR_PEAK_W: number): void;
    static addSolarBolW(builder: flatbuffers.Builder, SOLAR_BOL_W: number): void;
    static addSolarEolW(builder: flatbuffers.Builder, SOLAR_EOL_W: number): void;
    static addSolarRatedW(builder: flatbuffers.Builder, SOLAR_RATED_W: number): void;
    static addSolarVmpV(builder: flatbuffers.Builder, SOLAR_VMP_V: number): void;
    static addSolarImpA(builder: flatbuffers.Builder, SOLAR_IMP_A: number): void;
    static addSolarMaxV(builder: flatbuffers.Builder, SOLAR_MAX_V: number): void;
    static addSolarMaxA(builder: flatbuffers.Builder, SOLAR_MAX_A: number): void;
    static addCellCount(builder: flatbuffers.Builder, CELL_COUNT: number): void;
    static addEfficiencyPct(builder: flatbuffers.Builder, EFFICIENCY_PCT: number): void;
    static endSPCSolar(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCSolar(builder: flatbuffers.Builder, SOLAR_PEAK_W: number, SOLAR_BOL_W: number, SOLAR_EOL_W: number, SOLAR_RATED_W: number, SOLAR_VMP_V: number, SOLAR_IMP_A: number, SOLAR_MAX_V: number, SOLAR_MAX_A: number, CELL_COUNT: number, EFFICIENCY_PCT: number): flatbuffers.Offset;
    unpack(): SPCSolarT;
    unpackTo(_o: SPCSolarT): void;
}
export declare class SPCSolarT implements flatbuffers.IGeneratedObject {
    SOLAR_PEAK_W: number;
    SOLAR_BOL_W: number;
    SOLAR_EOL_W: number;
    SOLAR_RATED_W: number;
    SOLAR_VMP_V: number;
    SOLAR_IMP_A: number;
    SOLAR_MAX_V: number;
    SOLAR_MAX_A: number;
    CELL_COUNT: number;
    EFFICIENCY_PCT: number;
    constructor(SOLAR_PEAK_W?: number, SOLAR_BOL_W?: number, SOLAR_EOL_W?: number, SOLAR_RATED_W?: number, SOLAR_VMP_V?: number, SOLAR_IMP_A?: number, SOLAR_MAX_V?: number, SOLAR_MAX_A?: number, CELL_COUNT?: number, EFFICIENCY_PCT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCSolar.d.ts.map