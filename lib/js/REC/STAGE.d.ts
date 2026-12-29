import * as flatbuffers from 'flatbuffers';
import { ENGINE, ENGINET } from './ENGINE.js';
import { ROCAeroPolarPoint, ROCAeroPolarPointT } from './ROCAeroPolarPoint.js';
import { ROCAttachInterface, ROCAttachInterfaceT } from './ROCAttachInterface.js';
import { ROCFigureSource, ROCFigureSourceT } from './ROCFigureSource.js';
import { StageRecoveryMode } from './StageRecoveryMode.js';
/**
 * Stage Details
 */
export declare class STAGE implements flatbuffers.IUnpackableObject<STAGET> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): STAGE;
    static getRootAsSTAGE(bb: flatbuffers.ByteBuffer, obj?: STAGE): STAGE;
    static getSizePrefixedRootAsSTAGE(bb: flatbuffers.ByteBuffer, obj?: STAGE): STAGE;
    /**
     * Stage Number, from 1 in the order of ignition. Stages of the same
     * STAGE_NUMBER ignite together: a core and its strap-on boosters are two
     * STAGEs with STAGE_NUMBER 1, each with its own ENGINES, masses and
     * BURN_DURATION. A stage without strap-ons has its number to itself.
     */
    STAGE_NUMBER(): number;
    /**
     * Engines Used in This Stage
     */
    ENGINES(index: number, obj?: ENGINE): ENGINE | null;
    enginesLength(): number;
    /**
     * Fuel Type Used in This Stage
     */
    FUEL_TYPE(): string | null;
    FUEL_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Thrust Produced by This Stage (in Newtons)
     */
    THRUST(): number;
    /**
     * Duration of the Burn (in Seconds)
     */
    BURN_DURATION(): number;
    /**
     * Usable propellant at ignition, kg. NaN: not stated.
     */
    PROPELLANT_MASS_KG(): number;
    /**
     * Mass without usable propellant, kg. NaN: not stated.
     */
    DRY_MASS_KG(): number;
    /**
     * Sources of PROPELLANT_MASS_KG, DRY_MASS_KG and HYPERSONIC_L_OVER_D.
     */
    FIGURE_SOURCES(index: number, obj?: ROCFigureSource): ROCFigureSource | null;
    figureSourcesLength(): number;
    /**
     * True when a source states that the stage is built to fly again. False: it
     * is not, or not stated.
     */
    REUSABLE(): boolean;
    /**
     * How it comes back.
     */
    RECOVERY_MODE(): StageRecoveryMode;
    /**
     * Number of flights it is rated for. 0: not stated.
     */
    RATED_REUSE_CYCLES(): number;
    /**
     * $EPM.ORGANIZATION_ID of the organization that makes the stage, for a
     * vehicle whose stages have several makers. Absent: unresolved, never
     * filled by a guess.
     */
    MANUFACTURER_EPM_ID(): string | null;
    MANUFACTURER_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifiers of the stages of other makers that it can be mated to.
     */
    COMPATIBLE_PARTNER_STAGES(index: number): string;
    COMPATIBLE_PARTNER_STAGES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    compatiblePartnerStagesLength(): number;
    /**
     * Lift over drag at hypersonic speed, for a stage that glides back. NaN: not
     * stated.
     */
    HYPERSONIC_L_OVER_D(): number;
    /**
     * Outer diameter of the stage, m. NaN: not stated.
     */
    DIAMETER_M(): number;
    /**
     * Overall length of the stage, m. NaN: not stated.
     */
    LENGTH_M(): number;
    /**
     * Aerodynamic reference cross-sectional area, m^2. NaN: not stated.
     */
    REFERENCE_AREA_M2(): number;
    /**
     * Nominal axial drag coefficient referenced to REFERENCE_AREA_M2. NaN: not stated.
     */
    DRAG_COEFFICIENT(): number;
    /**
     * Delay after prior stage burnout or liftoff before ignition, s. NaN: not stated.
     */
    IGNITION_DELAY_S(): number;
    /**
     * Delay after burnout before stage jettison / separation, s. NaN: not stated.
     */
    SEPARATION_OFFSET_S(): number;
    /**
     * True when this stage separates and drops after burnout.
     */
    DROP_ON_BURNOUT(): boolean;
    /**
     * Tabulated aerodynamic polar points across Mach / angle-of-attack regimes.
     */
    AERO_POLAR(index: number, obj?: ROCAeroPolarPoint): ROCAeroPolarPoint | null;
    aeroPolarLength(): number;
    /**
     * Rated axial structural load limit of this stage, N. NaN: not stated.
     */
    MAX_AXIAL_LOAD_N(): number;
    /**
     * Rated lateral bending moment limit of this stage, N*m. NaN: not stated.
     */
    MAX_BENDING_MOMENT_NM(): number;
    /**
     * Rated maximum dynamic pressure limit, Pa. NaN: not stated.
     */
    MAX_DYNAMIC_PRESSURE_PA(): number;
    /**
     * Rated stagnation heat flux limit, W/m^2. NaN: not stated.
     */
    MAX_HEAT_FLUX_W_M2(): number;
    /**
     * Separation impulse applied when this stage jettisons, N*s. NaN: not stated.
     */
    SEPARATION_IMPULSE_NS(): number;
    /**
     * Published stage unit cost, USD. NaN: not stated.
     */
    UNIT_COST_USD(): number;
    /**
     * Calendar year of UNIT_COST_USD. -1: not stated.
     */
    COST_YEAR(): number;
    /**
     * Mechanical mating interfaces supported by this stage.
     */
    ATTACH_INTERFACES(index: number, obj?: ROCAttachInterface): ROCAttachInterface | null;
    attachInterfacesLength(): number;
    static startSTAGE(builder: flatbuffers.Builder): void;
    static addStageNumber(builder: flatbuffers.Builder, STAGE_NUMBER: number): void;
    static addEngines(builder: flatbuffers.Builder, ENGINESOffset: flatbuffers.Offset): void;
    static createEnginesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEnginesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFuelType(builder: flatbuffers.Builder, FUEL_TYPEOffset: flatbuffers.Offset): void;
    static addThrust(builder: flatbuffers.Builder, THRUST: number): void;
    static addBurnDuration(builder: flatbuffers.Builder, BURN_DURATION: number): void;
    static addPropellantMassKg(builder: flatbuffers.Builder, PROPELLANT_MASS_KG: number): void;
    static addDryMassKg(builder: flatbuffers.Builder, DRY_MASS_KG: number): void;
    static addFigureSources(builder: flatbuffers.Builder, FIGURE_SOURCESOffset: flatbuffers.Offset): void;
    static createFigureSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFigureSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReusable(builder: flatbuffers.Builder, REUSABLE: boolean): void;
    static addRecoveryMode(builder: flatbuffers.Builder, RECOVERY_MODE: StageRecoveryMode): void;
    static addRatedReuseCycles(builder: flatbuffers.Builder, RATED_REUSE_CYCLES: number): void;
    static addManufacturerEpmId(builder: flatbuffers.Builder, MANUFACTURER_EPM_IDOffset: flatbuffers.Offset): void;
    static addCompatiblePartnerStages(builder: flatbuffers.Builder, COMPATIBLE_PARTNER_STAGESOffset: flatbuffers.Offset): void;
    static createCompatiblePartnerStagesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startCompatiblePartnerStagesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHypersonicLOverD(builder: flatbuffers.Builder, HYPERSONIC_L_OVER_D: number): void;
    static addDiameterM(builder: flatbuffers.Builder, DIAMETER_M: number): void;
    static addLengthM(builder: flatbuffers.Builder, LENGTH_M: number): void;
    static addReferenceAreaM2(builder: flatbuffers.Builder, REFERENCE_AREA_M2: number): void;
    static addDragCoefficient(builder: flatbuffers.Builder, DRAG_COEFFICIENT: number): void;
    static addIgnitionDelayS(builder: flatbuffers.Builder, IGNITION_DELAY_S: number): void;
    static addSeparationOffsetS(builder: flatbuffers.Builder, SEPARATION_OFFSET_S: number): void;
    static addDropOnBurnout(builder: flatbuffers.Builder, DROP_ON_BURNOUT: boolean): void;
    static addAeroPolar(builder: flatbuffers.Builder, AERO_POLAROffset: flatbuffers.Offset): void;
    static createAeroPolarVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAeroPolarVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMaxAxialLoadN(builder: flatbuffers.Builder, MAX_AXIAL_LOAD_N: number): void;
    static addMaxBendingMomentNm(builder: flatbuffers.Builder, MAX_BENDING_MOMENT_NM: number): void;
    static addMaxDynamicPressurePa(builder: flatbuffers.Builder, MAX_DYNAMIC_PRESSURE_PA: number): void;
    static addMaxHeatFluxWM2(builder: flatbuffers.Builder, MAX_HEAT_FLUX_W_M2: number): void;
    static addSeparationImpulseNs(builder: flatbuffers.Builder, SEPARATION_IMPULSE_NS: number): void;
    static addUnitCostUsd(builder: flatbuffers.Builder, UNIT_COST_USD: number): void;
    static addCostYear(builder: flatbuffers.Builder, COST_YEAR: number): void;
    static addAttachInterfaces(builder: flatbuffers.Builder, ATTACH_INTERFACESOffset: flatbuffers.Offset): void;
    static createAttachInterfacesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAttachInterfacesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSTAGE(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSTAGE(builder: flatbuffers.Builder, STAGE_NUMBER: number, ENGINESOffset: flatbuffers.Offset, FUEL_TYPEOffset: flatbuffers.Offset, THRUST: number, BURN_DURATION: number, PROPELLANT_MASS_KG: number, DRY_MASS_KG: number, FIGURE_SOURCESOffset: flatbuffers.Offset, REUSABLE: boolean, RECOVERY_MODE: StageRecoveryMode, RATED_REUSE_CYCLES: number, MANUFACTURER_EPM_IDOffset: flatbuffers.Offset, COMPATIBLE_PARTNER_STAGESOffset: flatbuffers.Offset, HYPERSONIC_L_OVER_D: number, DIAMETER_M: number, LENGTH_M: number, REFERENCE_AREA_M2: number, DRAG_COEFFICIENT: number, IGNITION_DELAY_S: number, SEPARATION_OFFSET_S: number, DROP_ON_BURNOUT: boolean, AERO_POLAROffset: flatbuffers.Offset, MAX_AXIAL_LOAD_N: number, MAX_BENDING_MOMENT_NM: number, MAX_DYNAMIC_PRESSURE_PA: number, MAX_HEAT_FLUX_W_M2: number, SEPARATION_IMPULSE_NS: number, UNIT_COST_USD: number, COST_YEAR: number, ATTACH_INTERFACESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): STAGET;
    unpackTo(_o: STAGET): void;
}
export declare class STAGET implements flatbuffers.IGeneratedObject {
    STAGE_NUMBER: number;
    ENGINES: (ENGINET)[];
    FUEL_TYPE: string | Uint8Array | null;
    THRUST: number;
    BURN_DURATION: number;
    PROPELLANT_MASS_KG: number;
    DRY_MASS_KG: number;
    FIGURE_SOURCES: (ROCFigureSourceT)[];
    REUSABLE: boolean;
    RECOVERY_MODE: StageRecoveryMode;
    RATED_REUSE_CYCLES: number;
    MANUFACTURER_EPM_ID: string | Uint8Array | null;
    COMPATIBLE_PARTNER_STAGES: (string)[];
    HYPERSONIC_L_OVER_D: number;
    DIAMETER_M: number;
    LENGTH_M: number;
    REFERENCE_AREA_M2: number;
    DRAG_COEFFICIENT: number;
    IGNITION_DELAY_S: number;
    SEPARATION_OFFSET_S: number;
    DROP_ON_BURNOUT: boolean;
    AERO_POLAR: (ROCAeroPolarPointT)[];
    MAX_AXIAL_LOAD_N: number;
    MAX_BENDING_MOMENT_NM: number;
    MAX_DYNAMIC_PRESSURE_PA: number;
    MAX_HEAT_FLUX_W_M2: number;
    SEPARATION_IMPULSE_NS: number;
    UNIT_COST_USD: number;
    COST_YEAR: number;
    ATTACH_INTERFACES: (ROCAttachInterfaceT)[];
    constructor(STAGE_NUMBER?: number, ENGINES?: (ENGINET)[], FUEL_TYPE?: string | Uint8Array | null, THRUST?: number, BURN_DURATION?: number, PROPELLANT_MASS_KG?: number, DRY_MASS_KG?: number, FIGURE_SOURCES?: (ROCFigureSourceT)[], REUSABLE?: boolean, RECOVERY_MODE?: StageRecoveryMode, RATED_REUSE_CYCLES?: number, MANUFACTURER_EPM_ID?: string | Uint8Array | null, COMPATIBLE_PARTNER_STAGES?: (string)[], HYPERSONIC_L_OVER_D?: number, DIAMETER_M?: number, LENGTH_M?: number, REFERENCE_AREA_M2?: number, DRAG_COEFFICIENT?: number, IGNITION_DELAY_S?: number, SEPARATION_OFFSET_S?: number, DROP_ON_BURNOUT?: boolean, AERO_POLAR?: (ROCAeroPolarPointT)[], MAX_AXIAL_LOAD_N?: number, MAX_BENDING_MOMENT_NM?: number, MAX_DYNAMIC_PRESSURE_PA?: number, MAX_HEAT_FLUX_W_M2?: number, SEPARATION_IMPULSE_NS?: number, UNIT_COST_USD?: number, COST_YEAR?: number, ATTACH_INTERFACES?: (ROCAttachInterfaceT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=STAGE.d.ts.map