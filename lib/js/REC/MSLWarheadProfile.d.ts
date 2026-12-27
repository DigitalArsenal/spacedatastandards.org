import * as flatbuffers from 'flatbuffers';
import { mslWarheadKind } from './mslWarheadKind.js';
/**
 * Public or approximated warhead effect profile on a missile or OWA payload.
 * NaN means not stated.
 */
export declare class MSLWarheadProfile implements flatbuffers.IUnpackableObject<MSLWarheadProfileT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSLWarheadProfile;
    static getRootAsMSLWarheadProfile(bb: flatbuffers.ByteBuffer, obj?: MSLWarheadProfile): MSLWarheadProfile;
    static getSizePrefixedRootAsMSLWarheadProfile(bb: flatbuffers.ByteBuffer, obj?: MSLWarheadProfile): MSLWarheadProfile;
    /**
     * Warhead classification.
     */
    WARHEAD_TYPE(): mslWarheadKind;
    /**
     * Warhead mass, kg.
     */
    WARHEAD_MASS_KG(): number;
    /**
     * Shaped-charge or EFP liner / dish diameter, m.
     */
    LINER_DIAMETER_M(): number;
    /**
     * Nominal standoff distance for liner formation, m.
     */
    NOMINAL_STANDOFF_M(): number;
    /**
     * Target-class coupling (e.g. "STEEL_GIRDER", "REINFORCED_CONCRETE_PIER", "ARMOR").
     */
    TARGET_CLASS_COUPLING(): string | null;
    TARGET_CLASS_COUPLING(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Fractional uncertainty when figures are estimated or approximated.
     */
    ESTIMATE_UNCERTAINTY_FRAC(): number;
    /**
     * Source citation or public-estimate provenance note.
     */
    PROVENANCE_NOTE(): string | null;
    PROVENANCE_NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMSLWarheadProfile(builder: flatbuffers.Builder): void;
    static addWarheadType(builder: flatbuffers.Builder, WARHEAD_TYPE: mslWarheadKind): void;
    static addWarheadMassKg(builder: flatbuffers.Builder, WARHEAD_MASS_KG: number): void;
    static addLinerDiameterM(builder: flatbuffers.Builder, LINER_DIAMETER_M: number): void;
    static addNominalStandoffM(builder: flatbuffers.Builder, NOMINAL_STANDOFF_M: number): void;
    static addTargetClassCoupling(builder: flatbuffers.Builder, TARGET_CLASS_COUPLINGOffset: flatbuffers.Offset): void;
    static addEstimateUncertaintyFrac(builder: flatbuffers.Builder, ESTIMATE_UNCERTAINTY_FRAC: number): void;
    static addProvenanceNote(builder: flatbuffers.Builder, PROVENANCE_NOTEOffset: flatbuffers.Offset): void;
    static endMSLWarheadProfile(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMSLWarheadProfile(builder: flatbuffers.Builder, WARHEAD_TYPE: mslWarheadKind, WARHEAD_MASS_KG: number, LINER_DIAMETER_M: number, NOMINAL_STANDOFF_M: number, TARGET_CLASS_COUPLINGOffset: flatbuffers.Offset, ESTIMATE_UNCERTAINTY_FRAC: number, PROVENANCE_NOTEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MSLWarheadProfileT;
    unpackTo(_o: MSLWarheadProfileT): void;
}
export declare class MSLWarheadProfileT implements flatbuffers.IGeneratedObject {
    WARHEAD_TYPE: mslWarheadKind;
    WARHEAD_MASS_KG: number;
    LINER_DIAMETER_M: number;
    NOMINAL_STANDOFF_M: number;
    TARGET_CLASS_COUPLING: string | Uint8Array | null;
    ESTIMATE_UNCERTAINTY_FRAC: number;
    PROVENANCE_NOTE: string | Uint8Array | null;
    constructor(WARHEAD_TYPE?: mslWarheadKind, WARHEAD_MASS_KG?: number, LINER_DIAMETER_M?: number, NOMINAL_STANDOFF_M?: number, TARGET_CLASS_COUPLING?: string | Uint8Array | null, ESTIMATE_UNCERTAINTY_FRAC?: number, PROVENANCE_NOTE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSLWarheadProfile.d.ts.map