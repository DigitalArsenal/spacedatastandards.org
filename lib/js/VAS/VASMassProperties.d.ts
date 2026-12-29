import * as flatbuffers from 'flatbuffers';
import { VASVector3, VASVector3T } from './VASVector3.js';
/**
 * Compiled aggregate mass, center of mass, inertia, and delta-v properties.
 */
export declare class VASMassProperties implements flatbuffers.IUnpackableObject<VASMassPropertiesT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VASMassProperties;
    static getRootAsVASMassProperties(bb: flatbuffers.ByteBuffer, obj?: VASMassProperties): VASMassProperties;
    static getSizePrefixedRootAsVASMassProperties(bb: flatbuffers.ByteBuffer, obj?: VASMassProperties): VASMassProperties;
    DRY_MASS_KG(): number;
    WET_MASS_KG(): number;
    COM_DRY_M(obj?: VASVector3): VASVector3 | null;
    COM_WET_M(obj?: VASVector3): VASVector3 | null;
    /**
     * Principal moments of inertia (Ixx, Iyy, Izz) about CoM, kg*m^2.
     */
    INERTIA_DRY_KG_M2(obj?: VASVector3): VASVector3 | null;
    INERTIA_WET_KG_M2(obj?: VASVector3): VASVector3 | null;
    LENGTH_M(): number;
    MAX_DIAMETER_M(): number;
    REFERENCE_AREA_M2(): number;
    TOTAL_DELTA_V_VAC_M_S(): number;
    LIFTOFF_TWR_SL(): number;
    /**
     * Published aggregate hardware cost where sourced; NaN if unpublished.
     */
    ESTIMATED_COST_USD(): number;
    COST_YEAR(): number;
    static startVASMassProperties(builder: flatbuffers.Builder): void;
    static addDryMassKg(builder: flatbuffers.Builder, DRY_MASS_KG: number): void;
    static addWetMassKg(builder: flatbuffers.Builder, WET_MASS_KG: number): void;
    static addComDryM(builder: flatbuffers.Builder, COM_DRY_MOffset: flatbuffers.Offset): void;
    static addComWetM(builder: flatbuffers.Builder, COM_WET_MOffset: flatbuffers.Offset): void;
    static addInertiaDryKgM2(builder: flatbuffers.Builder, INERTIA_DRY_KG_M2Offset: flatbuffers.Offset): void;
    static addInertiaWetKgM2(builder: flatbuffers.Builder, INERTIA_WET_KG_M2Offset: flatbuffers.Offset): void;
    static addLengthM(builder: flatbuffers.Builder, LENGTH_M: number): void;
    static addMaxDiameterM(builder: flatbuffers.Builder, MAX_DIAMETER_M: number): void;
    static addReferenceAreaM2(builder: flatbuffers.Builder, REFERENCE_AREA_M2: number): void;
    static addTotalDeltaVVacMS(builder: flatbuffers.Builder, TOTAL_DELTA_V_VAC_M_S: number): void;
    static addLiftoffTwrSl(builder: flatbuffers.Builder, LIFTOFF_TWR_SL: number): void;
    static addEstimatedCostUsd(builder: flatbuffers.Builder, ESTIMATED_COST_USD: number): void;
    static addCostYear(builder: flatbuffers.Builder, COST_YEAR: number): void;
    static endVASMassProperties(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VASMassPropertiesT;
    unpackTo(_o: VASMassPropertiesT): void;
}
export declare class VASMassPropertiesT implements flatbuffers.IGeneratedObject {
    DRY_MASS_KG: number;
    WET_MASS_KG: number;
    COM_DRY_M: VASVector3T | null;
    COM_WET_M: VASVector3T | null;
    INERTIA_DRY_KG_M2: VASVector3T | null;
    INERTIA_WET_KG_M2: VASVector3T | null;
    LENGTH_M: number;
    MAX_DIAMETER_M: number;
    REFERENCE_AREA_M2: number;
    TOTAL_DELTA_V_VAC_M_S: number;
    LIFTOFF_TWR_SL: number;
    ESTIMATED_COST_USD: number;
    COST_YEAR: number;
    constructor(DRY_MASS_KG?: number, WET_MASS_KG?: number, COM_DRY_M?: VASVector3T | null, COM_WET_M?: VASVector3T | null, INERTIA_DRY_KG_M2?: VASVector3T | null, INERTIA_WET_KG_M2?: VASVector3T | null, LENGTH_M?: number, MAX_DIAMETER_M?: number, REFERENCE_AREA_M2?: number, TOTAL_DELTA_V_VAC_M_S?: number, LIFTOFF_TWR_SL?: number, ESTIMATED_COST_USD?: number, COST_YEAR?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VASMassProperties.d.ts.map