import * as flatbuffers from 'flatbuffers';
import { wpnWarheadKind } from './wpnWarheadKind.js';
/**
 * Public or approximated warhead effect profile for modular munitions and OWA payloads.
 * NaN means not stated.
 */
export declare class WPNWarheadProfile implements flatbuffers.IUnpackableObject<WPNWarheadProfileT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WPNWarheadProfile;
    static getRootAsWPNWarheadProfile(bb: flatbuffers.ByteBuffer, obj?: WPNWarheadProfile): WPNWarheadProfile;
    static getSizePrefixedRootAsWPNWarheadProfile(bb: flatbuffers.ByteBuffer, obj?: WPNWarheadProfile): WPNWarheadProfile;
    /**
     * Warhead classification.
     */
    WARHEAD_TYPE(): wpnWarheadKind;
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
    /**
     * Nominal explosive yield in kilotons TNT equivalent. NaN means not stated.
     */
    YIELD_KT(): number;
    /**
     * Minimum selectable or published yield in kilotons TNT equivalent. NaN means not stated.
     */
    MIN_YIELD_KT(): number;
    /**
     * Maximum selectable or published yield in kilotons TNT equivalent. NaN means not stated.
     */
    MAX_YIELD_KT(): number;
    /**
     * Number of independently targetable reentry vehicles (MIRVs). 0 means single warhead or not stated.
     */
    MIRV_COUNT(): number;
    /**
     * Number of penetration aids / decoys carried by the payload bus. 0 means none or not stated.
     */
    DECOY_COUNT(): number;
    /**
     * Circular error probable (CEP), m. NaN means not stated.
     */
    CEP_M(): number;
    /**
     * Nominal detonation burst height above ground level, m (0 = surface burst). NaN means not stated.
     */
    NOMINAL_BURST_HEIGHT_M(): number;
    static startWPNWarheadProfile(builder: flatbuffers.Builder): void;
    static addWarheadType(builder: flatbuffers.Builder, WARHEAD_TYPE: wpnWarheadKind): void;
    static addWarheadMassKg(builder: flatbuffers.Builder, WARHEAD_MASS_KG: number): void;
    static addLinerDiameterM(builder: flatbuffers.Builder, LINER_DIAMETER_M: number): void;
    static addNominalStandoffM(builder: flatbuffers.Builder, NOMINAL_STANDOFF_M: number): void;
    static addTargetClassCoupling(builder: flatbuffers.Builder, TARGET_CLASS_COUPLINGOffset: flatbuffers.Offset): void;
    static addEstimateUncertaintyFrac(builder: flatbuffers.Builder, ESTIMATE_UNCERTAINTY_FRAC: number): void;
    static addProvenanceNote(builder: flatbuffers.Builder, PROVENANCE_NOTEOffset: flatbuffers.Offset): void;
    static addYieldKt(builder: flatbuffers.Builder, YIELD_KT: number): void;
    static addMinYieldKt(builder: flatbuffers.Builder, MIN_YIELD_KT: number): void;
    static addMaxYieldKt(builder: flatbuffers.Builder, MAX_YIELD_KT: number): void;
    static addMirvCount(builder: flatbuffers.Builder, MIRV_COUNT: number): void;
    static addDecoyCount(builder: flatbuffers.Builder, DECOY_COUNT: number): void;
    static addCepM(builder: flatbuffers.Builder, CEP_M: number): void;
    static addNominalBurstHeightM(builder: flatbuffers.Builder, NOMINAL_BURST_HEIGHT_M: number): void;
    static endWPNWarheadProfile(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWPNWarheadProfile(builder: flatbuffers.Builder, WARHEAD_TYPE: wpnWarheadKind, WARHEAD_MASS_KG: number, LINER_DIAMETER_M: number, NOMINAL_STANDOFF_M: number, TARGET_CLASS_COUPLINGOffset: flatbuffers.Offset, ESTIMATE_UNCERTAINTY_FRAC: number, PROVENANCE_NOTEOffset: flatbuffers.Offset, YIELD_KT: number, MIN_YIELD_KT: number, MAX_YIELD_KT: number, MIRV_COUNT: number, DECOY_COUNT: number, CEP_M: number, NOMINAL_BURST_HEIGHT_M: number): flatbuffers.Offset;
    unpack(): WPNWarheadProfileT;
    unpackTo(_o: WPNWarheadProfileT): void;
}
export declare class WPNWarheadProfileT implements flatbuffers.IGeneratedObject {
    WARHEAD_TYPE: wpnWarheadKind;
    WARHEAD_MASS_KG: number;
    LINER_DIAMETER_M: number;
    NOMINAL_STANDOFF_M: number;
    TARGET_CLASS_COUPLING: string | Uint8Array | null;
    ESTIMATE_UNCERTAINTY_FRAC: number;
    PROVENANCE_NOTE: string | Uint8Array | null;
    YIELD_KT: number;
    MIN_YIELD_KT: number;
    MAX_YIELD_KT: number;
    MIRV_COUNT: number;
    DECOY_COUNT: number;
    CEP_M: number;
    NOMINAL_BURST_HEIGHT_M: number;
    constructor(WARHEAD_TYPE?: wpnWarheadKind, WARHEAD_MASS_KG?: number, LINER_DIAMETER_M?: number, NOMINAL_STANDOFF_M?: number, TARGET_CLASS_COUPLING?: string | Uint8Array | null, ESTIMATE_UNCERTAINTY_FRAC?: number, PROVENANCE_NOTE?: string | Uint8Array | null, YIELD_KT?: number, MIN_YIELD_KT?: number, MAX_YIELD_KT?: number, MIRV_COUNT?: number, DECOY_COUNT?: number, CEP_M?: number, NOMINAL_BURST_HEIGHT_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WPNWarheadProfile.d.ts.map