import * as flatbuffers from 'flatbuffers';
/**
 * The numeric tests used by catalog-serve/6, not an expression language.
 * Regimes are tested in order; all stated bounds must match. NaN means
 * absent. Minima and REV_PER_DAY_MAX are inclusive; the other maxima are
 * exclusive. Rev/day is 1440 / periodMinutes. Eccentricity is
 * (apogeeKm-perigeeKm)/(apogeeKm+perigeeKm+2*6378.137), as registered.
 * A finite nonzero period is required before testing any regime. Missing
 * or nonfinite orbit inputs cannot satisfy a stated bound.
 */
export declare class XMTCausalRegime implements flatbuffers.IUnpackableObject<XMTCausalRegimeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): XMTCausalRegime;
    static getRootAsXMTCausalRegime(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRegime): XMTCausalRegime;
    static getSizePrefixedRootAsXMTCausalRegime(bb: flatbuffers.ByteBuffer, obj?: XMTCausalRegime): XMTCausalRegime;
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ECCENTRICITY_MIN(): number;
    REV_PER_DAY_MIN(): number;
    REV_PER_DAY_MAX(): number;
    INCLINATION_DEG_MAX(): number;
    PERIGEE_KM_MAX(): number;
    static startXMTCausalRegime(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addEccentricityMin(builder: flatbuffers.Builder, ECCENTRICITY_MIN: number): void;
    static addRevPerDayMin(builder: flatbuffers.Builder, REV_PER_DAY_MIN: number): void;
    static addRevPerDayMax(builder: flatbuffers.Builder, REV_PER_DAY_MAX: number): void;
    static addInclinationDegMax(builder: flatbuffers.Builder, INCLINATION_DEG_MAX: number): void;
    static addPerigeeKmMax(builder: flatbuffers.Builder, PERIGEE_KM_MAX: number): void;
    static endXMTCausalRegime(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createXMTCausalRegime(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, ECCENTRICITY_MIN: number, REV_PER_DAY_MIN: number, REV_PER_DAY_MAX: number, INCLINATION_DEG_MAX: number, PERIGEE_KM_MAX: number): flatbuffers.Offset;
    unpack(): XMTCausalRegimeT;
    unpackTo(_o: XMTCausalRegimeT): void;
}
export declare class XMTCausalRegimeT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    ECCENTRICITY_MIN: number;
    REV_PER_DAY_MIN: number;
    REV_PER_DAY_MAX: number;
    INCLINATION_DEG_MAX: number;
    PERIGEE_KM_MAX: number;
    constructor(NAME?: string | Uint8Array | null, ECCENTRICITY_MIN?: number, REV_PER_DAY_MIN?: number, REV_PER_DAY_MAX?: number, INCLINATION_DEG_MAX?: number, PERIGEE_KM_MAX?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=XMTCausalRegime.d.ts.map