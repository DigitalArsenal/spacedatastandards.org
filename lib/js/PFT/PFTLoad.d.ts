import * as flatbuffers from 'flatbuffers';
import { pftMatter } from './pftMatter.js';
/**
 * One kind of matter in one puff.
 */
export declare class PFTLoad implements flatbuffers.IUnpackableObject<PFTLoadT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PFTLoad;
    static getRootAsPFTLoad(bb: flatbuffers.ByteBuffer, obj?: PFTLoad): PFTLoad;
    static getSizePrefixedRootAsPFTLoad(bb: flatbuffers.ByteBuffer, obj?: PFTLoad): PFTLoad;
    /**
     * Kind of matter; the PFTConstituent with the same MATTER describes it.
     */
    MATTER(): pftMatter;
    /**
     * Released mass, kg. For LIQUID_WATER and WATER_ICE, the largest mass that is
     * condensed at one time.
     */
    MASS_KG(): number;
    /**
     * Extinction cross-section of that mass, m^2. NaN: not stated, and a reader
     * does not draw the load. 0: it does not show.
     */
    EXTINCTION_AREA_M2(): number;
    /**
     * Speed at which it falls through the air, m/s. 0: it does not. NaN: not
     * stated.
     */
    SETTLING_M_PER_S(): number;
    /**
     * Age at which it first shows, s. 0, also when left out: at its release.
     * 0 <= ONSET_S <= PEAK_S <= END_S.
     */
    ONSET_S(): number;
    /**
     * Age at which it is all there, s. 0, also when left out: at its release.
     */
    PEAK_S(): number;
    /**
     * Age at which it is gone, s. Infinite, also when left out: it stays, and
     * only thins out.
     */
    END_S(): number;
    /**
     * Exponent of its loss between PEAK_S and END_S, over 0. Needed only where
     * END_S is finite, and ignored where END_S is infinite. NaN: not stated.
     */
    DECAY_EXPONENT(): number;
    static startPFTLoad(builder: flatbuffers.Builder): void;
    static addMatter(builder: flatbuffers.Builder, MATTER: pftMatter): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addExtinctionAreaM2(builder: flatbuffers.Builder, EXTINCTION_AREA_M2: number): void;
    static addSettlingMPerS(builder: flatbuffers.Builder, SETTLING_M_PER_S: number): void;
    static addOnsetS(builder: flatbuffers.Builder, ONSET_S: number): void;
    static addPeakS(builder: flatbuffers.Builder, PEAK_S: number): void;
    static addEndS(builder: flatbuffers.Builder, END_S: number): void;
    static addDecayExponent(builder: flatbuffers.Builder, DECAY_EXPONENT: number): void;
    static endPFTLoad(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPFTLoad(builder: flatbuffers.Builder, MATTER: pftMatter, MASS_KG: number, EXTINCTION_AREA_M2: number, SETTLING_M_PER_S: number, ONSET_S: number, PEAK_S: number, END_S: number, DECAY_EXPONENT: number): flatbuffers.Offset;
    unpack(): PFTLoadT;
    unpackTo(_o: PFTLoadT): void;
}
export declare class PFTLoadT implements flatbuffers.IGeneratedObject {
    MATTER: pftMatter;
    MASS_KG: number;
    EXTINCTION_AREA_M2: number;
    SETTLING_M_PER_S: number;
    ONSET_S: number;
    PEAK_S: number;
    END_S: number;
    DECAY_EXPONENT: number;
    constructor(MATTER?: pftMatter, MASS_KG?: number, EXTINCTION_AREA_M2?: number, SETTLING_M_PER_S?: number, ONSET_S?: number, PEAK_S?: number, END_S?: number, DECAY_EXPONENT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PFTLoad.d.ts.map