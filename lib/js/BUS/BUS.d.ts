import * as flatbuffers from 'flatbuffers';
import { BUSRecoverySystem, BUSRecoverySystemT } from './BUSRecoverySystem.js';
import { BusStabilizationType } from './BusStabilizationType.js';
import { BusSurfaceInterface, BusSurfaceInterfaceT } from './BusSurfaceInterface.js';
import { CompositeModule, CompositeModuleT } from './CompositeModule.js';
import { ModuleAttachmentInterval, ModuleAttachmentIntervalT } from './ModuleAttachmentInterval.js';
import { busSize } from './busSize.js';
import { busThermalSurvivalArch } from './busThermalSurvivalArch.js';
/**
 * Satellite Bus Specification
 */
export declare class BUS implements flatbuffers.IUnpackableObject<BUST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BUS;
    static getRootAsBUS(bb: flatbuffers.ByteBuffer, obj?: BUS): BUS;
    static getSizePrefixedRootAsBUS(bb: flatbuffers.ByteBuffer, obj?: BUS): BUS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bus name or model
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Manufacturer
     */
    MANUFACTURER(): string | null;
    MANUFACTURER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bus size category
     */
    SIZE(): busSize;
    /**
     * Dry mass in kg
     */
    DRY_MASS(): number;
    /**
     * Maximum wet mass (with propellant) in kg
     */
    WET_MASS(): number;
    /**
     * Maximum payload mass in kg
     */
    PAYLOAD_MASS(): number;
    /**
     * Bus dimensions X in meters
     */
    DIM_X(): number;
    /**
     * Bus dimensions Y in meters
     */
    DIM_Y(): number;
    /**
     * Bus dimensions Z in meters
     */
    DIM_Z(): number;
    /**
     * Stowed dimensions X in meters
     */
    STOWED_X(): number;
    /**
     * Stowed dimensions Y in meters
     */
    STOWED_Y(): number;
    /**
     * Stowed dimensions Z in meters
     */
    STOWED_Z(): number;
    /**
     * Total power generation in Watts
     */
    POWER_GENERATION(): number;
    /**
     * Available payload power in Watts
     */
    PAYLOAD_POWER(): number;
    /**
     * Battery capacity in Watt-hours
     */
    BATTERY_CAPACITY(): number;
    /**
     * Stabilization method
     */
    STABILIZATION(): BusStabilizationType;
    /**
     * Pointing accuracy in degrees
     */
    POINTING_ACCURACY(): number;
    /**
     * Pointing knowledge in degrees
     */
    POINTING_KNOWLEDGE(): number;
    /**
     * Design life in years
     */
    DESIGN_LIFE(): number;
    /**
     * Data storage capacity in Gbits
     */
    DATA_STORAGE(): number;
    /**
     * Downlink data rate in Mbps
     */
    DOWNLINK_RATE(): number;
    /**
     * Number of payload slots/interfaces
     */
    PAYLOAD_SLOTS(): number;
    /**
     * Heritage missions count
     */
    HERITAGE_COUNT(): number;
    /**
     * Additional notes
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $EPM.ORGANIZATION_ID of MANUFACTURER's organization record. MANUFACTURER stays the display
     * name. Absent means unresolved (show MANUFACTURER), never filled by a guess.
     */
    MANUFACTURER_ORGANIZATION_ID(): string | null;
    MANUFACTURER_ORGANIZATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the spacecraft comes down and is recovered. Absent when it does not return, or not stated
     */
    RECOVERY_SYSTEM(obj?: BUSRecoverySystem): BUSRecoverySystem | null;
    /**
     * Area of the radiators once deployed, m^2. NaN means not stated
     */
    DEPLOYABLE_RADIATOR_AREA_M2(): number;
    /**
     * Cross-section the deployed radiators add for collisions with debris, m^2. NaN means not stated
     */
    RADIATOR_DEBRIS_CROSS_SECTION_M2(): number;
    /**
     * Drag coefficient, referred to FRONTAL_AREA_M2. NaN means not stated
     */
    DRAG_COEFFICIENT(): number;
    /**
     * Area facing the direction of flight, m^2. NaN means not stated
     */
    FRONTAL_AREA_M2(): number;
    /**
     * Coating that resists atomic oxygen, as the source names it
     */
    AO_RESISTANT_COATING(): string | null;
    AO_RESISTANT_COATING(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Longest time without sunlight it is rated to live through on the Moon, hours. A lunar night away
     * from the poles is about 354 h. NaN means not stated
     */
    LUNAR_NIGHT_SURVIVAL_HR(): number;
    /**
     * Lowest temperature at which it still works, K. NaN means not stated
     */
    MIN_OPERATING_TEMP_K(): number;
    /**
     * Electrical power it needs to live through the night, W. 0 needs none; NaN means not stated
     */
    NIGHT_KEEP_ALIVE_POWER_W(): number;
    /**
     * How it lives through the night
     */
    THERMAL_SURVIVAL_ARCH(): busThermalSurvivalArch;
    /**
     * The modules, for a spacecraft made of several
     */
    COMPOSITE_MODULES(index: number, obj?: CompositeModule): CompositeModule | null;
    compositeModulesLength(): number;
    /**
     * Which modules were joined and when, each pair in order of VALID_FROM. The events themselves are $OOE
     */
    ATTACHMENT_HISTORY(index: number, obj?: ModuleAttachmentInterval): ModuleAttachmentInterval | null;
    attachmentHistoryLength(): number;
    /**
     * The places where a lander takes rovers and other payloads, one entry each
     */
    SURFACE_INTERFACES(index: number, obj?: BusSurfaceInterface): BusSurfaceInterface | null;
    surfaceInterfacesLength(): number;
    static startBUS(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addManufacturer(builder: flatbuffers.Builder, MANUFACTUREROffset: flatbuffers.Offset): void;
    static addSize(builder: flatbuffers.Builder, SIZE: busSize): void;
    static addDryMass(builder: flatbuffers.Builder, DRY_MASS: number): void;
    static addWetMass(builder: flatbuffers.Builder, WET_MASS: number): void;
    static addPayloadMass(builder: flatbuffers.Builder, PAYLOAD_MASS: number): void;
    static addDimX(builder: flatbuffers.Builder, DIM_X: number): void;
    static addDimY(builder: flatbuffers.Builder, DIM_Y: number): void;
    static addDimZ(builder: flatbuffers.Builder, DIM_Z: number): void;
    static addStowedX(builder: flatbuffers.Builder, STOWED_X: number): void;
    static addStowedY(builder: flatbuffers.Builder, STOWED_Y: number): void;
    static addStowedZ(builder: flatbuffers.Builder, STOWED_Z: number): void;
    static addPowerGeneration(builder: flatbuffers.Builder, POWER_GENERATION: number): void;
    static addPayloadPower(builder: flatbuffers.Builder, PAYLOAD_POWER: number): void;
    static addBatteryCapacity(builder: flatbuffers.Builder, BATTERY_CAPACITY: number): void;
    static addStabilization(builder: flatbuffers.Builder, STABILIZATION: BusStabilizationType): void;
    static addPointingAccuracy(builder: flatbuffers.Builder, POINTING_ACCURACY: number): void;
    static addPointingKnowledge(builder: flatbuffers.Builder, POINTING_KNOWLEDGE: number): void;
    static addDesignLife(builder: flatbuffers.Builder, DESIGN_LIFE: number): void;
    static addDataStorage(builder: flatbuffers.Builder, DATA_STORAGE: number): void;
    static addDownlinkRate(builder: flatbuffers.Builder, DOWNLINK_RATE: number): void;
    static addPayloadSlots(builder: flatbuffers.Builder, PAYLOAD_SLOTS: number): void;
    static addHeritageCount(builder: flatbuffers.Builder, HERITAGE_COUNT: number): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static addManufacturerOrganizationId(builder: flatbuffers.Builder, MANUFACTURER_ORGANIZATION_IDOffset: flatbuffers.Offset): void;
    static addRecoverySystem(builder: flatbuffers.Builder, RECOVERY_SYSTEMOffset: flatbuffers.Offset): void;
    static addDeployableRadiatorAreaM2(builder: flatbuffers.Builder, DEPLOYABLE_RADIATOR_AREA_M2: number): void;
    static addRadiatorDebrisCrossSectionM2(builder: flatbuffers.Builder, RADIATOR_DEBRIS_CROSS_SECTION_M2: number): void;
    static addDragCoefficient(builder: flatbuffers.Builder, DRAG_COEFFICIENT: number): void;
    static addFrontalAreaM2(builder: flatbuffers.Builder, FRONTAL_AREA_M2: number): void;
    static addAoResistantCoating(builder: flatbuffers.Builder, AO_RESISTANT_COATINGOffset: flatbuffers.Offset): void;
    static addLunarNightSurvivalHr(builder: flatbuffers.Builder, LUNAR_NIGHT_SURVIVAL_HR: number): void;
    static addMinOperatingTempK(builder: flatbuffers.Builder, MIN_OPERATING_TEMP_K: number): void;
    static addNightKeepAlivePowerW(builder: flatbuffers.Builder, NIGHT_KEEP_ALIVE_POWER_W: number): void;
    static addThermalSurvivalArch(builder: flatbuffers.Builder, THERMAL_SURVIVAL_ARCH: busThermalSurvivalArch): void;
    static addCompositeModules(builder: flatbuffers.Builder, COMPOSITE_MODULESOffset: flatbuffers.Offset): void;
    static createCompositeModulesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCompositeModulesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAttachmentHistory(builder: flatbuffers.Builder, ATTACHMENT_HISTORYOffset: flatbuffers.Offset): void;
    static createAttachmentHistoryVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAttachmentHistoryVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSurfaceInterfaces(builder: flatbuffers.Builder, SURFACE_INTERFACESOffset: flatbuffers.Offset): void;
    static createSurfaceInterfacesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSurfaceInterfacesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endBUS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishBUSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedBUSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): BUST;
    unpackTo(_o: BUST): void;
}
export declare class BUST implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    MANUFACTURER: string | Uint8Array | null;
    SIZE: busSize;
    DRY_MASS: number;
    WET_MASS: number;
    PAYLOAD_MASS: number;
    DIM_X: number;
    DIM_Y: number;
    DIM_Z: number;
    STOWED_X: number;
    STOWED_Y: number;
    STOWED_Z: number;
    POWER_GENERATION: number;
    PAYLOAD_POWER: number;
    BATTERY_CAPACITY: number;
    STABILIZATION: BusStabilizationType;
    POINTING_ACCURACY: number;
    POINTING_KNOWLEDGE: number;
    DESIGN_LIFE: number;
    DATA_STORAGE: number;
    DOWNLINK_RATE: number;
    PAYLOAD_SLOTS: number;
    HERITAGE_COUNT: number;
    NOTES: string | Uint8Array | null;
    MANUFACTURER_ORGANIZATION_ID: string | Uint8Array | null;
    RECOVERY_SYSTEM: BUSRecoverySystemT | null;
    DEPLOYABLE_RADIATOR_AREA_M2: number;
    RADIATOR_DEBRIS_CROSS_SECTION_M2: number;
    DRAG_COEFFICIENT: number;
    FRONTAL_AREA_M2: number;
    AO_RESISTANT_COATING: string | Uint8Array | null;
    LUNAR_NIGHT_SURVIVAL_HR: number;
    MIN_OPERATING_TEMP_K: number;
    NIGHT_KEEP_ALIVE_POWER_W: number;
    THERMAL_SURVIVAL_ARCH: busThermalSurvivalArch;
    COMPOSITE_MODULES: (CompositeModuleT)[];
    ATTACHMENT_HISTORY: (ModuleAttachmentIntervalT)[];
    SURFACE_INTERFACES: (BusSurfaceInterfaceT)[];
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, MANUFACTURER?: string | Uint8Array | null, SIZE?: busSize, DRY_MASS?: number, WET_MASS?: number, PAYLOAD_MASS?: number, DIM_X?: number, DIM_Y?: number, DIM_Z?: number, STOWED_X?: number, STOWED_Y?: number, STOWED_Z?: number, POWER_GENERATION?: number, PAYLOAD_POWER?: number, BATTERY_CAPACITY?: number, STABILIZATION?: BusStabilizationType, POINTING_ACCURACY?: number, POINTING_KNOWLEDGE?: number, DESIGN_LIFE?: number, DATA_STORAGE?: number, DOWNLINK_RATE?: number, PAYLOAD_SLOTS?: number, HERITAGE_COUNT?: number, NOTES?: string | Uint8Array | null, MANUFACTURER_ORGANIZATION_ID?: string | Uint8Array | null, RECOVERY_SYSTEM?: BUSRecoverySystemT | null, DEPLOYABLE_RADIATOR_AREA_M2?: number, RADIATOR_DEBRIS_CROSS_SECTION_M2?: number, DRAG_COEFFICIENT?: number, FRONTAL_AREA_M2?: number, AO_RESISTANT_COATING?: string | Uint8Array | null, LUNAR_NIGHT_SURVIVAL_HR?: number, MIN_OPERATING_TEMP_K?: number, NIGHT_KEEP_ALIVE_POWER_W?: number, THERMAL_SURVIVAL_ARCH?: busThermalSurvivalArch, COMPOSITE_MODULES?: (CompositeModuleT)[], ATTACHMENT_HISTORY?: (ModuleAttachmentIntervalT)[], SURFACE_INTERFACES?: (BusSurfaceInterfaceT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=BUS.d.ts.map