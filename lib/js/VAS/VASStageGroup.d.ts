import * as flatbuffers from 'flatbuffers';
/**
 * One ordered staging group fired in sequence during launch or flight.
 */
export declare class VASStageGroup implements flatbuffers.IUnpackableObject<VASStageGroupT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VASStageGroup;
    static getRootAsVASStageGroup(bb: flatbuffers.ByteBuffer, obj?: VASStageGroup): VASStageGroup;
    static getSizePrefixedRootAsVASStageGroup(bb: flatbuffers.ByteBuffer, obj?: VASStageGroup): VASStageGroup;
    /**
     * Stage activation order (0 = first/liftoff ignition).
     */
    STAGE_INDEX(): number;
    /**
     * Short label (e.g. "Liftoff (9x Merlin 1D)", "MECO + Stage Sep").
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Part instances ignited, decoupled, or deployed when this stage triggers.
     */
    PART_INSTANCE_IDS(index: number): string;
    PART_INSTANCE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    partInstanceIdsLength(): number;
    /**
     * Delay after prior stage cutoff before ignition, s. NaN if immediate.
     */
    IGNITION_DELAY_S(): number;
    /**
     * Separation impulse applied to detached sub-stack, N*s. NaN if none.
     */
    SEPARATION_IMPULSE_NS(): number;
    /**
     * True when upper stage ignites prior to lower stage separation.
     */
    HOT_STAGE(): boolean;
    /**
     * Compiled stage performance budgets (WASM analysis/vehicle-compiler).
     */
    STAGE_DRY_MASS_KG(): number;
    STAGE_WET_MASS_KG(): number;
    STAGE_THRUST_SL_N(): number;
    STAGE_THRUST_VAC_N(): number;
    STAGE_TWR_SL(): number;
    STAGE_TWR_VAC(): number;
    STAGE_DELTA_V_SL_M_S(): number;
    STAGE_DELTA_V_VAC_M_S(): number;
    STAGE_BURN_TIME_S(): number;
    static startVASStageGroup(builder: flatbuffers.Builder): void;
    static addStageIndex(builder: flatbuffers.Builder, STAGE_INDEX: number): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addPartInstanceIds(builder: flatbuffers.Builder, PART_INSTANCE_IDSOffset: flatbuffers.Offset): void;
    static createPartInstanceIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPartInstanceIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addIgnitionDelayS(builder: flatbuffers.Builder, IGNITION_DELAY_S: number): void;
    static addSeparationImpulseNs(builder: flatbuffers.Builder, SEPARATION_IMPULSE_NS: number): void;
    static addHotStage(builder: flatbuffers.Builder, HOT_STAGE: boolean): void;
    static addStageDryMassKg(builder: flatbuffers.Builder, STAGE_DRY_MASS_KG: number): void;
    static addStageWetMassKg(builder: flatbuffers.Builder, STAGE_WET_MASS_KG: number): void;
    static addStageThrustSlN(builder: flatbuffers.Builder, STAGE_THRUST_SL_N: number): void;
    static addStageThrustVacN(builder: flatbuffers.Builder, STAGE_THRUST_VAC_N: number): void;
    static addStageTwrSl(builder: flatbuffers.Builder, STAGE_TWR_SL: number): void;
    static addStageTwrVac(builder: flatbuffers.Builder, STAGE_TWR_VAC: number): void;
    static addStageDeltaVSlMS(builder: flatbuffers.Builder, STAGE_DELTA_V_SL_M_S: number): void;
    static addStageDeltaVVacMS(builder: flatbuffers.Builder, STAGE_DELTA_V_VAC_M_S: number): void;
    static addStageBurnTimeS(builder: flatbuffers.Builder, STAGE_BURN_TIME_S: number): void;
    static endVASStageGroup(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createVASStageGroup(builder: flatbuffers.Builder, STAGE_INDEX: number, LABELOffset: flatbuffers.Offset, PART_INSTANCE_IDSOffset: flatbuffers.Offset, IGNITION_DELAY_S: number, SEPARATION_IMPULSE_NS: number, HOT_STAGE: boolean, STAGE_DRY_MASS_KG: number, STAGE_WET_MASS_KG: number, STAGE_THRUST_SL_N: number, STAGE_THRUST_VAC_N: number, STAGE_TWR_SL: number, STAGE_TWR_VAC: number, STAGE_DELTA_V_SL_M_S: number, STAGE_DELTA_V_VAC_M_S: number, STAGE_BURN_TIME_S: number): flatbuffers.Offset;
    unpack(): VASStageGroupT;
    unpackTo(_o: VASStageGroupT): void;
}
export declare class VASStageGroupT implements flatbuffers.IGeneratedObject {
    STAGE_INDEX: number;
    LABEL: string | Uint8Array | null;
    PART_INSTANCE_IDS: (string)[];
    IGNITION_DELAY_S: number;
    SEPARATION_IMPULSE_NS: number;
    HOT_STAGE: boolean;
    STAGE_DRY_MASS_KG: number;
    STAGE_WET_MASS_KG: number;
    STAGE_THRUST_SL_N: number;
    STAGE_THRUST_VAC_N: number;
    STAGE_TWR_SL: number;
    STAGE_TWR_VAC: number;
    STAGE_DELTA_V_SL_M_S: number;
    STAGE_DELTA_V_VAC_M_S: number;
    STAGE_BURN_TIME_S: number;
    constructor(STAGE_INDEX?: number, LABEL?: string | Uint8Array | null, PART_INSTANCE_IDS?: (string)[], IGNITION_DELAY_S?: number, SEPARATION_IMPULSE_NS?: number, HOT_STAGE?: boolean, STAGE_DRY_MASS_KG?: number, STAGE_WET_MASS_KG?: number, STAGE_THRUST_SL_N?: number, STAGE_THRUST_VAC_N?: number, STAGE_TWR_SL?: number, STAGE_TWR_VAC?: number, STAGE_DELTA_V_SL_M_S?: number, STAGE_DELTA_V_VAC_M_S?: number, STAGE_BURN_TIME_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VASStageGroup.d.ts.map