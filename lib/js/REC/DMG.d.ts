import * as flatbuffers from 'flatbuffers';
import { DMGBuildingDeformation, DMGBuildingDeformationT } from './DMGBuildingDeformation.js';
import { DMGSubsystemState, DMGSubsystemStateT } from './DMGSubsystemState.js';
/**
 * Damage Models
 */
export declare class DMG implements flatbuffers.IUnpackableObject<DMGT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): DMG;
    static getRootAsDMG(bb: flatbuffers.ByteBuffer, obj?: DMG): DMG;
    static getSizePrefixedRootAsDMG(bb: flatbuffers.ByteBuffer, obj?: DMG): DMG;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    OVERALL_HEALTH(): number;
    MOBILITY(): number;
    FIREPOWER(): number;
    MODULE_COUNT(): number;
    CREW_COUNT(): number;
    FIRE_COUNT(): number;
    FLOOD_COUNT(): number;
    IS_DESTROYED(): number;
    DESTRUCTION_CAUSE(): number;
    EXTINGUISHERS(): number;
    REPAIR_ACTIVE(): number;
    RELOAD_MULTIPLIER(): number;
    ACCURACY_MULTIPLIER(): number;
    CREW_ALIVE(): number;
    CREW_WOUNDED(): number;
    RESERVED(index: number): number | null;
    reservedLength(): number;
    reservedArray(): Uint8Array | null;
    /**
     * Canonical damaged entity identifier.
     */
    ENTITY_ID(): string | null;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Epoch as an ISO-8601 UTC timestamp.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Reference frame code (e.g. "BODY", "RIC", "ECEF").
     */
    REFERENCE_FRAME(): string | null;
    REFERENCE_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Faction identifier ($OPS.FACTIONS[].FACTION_ID).
     */
    FACTION_ID(): string | null;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional originating $ADJ adjudication CID that produced this state.
     */
    ADJUDICATION_CID(): string | null;
    ADJUDICATION_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Per-subsystem health states (including spacecraft bus, solar array, EPS, ADCS, payloads, TT&C).
     */
    SUBSYSTEMS(index: number, obj?: DMGSubsystemState): DMGSubsystemState | null;
    subsystemsLength(): number;
    /**
     * Optional CIDv1 of the originating $BLT blast/detonation event record.
     */
    BLAST_EVENT_CID(): string | null;
    BLAST_EVENT_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Per-building and per-structure physical deformation states for terrain/RealityEdge rendering.
     */
    BUILDING_DEFORMATIONS(index: number, obj?: DMGBuildingDeformation): DMGBuildingDeformation | null;
    buildingDeformationsLength(): number;
    /**
     * Remaining onboard field jury-rig repair kits (0..255).
     */
    REPAIR_KITS_REMAINING(): number;
    /**
     * Fractional progress [0..1] of an active R1/R2/R3 repair operation (NaN when idle).
     */
    REPAIR_PROGRESS_FRAC(): number;
    static startDMG(builder: flatbuffers.Builder): void;
    static addOverallHealth(builder: flatbuffers.Builder, OVERALL_HEALTH: number): void;
    static addMobility(builder: flatbuffers.Builder, MOBILITY: number): void;
    static addFirepower(builder: flatbuffers.Builder, FIREPOWER: number): void;
    static addModuleCount(builder: flatbuffers.Builder, MODULE_COUNT: number): void;
    static addCrewCount(builder: flatbuffers.Builder, CREW_COUNT: number): void;
    static addFireCount(builder: flatbuffers.Builder, FIRE_COUNT: number): void;
    static addFloodCount(builder: flatbuffers.Builder, FLOOD_COUNT: number): void;
    static addIsDestroyed(builder: flatbuffers.Builder, IS_DESTROYED: number): void;
    static addDestructionCause(builder: flatbuffers.Builder, DESTRUCTION_CAUSE: number): void;
    static addExtinguishers(builder: flatbuffers.Builder, EXTINGUISHERS: number): void;
    static addRepairActive(builder: flatbuffers.Builder, REPAIR_ACTIVE: number): void;
    static addReloadMultiplier(builder: flatbuffers.Builder, RELOAD_MULTIPLIER: number): void;
    static addAccuracyMultiplier(builder: flatbuffers.Builder, ACCURACY_MULTIPLIER: number): void;
    static addCrewAlive(builder: flatbuffers.Builder, CREW_ALIVE: number): void;
    static addCrewWounded(builder: flatbuffers.Builder, CREW_WOUNDED: number): void;
    static addReserved(builder: flatbuffers.Builder, RESERVEDOffset: flatbuffers.Offset): void;
    static createReservedVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startReservedVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addAdjudicationCid(builder: flatbuffers.Builder, ADJUDICATION_CIDOffset: flatbuffers.Offset): void;
    static addSubsystems(builder: flatbuffers.Builder, SUBSYSTEMSOffset: flatbuffers.Offset): void;
    static createSubsystemsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSubsystemsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBlastEventCid(builder: flatbuffers.Builder, BLAST_EVENT_CIDOffset: flatbuffers.Offset): void;
    static addBuildingDeformations(builder: flatbuffers.Builder, BUILDING_DEFORMATIONSOffset: flatbuffers.Offset): void;
    static createBuildingDeformationsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBuildingDeformationsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRepairKitsRemaining(builder: flatbuffers.Builder, REPAIR_KITS_REMAINING: number): void;
    static addRepairProgressFrac(builder: flatbuffers.Builder, REPAIR_PROGRESS_FRAC: number): void;
    static endDMG(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishDMGBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedDMGBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createDMG(builder: flatbuffers.Builder, OVERALL_HEALTH: number, MOBILITY: number, FIREPOWER: number, MODULE_COUNT: number, CREW_COUNT: number, FIRE_COUNT: number, FLOOD_COUNT: number, IS_DESTROYED: number, DESTRUCTION_CAUSE: number, EXTINGUISHERS: number, REPAIR_ACTIVE: number, RELOAD_MULTIPLIER: number, ACCURACY_MULTIPLIER: number, CREW_ALIVE: number, CREW_WOUNDED: number, RESERVEDOffset: flatbuffers.Offset, ENTITY_IDOffset: flatbuffers.Offset, EPOCHOffset: flatbuffers.Offset, REFERENCE_FRAMEOffset: flatbuffers.Offset, FACTION_IDOffset: flatbuffers.Offset, ADJUDICATION_CIDOffset: flatbuffers.Offset, SUBSYSTEMSOffset: flatbuffers.Offset, BLAST_EVENT_CIDOffset: flatbuffers.Offset, BUILDING_DEFORMATIONSOffset: flatbuffers.Offset, REPAIR_KITS_REMAINING: number, REPAIR_PROGRESS_FRAC: number): flatbuffers.Offset;
    unpack(): DMGT;
    unpackTo(_o: DMGT): void;
}
export declare class DMGT implements flatbuffers.IGeneratedObject {
    OVERALL_HEALTH: number;
    MOBILITY: number;
    FIREPOWER: number;
    MODULE_COUNT: number;
    CREW_COUNT: number;
    FIRE_COUNT: number;
    FLOOD_COUNT: number;
    IS_DESTROYED: number;
    DESTRUCTION_CAUSE: number;
    EXTINGUISHERS: number;
    REPAIR_ACTIVE: number;
    RELOAD_MULTIPLIER: number;
    ACCURACY_MULTIPLIER: number;
    CREW_ALIVE: number;
    CREW_WOUNDED: number;
    RESERVED: (number)[];
    ENTITY_ID: string | Uint8Array | null;
    EPOCH: string | Uint8Array | null;
    REFERENCE_FRAME: string | Uint8Array | null;
    FACTION_ID: string | Uint8Array | null;
    ADJUDICATION_CID: string | Uint8Array | null;
    SUBSYSTEMS: (DMGSubsystemStateT)[];
    BLAST_EVENT_CID: string | Uint8Array | null;
    BUILDING_DEFORMATIONS: (DMGBuildingDeformationT)[];
    REPAIR_KITS_REMAINING: number;
    REPAIR_PROGRESS_FRAC: number;
    constructor(OVERALL_HEALTH?: number, MOBILITY?: number, FIREPOWER?: number, MODULE_COUNT?: number, CREW_COUNT?: number, FIRE_COUNT?: number, FLOOD_COUNT?: number, IS_DESTROYED?: number, DESTRUCTION_CAUSE?: number, EXTINGUISHERS?: number, REPAIR_ACTIVE?: number, RELOAD_MULTIPLIER?: number, ACCURACY_MULTIPLIER?: number, CREW_ALIVE?: number, CREW_WOUNDED?: number, RESERVED?: (number)[], ENTITY_ID?: string | Uint8Array | null, EPOCH?: string | Uint8Array | null, REFERENCE_FRAME?: string | Uint8Array | null, FACTION_ID?: string | Uint8Array | null, ADJUDICATION_CID?: string | Uint8Array | null, SUBSYSTEMS?: (DMGSubsystemStateT)[], BLAST_EVENT_CID?: string | Uint8Array | null, BUILDING_DEFORMATIONS?: (DMGBuildingDeformationT)[], REPAIR_KITS_REMAINING?: number, REPAIR_PROGRESS_FRAC?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=DMG.d.ts.map