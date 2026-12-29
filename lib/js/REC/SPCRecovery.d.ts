import * as flatbuffers from 'flatbuffers';
/**
 * Recovery subsystem ratings (parachutes, landing legs, splashdown buoyancy).
 */
export declare class SPCRecovery implements flatbuffers.IUnpackableObject<SPCRecoveryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCRecovery;
    static getRootAsSPCRecovery(bb: flatbuffers.ByteBuffer, obj?: SPCRecovery): SPCRecovery;
    static getSizePrefixedRootAsSPCRecovery(bb: flatbuffers.ByteBuffer, obj?: SPCRecovery): SPCRecovery;
    /**
     * Recovery architecture (e.g. "DROGUE_MAIN_CHUTE", "CRUSHABLE_LEG", "GRID_FIN").
     */
    RECOVERY_TYPE(): string | null;
    RECOVERY_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CHUTE_STAGE_COUNT(): number;
    DEPLOY_ALTITUDE_M(): number;
    DEPLOY_SPEED_LIMIT_M_S(): number;
    CANOPY_CD_AREA_M2(): number;
    INFLATION_TIME_S(): number;
    STRUT_CRUSH_ENERGY_J(): number;
    BUOYANCY_VOLUME_M3(): number;
    static startSPCRecovery(builder: flatbuffers.Builder): void;
    static addRecoveryType(builder: flatbuffers.Builder, RECOVERY_TYPEOffset: flatbuffers.Offset): void;
    static addChuteStageCount(builder: flatbuffers.Builder, CHUTE_STAGE_COUNT: number): void;
    static addDeployAltitudeM(builder: flatbuffers.Builder, DEPLOY_ALTITUDE_M: number): void;
    static addDeploySpeedLimitMS(builder: flatbuffers.Builder, DEPLOY_SPEED_LIMIT_M_S: number): void;
    static addCanopyCdAreaM2(builder: flatbuffers.Builder, CANOPY_CD_AREA_M2: number): void;
    static addInflationTimeS(builder: flatbuffers.Builder, INFLATION_TIME_S: number): void;
    static addStrutCrushEnergyJ(builder: flatbuffers.Builder, STRUT_CRUSH_ENERGY_J: number): void;
    static addBuoyancyVolumeM3(builder: flatbuffers.Builder, BUOYANCY_VOLUME_M3: number): void;
    static endSPCRecovery(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCRecovery(builder: flatbuffers.Builder, RECOVERY_TYPEOffset: flatbuffers.Offset, CHUTE_STAGE_COUNT: number, DEPLOY_ALTITUDE_M: number, DEPLOY_SPEED_LIMIT_M_S: number, CANOPY_CD_AREA_M2: number, INFLATION_TIME_S: number, STRUT_CRUSH_ENERGY_J: number, BUOYANCY_VOLUME_M3: number): flatbuffers.Offset;
    unpack(): SPCRecoveryT;
    unpackTo(_o: SPCRecoveryT): void;
}
export declare class SPCRecoveryT implements flatbuffers.IGeneratedObject {
    RECOVERY_TYPE: string | Uint8Array | null;
    CHUTE_STAGE_COUNT: number;
    DEPLOY_ALTITUDE_M: number;
    DEPLOY_SPEED_LIMIT_M_S: number;
    CANOPY_CD_AREA_M2: number;
    INFLATION_TIME_S: number;
    STRUT_CRUSH_ENERGY_J: number;
    BUOYANCY_VOLUME_M3: number;
    constructor(RECOVERY_TYPE?: string | Uint8Array | null, CHUTE_STAGE_COUNT?: number, DEPLOY_ALTITUDE_M?: number, DEPLOY_SPEED_LIMIT_M_S?: number, CANOPY_CD_AREA_M2?: number, INFLATION_TIME_S?: number, STRUT_CRUSH_ENERGY_J?: number, BUOYANCY_VOLUME_M3?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCRecovery.d.ts.map