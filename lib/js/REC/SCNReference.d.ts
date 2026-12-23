import * as flatbuffers from 'flatbuffers';
import { EOO, EOOT } from './EOO.js';
import { GJNPosition, GJNPositionT } from './GJNPosition.js';
import { MNV, MNVT } from './MNV.js';
import { OMM, OMMT } from './OMM.js';
import { RDO, RDOT } from './RDO.js';
import { SCNDisplayStyle, SCNDisplayStyleT } from './SCNDisplayStyle.js';
import { SCNExclusionZone, SCNExclusionZoneT } from './SCNExclusionZone.js';
import { SCNPointOfInterest, SCNPointOfInterestT } from './SCNPointOfInterest.js';
import { SCNSunAdvantageTarget, SCNSunAdvantageTargetT } from './SCNSunAdvantageTarget.js';
import { SCNViewCone, SCNViewConeT } from './SCNViewCone.js';
import { SEN, SENT } from './SEN.js';
import { SIT, SITT } from './SIT.js';
import { STV, STVT } from './STV.js';
import { scenarioReferenceKind } from './scenarioReferenceKind.js';
/**
 * Scene reference that binds viewer-scene state to existing SDS domain
 * records without duplicating those records.
 */
export declare class SCNReference implements flatbuffers.IUnpackableObject<SCNReferenceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCNReference;
    static getRootAsSCNReference(bb: flatbuffers.ByteBuffer, obj?: SCNReference): SCNReference;
    static getSizePrefixedRootAsSCNReference(bb: flatbuffers.ByteBuffer, obj?: SCNReference): SCNReference;
    /**
     * Stable scenario-local id for this reference.
     */
    REFERENCE_ID(): string | null;
    REFERENCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Human-readable name for the reference.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Category of object or annotation represented by this reference.
     */
    REFERENCE_KIND(): scenarioReferenceKind;
    /**
     * True when this reference represents a removal request.
     */
    REMOVE(): boolean;
    /**
     * NORAD catalog id for satellite references when available.
     */
    NORAD_CAT_ID(): number;
    /**
     * International designator or provider object id when available.
     */
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Country associated with the reference.
     */
    COUNTRY(): string | null;
    COUNTRY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Owner or operator label associated with the reference.
     */
    OWNER(): string | null;
    OWNER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source labels or URIs that produced this reference.
     */
    SOURCES(index: number): string;
    SOURCES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sourcesLength(): number;
    /**
     * Data-mode labels associated with this reference.
     */
    DATA_MODES(index: number): string;
    DATA_MODES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    dataModesLength(): number;
    /**
     * Mean orbital elements associated with this reference.
     */
    MEAN_ELEMENTS(index: number, obj?: OMM): OMM | null;
    meanElementsLength(): number;
    /**
     * State vectors associated with this reference.
     */
    STATE_VECTORS(index: number, obj?: STV): STV | null;
    stateVectorsLength(): number;
    /**
     * Maneuver records associated with this reference.
     */
    MANEUVERS(index: number, obj?: MNV): MNV | null;
    maneuversLength(): number;
    /**
     * Ground-site record associated with this reference.
     */
    SITE(obj?: SIT): SIT | null;
    /**
     * Sensor record associated with this reference.
     */
    SENSOR(obj?: SEN): SEN | null;
    /**
     * Sensor system id for references that identify a sensor by id.
     */
    SENSOR_SYSTEM_ID(): string | null;
    SENSOR_SYSTEM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor id for references that identify a sensor by id.
     */
    SENSOR_ID(): string | null;
    SENSOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * WGS84 site position when no SIT or SEN record is available.
     */
    SITE_POSITION(obj?: GJNPosition): GJNPosition | null;
    /**
     * Scenario variable id for variable satellite references.
     */
    VARIABLE_SATELLITE_ID(): string | null;
    VARIABLE_SATELLITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Scenario variable id for variable site references.
     */
    VARIABLE_SITE_ID(): string | null;
    VARIABLE_SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Points of interest associated with this reference.
     */
    POINTS(index: number, obj?: SCNPointOfInterest): SCNPointOfInterest | null;
    pointsLength(): number;
    /**
     * View-cone overlay associated with this reference.
     */
    VIEW_CONE(obj?: SCNViewCone): SCNViewCone | null;
    /**
     * Sun-advantage target pairing for this reference.
     */
    SUN_ADVANTAGE_TARGET(obj?: SCNSunAdvantageTarget): SCNSunAdvantageTarget | null;
    /**
     * Exclusion-zone geometry associated with this reference.
     */
    EXCLUSION_ZONE(obj?: SCNExclusionZone): SCNExclusionZone | null;
    /**
     * Electro-optical observation record associated with this reference.
     */
    OBSERVATION_EO(obj?: EOO): EOO | null;
    /**
     * Radar observation record associated with this reference.
     */
    OBSERVATION_RADAR(obj?: RDO): RDO | null;
    /**
     * Optional display color token (for example "#ff9f0a") for this reference.
     */
    COLOR(): string | null;
    COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when the 1-sigma covariance ellipsoid is shown on this reference.
     */
    SHOW_COVARIANCE(): boolean;
    /**
     * Typed display-style overrides for this reference (object, group, or folder).
     */
    DISPLAY_STYLE(obj?: SCNDisplayStyle): SCNDisplayStyle | null;
    /**
     * CIDv1 of the exact $PPE or $OEM bytes of this reference's trajectory. A
     * reader dispatches on their file identifier.
     */
    TRAJECTORY_CID(): string | null;
    TRAJECTORY_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact $VAM bytes of the model that draws this reference.
     */
    MODEL_CID(): string | null;
    MODEL_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact $MLS bytes that time this reference's flight.
     */
    MILESTONES_CID(): string | null;
    MILESTONES_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact $MPL bytes of the maneuver plan this reference flies.
     */
    MANEUVER_PLAN_CID(): string | null;
    MANEUVER_PLAN_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact $PCF bytes that configured the propagator this
     * reference's trajectory was flown with.
     */
    PROPAGATOR_CONFIG_CID(): string | null;
    PROPAGATOR_CONFIG_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * REFERENCE_ID of the flight this reference branches from. Set only on a
     * branch: the branch is that flight until BRANCH_EPOCH and leaves it there.
     */
    PARENT_REFERENCE_ID(): string | null;
    PARENT_REFERENCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The instant this branch leaves the flight named by PARENT_REFERENCE_ID,
     * as an ISO-8601 UTC timestamp. Empty unless PARENT_REFERENCE_ID is set.
     */
    BRANCH_EPOCH(): string | null;
    BRANCH_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Inclusive start of the selected trajectory interval, ISO-8601 UTC.
     * Empty leaves this end of the reference unbounded within its coverage.
     */
    TRAJECTORY_START_EPOCH(): string | null;
    TRAJECTORY_START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Inclusive end of the selected trajectory interval, ISO-8601 UTC.
     * When both bounds are set this must be at or after the start.
     */
    TRAJECTORY_STOP_EPOCH(): string | null;
    TRAJECTORY_STOP_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * NAIF integer code of the encounter target. Zero means no encounter
     * target selected. This does not change the trajectory's central body.
     */
    TARGET_NAIF_ID(): number;
    /**
     * CIDv1 of the exact `$CDS` constellation design record governing this
     * reference or constellation group (keeps `$SCN` strictly reference-based).
     */
    CONSTELLATION_DESIGN_CID(): string | null;
    CONSTELLATION_DESIGN_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact `$ACH` multi-body access chain / optical relay result
     * record governing this reference or relay network (keeps `$SCN` replayable
     * without duplicating relay evidence).
     */
    ACCESS_CHAIN_CID(): string | null;
    ACCESS_CHAIN_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact $AEM bytes of the attitude over time of this
     * reference's object. At an instant the record covers, it takes the place of
     * any DISPLAY_STYLE ATTITUDE_* pointing law that would apply to the
     * reference; at any other instant the law applies. A segment covers its
     * USEABLE_START_TIME to USEABLE_STOP_TIME where it states them, else its
     * START_TIME to STOP_TIME. Empty when the reference has no attitude record.
     */
    ATTITUDE_CID(): string | null;
    ATTITUDE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSCNReference(builder: flatbuffers.Builder): void;
    static addReferenceId(builder: flatbuffers.Builder, REFERENCE_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addReferenceKind(builder: flatbuffers.Builder, REFERENCE_KIND: scenarioReferenceKind): void;
    static addRemove(builder: flatbuffers.Builder, REMOVE: boolean): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addCountry(builder: flatbuffers.Builder, COUNTRYOffset: flatbuffers.Offset): void;
    static addOwner(builder: flatbuffers.Builder, OWNEROffset: flatbuffers.Offset): void;
    static addSources(builder: flatbuffers.Builder, SOURCESOffset: flatbuffers.Offset): void;
    static createSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDataModes(builder: flatbuffers.Builder, DATA_MODESOffset: flatbuffers.Offset): void;
    static createDataModesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDataModesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMeanElements(builder: flatbuffers.Builder, MEAN_ELEMENTSOffset: flatbuffers.Offset): void;
    static createMeanElementsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMeanElementsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStateVectors(builder: flatbuffers.Builder, STATE_VECTORSOffset: flatbuffers.Offset): void;
    static createStateVectorsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStateVectorsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addManeuvers(builder: flatbuffers.Builder, MANEUVERSOffset: flatbuffers.Offset): void;
    static createManeuversVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startManeuversVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSite(builder: flatbuffers.Builder, SITEOffset: flatbuffers.Offset): void;
    static addSensor(builder: flatbuffers.Builder, SENSOROffset: flatbuffers.Offset): void;
    static addSensorSystemId(builder: flatbuffers.Builder, SENSOR_SYSTEM_IDOffset: flatbuffers.Offset): void;
    static addSensorId(builder: flatbuffers.Builder, SENSOR_IDOffset: flatbuffers.Offset): void;
    static addSitePosition(builder: flatbuffers.Builder, SITE_POSITIONOffset: flatbuffers.Offset): void;
    static addVariableSatelliteId(builder: flatbuffers.Builder, VARIABLE_SATELLITE_IDOffset: flatbuffers.Offset): void;
    static addVariableSiteId(builder: flatbuffers.Builder, VARIABLE_SITE_IDOffset: flatbuffers.Offset): void;
    static addPoints(builder: flatbuffers.Builder, POINTSOffset: flatbuffers.Offset): void;
    static createPointsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPointsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addViewCone(builder: flatbuffers.Builder, VIEW_CONEOffset: flatbuffers.Offset): void;
    static addSunAdvantageTarget(builder: flatbuffers.Builder, SUN_ADVANTAGE_TARGETOffset: flatbuffers.Offset): void;
    static addExclusionZone(builder: flatbuffers.Builder, EXCLUSION_ZONEOffset: flatbuffers.Offset): void;
    static addObservationEo(builder: flatbuffers.Builder, OBSERVATION_EOOffset: flatbuffers.Offset): void;
    static addObservationRadar(builder: flatbuffers.Builder, OBSERVATION_RADAROffset: flatbuffers.Offset): void;
    static addColor(builder: flatbuffers.Builder, COLOROffset: flatbuffers.Offset): void;
    static addShowCovariance(builder: flatbuffers.Builder, SHOW_COVARIANCE: boolean): void;
    static addDisplayStyle(builder: flatbuffers.Builder, DISPLAY_STYLEOffset: flatbuffers.Offset): void;
    static addTrajectoryCid(builder: flatbuffers.Builder, TRAJECTORY_CIDOffset: flatbuffers.Offset): void;
    static addModelCid(builder: flatbuffers.Builder, MODEL_CIDOffset: flatbuffers.Offset): void;
    static addMilestonesCid(builder: flatbuffers.Builder, MILESTONES_CIDOffset: flatbuffers.Offset): void;
    static addManeuverPlanCid(builder: flatbuffers.Builder, MANEUVER_PLAN_CIDOffset: flatbuffers.Offset): void;
    static addPropagatorConfigCid(builder: flatbuffers.Builder, PROPAGATOR_CONFIG_CIDOffset: flatbuffers.Offset): void;
    static addParentReferenceId(builder: flatbuffers.Builder, PARENT_REFERENCE_IDOffset: flatbuffers.Offset): void;
    static addBranchEpoch(builder: flatbuffers.Builder, BRANCH_EPOCHOffset: flatbuffers.Offset): void;
    static addTrajectoryStartEpoch(builder: flatbuffers.Builder, TRAJECTORY_START_EPOCHOffset: flatbuffers.Offset): void;
    static addTrajectoryStopEpoch(builder: flatbuffers.Builder, TRAJECTORY_STOP_EPOCHOffset: flatbuffers.Offset): void;
    static addTargetNaifId(builder: flatbuffers.Builder, TARGET_NAIF_ID: number): void;
    static addConstellationDesignCid(builder: flatbuffers.Builder, CONSTELLATION_DESIGN_CIDOffset: flatbuffers.Offset): void;
    static addAccessChainCid(builder: flatbuffers.Builder, ACCESS_CHAIN_CIDOffset: flatbuffers.Offset): void;
    static addAttitudeCid(builder: flatbuffers.Builder, ATTITUDE_CIDOffset: flatbuffers.Offset): void;
    static endSCNReference(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): SCNReferenceT;
    unpackTo(_o: SCNReferenceT): void;
}
export declare class SCNReferenceT implements flatbuffers.IGeneratedObject {
    REFERENCE_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    REFERENCE_KIND: scenarioReferenceKind;
    REMOVE: boolean;
    NORAD_CAT_ID: number;
    OBJECT_ID: string | Uint8Array | null;
    COUNTRY: string | Uint8Array | null;
    OWNER: string | Uint8Array | null;
    SOURCES: (string)[];
    DATA_MODES: (string)[];
    MEAN_ELEMENTS: (OMMT)[];
    STATE_VECTORS: (STVT)[];
    MANEUVERS: (MNVT)[];
    SITE: SITT | null;
    SENSOR: SENT | null;
    SENSOR_SYSTEM_ID: string | Uint8Array | null;
    SENSOR_ID: string | Uint8Array | null;
    SITE_POSITION: GJNPositionT | null;
    VARIABLE_SATELLITE_ID: string | Uint8Array | null;
    VARIABLE_SITE_ID: string | Uint8Array | null;
    POINTS: (SCNPointOfInterestT)[];
    VIEW_CONE: SCNViewConeT | null;
    SUN_ADVANTAGE_TARGET: SCNSunAdvantageTargetT | null;
    EXCLUSION_ZONE: SCNExclusionZoneT | null;
    OBSERVATION_EO: EOOT | null;
    OBSERVATION_RADAR: RDOT | null;
    COLOR: string | Uint8Array | null;
    SHOW_COVARIANCE: boolean;
    DISPLAY_STYLE: SCNDisplayStyleT | null;
    TRAJECTORY_CID: string | Uint8Array | null;
    MODEL_CID: string | Uint8Array | null;
    MILESTONES_CID: string | Uint8Array | null;
    MANEUVER_PLAN_CID: string | Uint8Array | null;
    PROPAGATOR_CONFIG_CID: string | Uint8Array | null;
    PARENT_REFERENCE_ID: string | Uint8Array | null;
    BRANCH_EPOCH: string | Uint8Array | null;
    TRAJECTORY_START_EPOCH: string | Uint8Array | null;
    TRAJECTORY_STOP_EPOCH: string | Uint8Array | null;
    TARGET_NAIF_ID: number;
    CONSTELLATION_DESIGN_CID: string | Uint8Array | null;
    ACCESS_CHAIN_CID: string | Uint8Array | null;
    ATTITUDE_CID: string | Uint8Array | null;
    constructor(REFERENCE_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, REFERENCE_KIND?: scenarioReferenceKind, REMOVE?: boolean, NORAD_CAT_ID?: number, OBJECT_ID?: string | Uint8Array | null, COUNTRY?: string | Uint8Array | null, OWNER?: string | Uint8Array | null, SOURCES?: (string)[], DATA_MODES?: (string)[], MEAN_ELEMENTS?: (OMMT)[], STATE_VECTORS?: (STVT)[], MANEUVERS?: (MNVT)[], SITE?: SITT | null, SENSOR?: SENT | null, SENSOR_SYSTEM_ID?: string | Uint8Array | null, SENSOR_ID?: string | Uint8Array | null, SITE_POSITION?: GJNPositionT | null, VARIABLE_SATELLITE_ID?: string | Uint8Array | null, VARIABLE_SITE_ID?: string | Uint8Array | null, POINTS?: (SCNPointOfInterestT)[], VIEW_CONE?: SCNViewConeT | null, SUN_ADVANTAGE_TARGET?: SCNSunAdvantageTargetT | null, EXCLUSION_ZONE?: SCNExclusionZoneT | null, OBSERVATION_EO?: EOOT | null, OBSERVATION_RADAR?: RDOT | null, COLOR?: string | Uint8Array | null, SHOW_COVARIANCE?: boolean, DISPLAY_STYLE?: SCNDisplayStyleT | null, TRAJECTORY_CID?: string | Uint8Array | null, MODEL_CID?: string | Uint8Array | null, MILESTONES_CID?: string | Uint8Array | null, MANEUVER_PLAN_CID?: string | Uint8Array | null, PROPAGATOR_CONFIG_CID?: string | Uint8Array | null, PARENT_REFERENCE_ID?: string | Uint8Array | null, BRANCH_EPOCH?: string | Uint8Array | null, TRAJECTORY_START_EPOCH?: string | Uint8Array | null, TRAJECTORY_STOP_EPOCH?: string | Uint8Array | null, TARGET_NAIF_ID?: number, CONSTELLATION_DESIGN_CID?: string | Uint8Array | null, ACCESS_CHAIN_CID?: string | Uint8Array | null, ATTITUDE_CID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNReference.d.ts.map