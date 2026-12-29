import * as flatbuffers from 'flatbuffers';
import { OPPAssetRef, OPPAssetRefT } from './OPPAssetRef.js';
import { PVDSource, PVDSourceT } from './PVDSource.js';
import { PVDWeapon, PVDWeaponT } from './PVDWeapon.js';
import { PVDWheel, PVDWheelT } from './PVDWheel.js';
import { PVSQuaternion, PVSQuaternionT } from './PVSQuaternion.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvdBodyRule } from './pvdBodyRule.js';
import { pvdReality } from './pvdReality.js';
import { pvdVehicleKind } from './pvdVehicleKind.js';
/**
 * Piloted Vehicle Description
 */
export declare class PVD implements flatbuffers.IUnpackableObject<PVDT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVD;
    static getRootAsPVD(bb: flatbuffers.ByteBuffer, obj?: PVD): PVD;
    static getSizePrefixedRootAsPVD(bb: flatbuffers.ByteBuffer, obj?: PVD): PVD;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique within the module; PVSStartState.VEHICLE_ID names it.
     */
    VEHICLE_ID(): string;
    VEHICLE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * The module that simulates it: PLG.PLUGIN_ID, and its version.
     */
    MODULE_ID(): string | null;
    MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MODULE_VERSION(): string | null;
    MODULE_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * As a menu shows it.
     */
    NAME(): string;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    KIND(): pvdVehicleKind;
    /**
     * One or two plain sentences.
     */
    SUMMARY(): string | null;
    SUMMARY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MANUFACTURER(): string | null;
    MANUFACTURER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    REALITY(): pvdReality;
    /**
     * What is assumed or invented, such as the engine of a fictional ship.
     */
    ASSUMPTIONS(index: number): string;
    ASSUMPTIONS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    assumptionsLength(): number;
    SOURCES(index: number, obj?: PVDSource): PVDSource | null;
    sourcesLength(): number;
    BODY_RULE(): pvdBodyRule;
    /**
     * NAIF IDs, for LISTED.
     */
    BODY_NAIF_IDS(index: number): number | null;
    bodyNaifIdsLength(): number;
    bodyNaifIdsArray(): Int32Array | null;
    /**
     * The 3D model, by its $VAM. Absent when there is none yet.
     */
    MODEL(obj?: OPPAssetRef): OPPAssetRef | null;
    /**
     * The model's origin in body axes, m, and the turn from the model file's axes
     * to body axes. Both absent: the file is already in body axes.
     */
    MODEL_ORIGIN_M(obj?: PVSVector): PVSVector | null;
    MODEL_TO_BODY(obj?: PVSQuaternion): PVSQuaternion | null;
    /**
     * The pilot's eye in body axes, m; for a rover, its driving camera.
     */
    EYE_POINT_M(obj?: PVSVector): PVSVector | null;
    /**
     * Without fuel or cargo, kg.
     */
    EMPTY_MASS_KG(): number;
    /**
     * Heaviest it may start, kg.
     */
    MAXIMUM_MASS_KG(): number;
    /**
     * Full load of fuel and oxidizer, kg.
     */
    FUEL_CAPACITY_KG(): number;
    /**
     * True for an invented vehicle whose fuel never runs out.
     */
    FUEL_UNLIMITED(): boolean;
    /**
     * All engines at full throttle without and with boost, N: in vacuum for a
     * spacecraft, at rest at sea level for an aircraft.
     */
    THRUST_N(): number;
    BOOST_THRUST_N(): number;
    /**
     * Effective exhaust speed of a rocket, m/s.
     */
    EXHAUST_SPEED_M_S(): number;
    /**
     * Along body X, m.
     */
    LENGTH_M(): number;
    /**
     * Along body Y, m: the wingspan of an aircraft.
     */
    WIDTH_M(): number;
    /**
     * Along body Z, m.
     */
    HEIGHT_M(): number;
    ENGINE_COUNT(): number;
    WHEEL_COUNT(): number;
    /**
     * Step length the module recommends, and the longest it accepts, s.
     */
    RECOMMENDED_STEP_S(): number;
    LONGEST_STEP_S(): number;
    /**
     * WGS 84 height of the recommended start in the air, m; at another body, the
     * height above its reference ellipsoid.
     */
    START_HEIGHT_M(): number;
    /**
     * True airspeed there, in level flight, m/s; without air, the speed relative
     * to the ground.
     */
    START_SPEED_M_S(): number;
    /**
     * From rest to 50 m above the ground at full throttle and boost, m. A menu
     * offers a start on the ground only where this fits.
     */
    RUNWAY_LENGTH_M(): number;
    /**
     * One for each wheel, in the order of PVSOutput.WHEELS. Absent or empty when
     * the module does not know their size.
     */
    WHEELS(index: number, obj?: PVDWheel): PVDWheel | null;
    wheelsLength(): number;
    /**
     * Highest speed in level motion, m/s.
     */
    TOP_SPEED_M_S(): number;
    /**
     * Rated power of all engines and motors together, W.
     */
    POWER_W(): number;
    /**
     * Thickness of the armor as the source gives it, mm.
     */
    ARMOR_MM(): number;
    /**
     * People it takes to operate it.
     */
    CREW_COUNT(): number;
    /**
     * What moves it over the ground, e.g. "tracked" or "6x6".
     */
    DRIVE_KIND(): string | null;
    DRIVE_KIND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What it is for, as a menu shows it, e.g. "Main battle tank".
     */
    ROLE(): string | null;
    ROLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * WEAPON_INDEX of PVSShot and PVSWeaponState counts these from 0.
     */
    WEAPONS(index: number, obj?: PVDWeapon): PVDWeapon | null;
    weaponsLength(): number;
    /**
     * A still picture for a menu, by its $VAM. Absent when there is none yet.
     */
    PREVIEW_IMAGE(obj?: OPPAssetRef): OPPAssetRef | null;
    /**
     * Linked $VAS assembly ID for compiled multi-part vehicles.
     */
    ASSEMBLY_ID(): string | null;
    ASSEMBLY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the $VAS assembly record driving this vehicle.
     */
    ASSEMBLY_CID(): string | null;
    ASSEMBLY_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the compiled $ROC rocket configuration record.
     */
    ROC_CID(): string | null;
    ROC_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Number of discrete flight stages in the vehicle; -1 when not staged.
     */
    STAGE_COUNT(): number;
    /**
     * Number of deployable parachute stages/canopies; -1 when none.
     */
    PARACHUTE_COUNT(): number;
    /**
     * Principal dry moments of inertia (Ixx, Iyy, Izz) about body origin, kg*m^2.
     */
    EMPTY_INERTIA_KG_M2(obj?: PVSVector): PVSVector | null;
    static startPVD(builder: flatbuffers.Builder): void;
    static addVehicleId(builder: flatbuffers.Builder, VEHICLE_IDOffset: flatbuffers.Offset): void;
    static addModuleId(builder: flatbuffers.Builder, MODULE_IDOffset: flatbuffers.Offset): void;
    static addModuleVersion(builder: flatbuffers.Builder, MODULE_VERSIONOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: pvdVehicleKind): void;
    static addSummary(builder: flatbuffers.Builder, SUMMARYOffset: flatbuffers.Offset): void;
    static addManufacturer(builder: flatbuffers.Builder, MANUFACTUREROffset: flatbuffers.Offset): void;
    static addReality(builder: flatbuffers.Builder, REALITY: pvdReality): void;
    static addAssumptions(builder: flatbuffers.Builder, ASSUMPTIONSOffset: flatbuffers.Offset): void;
    static createAssumptionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAssumptionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSources(builder: flatbuffers.Builder, SOURCESOffset: flatbuffers.Offset): void;
    static createSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBodyRule(builder: flatbuffers.Builder, BODY_RULE: pvdBodyRule): void;
    static addBodyNaifIds(builder: flatbuffers.Builder, BODY_NAIF_IDSOffset: flatbuffers.Offset): void;
    static createBodyNaifIdsVector(builder: flatbuffers.Builder, data: number[] | Int32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createBodyNaifIdsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startBodyNaifIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addModel(builder: flatbuffers.Builder, MODELOffset: flatbuffers.Offset): void;
    static addModelOriginM(builder: flatbuffers.Builder, MODEL_ORIGIN_MOffset: flatbuffers.Offset): void;
    static addModelToBody(builder: flatbuffers.Builder, MODEL_TO_BODYOffset: flatbuffers.Offset): void;
    static addEyePointM(builder: flatbuffers.Builder, EYE_POINT_MOffset: flatbuffers.Offset): void;
    static addEmptyMassKg(builder: flatbuffers.Builder, EMPTY_MASS_KG: number): void;
    static addMaximumMassKg(builder: flatbuffers.Builder, MAXIMUM_MASS_KG: number): void;
    static addFuelCapacityKg(builder: flatbuffers.Builder, FUEL_CAPACITY_KG: number): void;
    static addFuelUnlimited(builder: flatbuffers.Builder, FUEL_UNLIMITED: boolean): void;
    static addThrustN(builder: flatbuffers.Builder, THRUST_N: number): void;
    static addBoostThrustN(builder: flatbuffers.Builder, BOOST_THRUST_N: number): void;
    static addExhaustSpeedMS(builder: flatbuffers.Builder, EXHAUST_SPEED_M_S: number): void;
    static addLengthM(builder: flatbuffers.Builder, LENGTH_M: number): void;
    static addWidthM(builder: flatbuffers.Builder, WIDTH_M: number): void;
    static addHeightM(builder: flatbuffers.Builder, HEIGHT_M: number): void;
    static addEngineCount(builder: flatbuffers.Builder, ENGINE_COUNT: number): void;
    static addWheelCount(builder: flatbuffers.Builder, WHEEL_COUNT: number): void;
    static addRecommendedStepS(builder: flatbuffers.Builder, RECOMMENDED_STEP_S: number): void;
    static addLongestStepS(builder: flatbuffers.Builder, LONGEST_STEP_S: number): void;
    static addStartHeightM(builder: flatbuffers.Builder, START_HEIGHT_M: number): void;
    static addStartSpeedMS(builder: flatbuffers.Builder, START_SPEED_M_S: number): void;
    static addRunwayLengthM(builder: flatbuffers.Builder, RUNWAY_LENGTH_M: number): void;
    static addWheels(builder: flatbuffers.Builder, WHEELSOffset: flatbuffers.Offset): void;
    static createWheelsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWheelsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTopSpeedMS(builder: flatbuffers.Builder, TOP_SPEED_M_S: number): void;
    static addPowerW(builder: flatbuffers.Builder, POWER_W: number): void;
    static addArmorMm(builder: flatbuffers.Builder, ARMOR_MM: number): void;
    static addCrewCount(builder: flatbuffers.Builder, CREW_COUNT: number): void;
    static addDriveKind(builder: flatbuffers.Builder, DRIVE_KINDOffset: flatbuffers.Offset): void;
    static addRole(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset): void;
    static addWeapons(builder: flatbuffers.Builder, WEAPONSOffset: flatbuffers.Offset): void;
    static createWeaponsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWeaponsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPreviewImage(builder: flatbuffers.Builder, PREVIEW_IMAGEOffset: flatbuffers.Offset): void;
    static addAssemblyId(builder: flatbuffers.Builder, ASSEMBLY_IDOffset: flatbuffers.Offset): void;
    static addAssemblyCid(builder: flatbuffers.Builder, ASSEMBLY_CIDOffset: flatbuffers.Offset): void;
    static addRocCid(builder: flatbuffers.Builder, ROC_CIDOffset: flatbuffers.Offset): void;
    static addStageCount(builder: flatbuffers.Builder, STAGE_COUNT: number): void;
    static addParachuteCount(builder: flatbuffers.Builder, PARACHUTE_COUNT: number): void;
    static addEmptyInertiaKgM2(builder: flatbuffers.Builder, EMPTY_INERTIA_KG_M2Offset: flatbuffers.Offset): void;
    static endPVD(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishPVDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedPVDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): PVDT;
    unpackTo(_o: PVDT): void;
}
export declare class PVDT implements flatbuffers.IGeneratedObject {
    VEHICLE_ID: string | Uint8Array | null;
    MODULE_ID: string | Uint8Array | null;
    MODULE_VERSION: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    KIND: pvdVehicleKind;
    SUMMARY: string | Uint8Array | null;
    MANUFACTURER: string | Uint8Array | null;
    REALITY: pvdReality;
    ASSUMPTIONS: (string)[];
    SOURCES: (PVDSourceT)[];
    BODY_RULE: pvdBodyRule;
    BODY_NAIF_IDS: (number)[];
    MODEL: OPPAssetRefT | null;
    MODEL_ORIGIN_M: PVSVectorT | null;
    MODEL_TO_BODY: PVSQuaternionT | null;
    EYE_POINT_M: PVSVectorT | null;
    EMPTY_MASS_KG: number;
    MAXIMUM_MASS_KG: number;
    FUEL_CAPACITY_KG: number;
    FUEL_UNLIMITED: boolean;
    THRUST_N: number;
    BOOST_THRUST_N: number;
    EXHAUST_SPEED_M_S: number;
    LENGTH_M: number;
    WIDTH_M: number;
    HEIGHT_M: number;
    ENGINE_COUNT: number;
    WHEEL_COUNT: number;
    RECOMMENDED_STEP_S: number;
    LONGEST_STEP_S: number;
    START_HEIGHT_M: number;
    START_SPEED_M_S: number;
    RUNWAY_LENGTH_M: number;
    WHEELS: (PVDWheelT)[];
    TOP_SPEED_M_S: number;
    POWER_W: number;
    ARMOR_MM: number;
    CREW_COUNT: number;
    DRIVE_KIND: string | Uint8Array | null;
    ROLE: string | Uint8Array | null;
    WEAPONS: (PVDWeaponT)[];
    PREVIEW_IMAGE: OPPAssetRefT | null;
    ASSEMBLY_ID: string | Uint8Array | null;
    ASSEMBLY_CID: string | Uint8Array | null;
    ROC_CID: string | Uint8Array | null;
    STAGE_COUNT: number;
    PARACHUTE_COUNT: number;
    EMPTY_INERTIA_KG_M2: PVSVectorT | null;
    constructor(VEHICLE_ID?: string | Uint8Array | null, MODULE_ID?: string | Uint8Array | null, MODULE_VERSION?: string | Uint8Array | null, NAME?: string | Uint8Array | null, KIND?: pvdVehicleKind, SUMMARY?: string | Uint8Array | null, MANUFACTURER?: string | Uint8Array | null, REALITY?: pvdReality, ASSUMPTIONS?: (string)[], SOURCES?: (PVDSourceT)[], BODY_RULE?: pvdBodyRule, BODY_NAIF_IDS?: (number)[], MODEL?: OPPAssetRefT | null, MODEL_ORIGIN_M?: PVSVectorT | null, MODEL_TO_BODY?: PVSQuaternionT | null, EYE_POINT_M?: PVSVectorT | null, EMPTY_MASS_KG?: number, MAXIMUM_MASS_KG?: number, FUEL_CAPACITY_KG?: number, FUEL_UNLIMITED?: boolean, THRUST_N?: number, BOOST_THRUST_N?: number, EXHAUST_SPEED_M_S?: number, LENGTH_M?: number, WIDTH_M?: number, HEIGHT_M?: number, ENGINE_COUNT?: number, WHEEL_COUNT?: number, RECOMMENDED_STEP_S?: number, LONGEST_STEP_S?: number, START_HEIGHT_M?: number, START_SPEED_M_S?: number, RUNWAY_LENGTH_M?: number, WHEELS?: (PVDWheelT)[], TOP_SPEED_M_S?: number, POWER_W?: number, ARMOR_MM?: number, CREW_COUNT?: number, DRIVE_KIND?: string | Uint8Array | null, ROLE?: string | Uint8Array | null, WEAPONS?: (PVDWeaponT)[], PREVIEW_IMAGE?: OPPAssetRefT | null, ASSEMBLY_ID?: string | Uint8Array | null, ASSEMBLY_CID?: string | Uint8Array | null, ROC_CID?: string | Uint8Array | null, STAGE_COUNT?: number, PARACHUTE_COUNT?: number, EMPTY_INERTIA_KG_M2?: PVSVectorT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVD.d.ts.map