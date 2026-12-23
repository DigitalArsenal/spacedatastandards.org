import * as flatbuffers from 'flatbuffers';
import { scnEntityAxesFrame } from './scnEntityAxesFrame.js';
import { scnToggle } from './scnToggle.js';
/**
 * Typed display customization for a scenario reference (object, group, or
 * top-level folder). Unset strings are null, unset numeric fields are NaN,
 * and unset switches are UNSET.
 */
export declare class SCNDisplayStyle implements flatbuffers.IUnpackableObject<SCNDisplayStyleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCNDisplayStyle;
    static getRootAsSCNDisplayStyle(bb: flatbuffers.ByteBuffer, obj?: SCNDisplayStyle): SCNDisplayStyle;
    static getSizePrefixedRootAsSCNDisplayStyle(bb: flatbuffers.ByteBuffer, obj?: SCNDisplayStyle): SCNDisplayStyle;
    DOT_COLOR(): string | null;
    DOT_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DOT_SIZE(): number;
    OUTLINE_COLOR(): string | null;
    OUTLINE_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OUTLINE_WIDTH(): number;
    SHOW_PATH(): scnToggle;
    PATH_RELATIVE_TO(): string | null;
    PATH_RELATIVE_TO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PATH_COLOR(): string | null;
    PATH_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PATH_WIDTH(): number;
    /**
     * Orbit path window ahead of the current time, in minutes. PATH_AHEAD_REV
     * replaces it when set. NaN when unset.
     */
    PATH_AHEAD_MIN(): number;
    /**
     * Orbit path window behind the current time, in minutes. PATH_BEHIND_REV
     * replaces it when set. NaN when unset.
     */
    PATH_BEHIND_MIN(): number;
    SHOW_LABEL(): scnToggle;
    LABEL_COLOR(): string | null;
    LABEL_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LABEL_SIZE(): number;
    LABEL_OPACITY(): number;
    SHOW_RIC_AXES(): scnToggle;
    RIC_AXES_LENGTH_KM(): number;
    SHOW_MODEL(): scnToggle;
    SHOW_COVARIANCE(): scnToggle;
    SHOW_SELECTOR(): scnToggle;
    SHOW_SELECTOR_LABEL(): scnToggle;
    SELECTOR_COLOR(): string | null;
    SELECTOR_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SELECTOR_WIDTH(): number;
    SELECTOR_SEGMENTS(): number;
    SELECTOR_FILL(): number;
    SELECTOR_BINDING(): string | null;
    SELECTOR_BINDING(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SELECTOR_MIN(): number;
    SELECTOR_MAX(): number;
    ORIENT_RADIAL_DEG(): number;
    ORIENT_CROSS_TRACK_DEG(): number;
    ORIENT_IN_TRACK_DEG(): number;
    LABEL_COUNT(): number;
    RIC_AXES_COUNT(): number;
    MODEL_COUNT(): number;
    COVARIANCE_COUNT(): number;
    /**
     * Maximum number of group members whose orbit paths are drawn (NaN when unset).
     */
    PATH_LIMIT(): number;
    /**
     * 3D model uniform scale multiplier (NaN when unset).
     */
    MODEL_SCALE(): number;
    /**
     * Attitude control law identifier for spacecraft orientation.
     */
    ATTITUDE_LAW(): string | null;
    ATTITUDE_LAW(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Body axis aligned by the attitude law.
     */
    ATTITUDE_AXIS(): string | null;
    ATTITUDE_AXIS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Target entity or direction reference for the attitude law.
     */
    ATTITUDE_TARGET(): string | null;
    ATTITUDE_TARGET(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Maximum attitude slew rate in degrees per second (NaN when unset).
     */
    ATTITUDE_SLEW_RATE(): number;
    /**
     * Sensor volume base color token (#rrggbb).
     */
    SENSOR_COLOR(): string | null;
    SENSOR_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor volume opacity from 0 to 1 (NaN when unset).
     */
    SENSOR_OPACITY(): number;
    /**
     * Sensor viewshed visible-region color token (#rrggbb).
     */
    SENSOR_VISIBLE_COLOR(): string | null;
    SENSOR_VISIBLE_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor viewshed occluded-region color token (#rrggbb).
     */
    SENSOR_OCCLUDED_COLOR(): string | null;
    SENSOR_OCCLUDED_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor surface intersection line color token (#rrggbb).
     */
    SENSOR_INTERSECTION_COLOR(): string | null;
    SENSOR_INTERSECTION_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor display mode identifier (VOLUME, RADIATION, or BOTH).
     */
    SENSOR_DISPLAY(): string | null;
    SENSOR_DISPLAY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor volume surface style identifier (GRID, SOLID, or STRIPES).
     */
    SENSOR_SURFACE(): string | null;
    SENSOR_SURFACE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Alternate stripe color token (#rrggbb) for STRIPES surface mode.
     */
    SENSOR_STRIPE_COLOR(): string | null;
    SENSOR_STRIPE_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Toggle for drawing the sensor ground intersection curve.
     */
    SENSOR_INTERSECTION(): scnToggle;
    /**
     * Toggle for drawing the 3D sensor volume geometry.
     */
    SENSOR_VOLUME(): scnToggle;
    /**
     * Toggle for drawing the far end cap of the sensor volume.
     */
    SENSOR_END_CAP(): scnToggle;
    /**
     * Toggle for projecting the sensor terrain viewshed overlay.
     */
    SENSOR_VIEWSHED(): scnToggle;
    /**
     * Sensor ground overlay mode identifier (VIEWSHED or RF_PATH_LOSS).
     */
    SENSOR_OVERLAY(): string | null;
    SENSOR_OVERLAY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Toggle for terminating sensor rays at terrain occlusion.
     */
    SENSOR_STOP_AT_OCCLUSION(): scnToggle;
    /**
     * Toggle for clamping sensor intersection and viewshed onto terrain.
     */
    SENSOR_ON_TERRAIN(): scnToggle;
    /**
     * Viewshed shadow-map texture resolution in pixels (NaN when unset).
     */
    SENSOR_RESOLUTION(): number;
    /**
     * RF antenna lobe cutoff threshold in dB below peak (NaN when unset).
     */
    SENSOR_LOBE_CUTOFF_DB(): number;
    /**
     * Pixel size of catalog dots detected inside this sensor cone (NaN when unset).
     */
    SENSOR_DETECTED_DOT_SIZE(): number;
    /**
     * Color token (#rrggbb) of catalog dots detected inside this sensor cone.
     */
    SENSOR_DETECTED_DOT_COLOR(): string | null;
    SENSOR_DETECTED_DOT_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Orbit path window ahead of the current time, in revolutions of the
     * object's own orbital period. A group or folder applies it to each member
     * with that member's own period. When set, it replaces PATH_AHEAD_MIN.
     * NaN or 0 when unset.
     */
    PATH_AHEAD_REV(): number;
    /**
     * Orbit path window behind the current time, in revolutions of the
     * object's own orbital period. A group or folder applies it to each member
     * with that member's own period. When set, it replaces PATH_BEHIND_MIN.
     * NaN or 0 when unset.
     */
    PATH_BEHIND_REV(): number;
    /**
     * Reference frame for the entity's displayed axes (#2941). UNSPECIFIED
     * inherits the object's or group's default frame. Independent of
     * SCNBodyDisplay.AXES_FRAME (the centered globe's axes).
     */
    RIC_AXES_FRAME(): scnEntityAxesFrame;
    /**
     * Opacity of the entity's dot in percent, 0 to 100. NaN when unset, which
     * draws at 100.
     */
    DOT_OPACITY(): number;
    /**
     * Opacity in percent, 0 to 100, of catalog dots detected inside this sensor
     * cone. NaN when unset, which draws at 100.
     */
    SENSOR_DETECTED_DOT_OPACITY(): number;
    static startSCNDisplayStyle(builder: flatbuffers.Builder): void;
    static addDotColor(builder: flatbuffers.Builder, DOT_COLOROffset: flatbuffers.Offset): void;
    static addDotSize(builder: flatbuffers.Builder, DOT_SIZE: number): void;
    static addOutlineColor(builder: flatbuffers.Builder, OUTLINE_COLOROffset: flatbuffers.Offset): void;
    static addOutlineWidth(builder: flatbuffers.Builder, OUTLINE_WIDTH: number): void;
    static addShowPath(builder: flatbuffers.Builder, SHOW_PATH: scnToggle): void;
    static addPathRelativeTo(builder: flatbuffers.Builder, PATH_RELATIVE_TOOffset: flatbuffers.Offset): void;
    static addPathColor(builder: flatbuffers.Builder, PATH_COLOROffset: flatbuffers.Offset): void;
    static addPathWidth(builder: flatbuffers.Builder, PATH_WIDTH: number): void;
    static addPathAheadMin(builder: flatbuffers.Builder, PATH_AHEAD_MIN: number): void;
    static addPathBehindMin(builder: flatbuffers.Builder, PATH_BEHIND_MIN: number): void;
    static addShowLabel(builder: flatbuffers.Builder, SHOW_LABEL: scnToggle): void;
    static addLabelColor(builder: flatbuffers.Builder, LABEL_COLOROffset: flatbuffers.Offset): void;
    static addLabelSize(builder: flatbuffers.Builder, LABEL_SIZE: number): void;
    static addLabelOpacity(builder: flatbuffers.Builder, LABEL_OPACITY: number): void;
    static addShowRicAxes(builder: flatbuffers.Builder, SHOW_RIC_AXES: scnToggle): void;
    static addRicAxesLengthKm(builder: flatbuffers.Builder, RIC_AXES_LENGTH_KM: number): void;
    static addShowModel(builder: flatbuffers.Builder, SHOW_MODEL: scnToggle): void;
    static addShowCovariance(builder: flatbuffers.Builder, SHOW_COVARIANCE: scnToggle): void;
    static addShowSelector(builder: flatbuffers.Builder, SHOW_SELECTOR: scnToggle): void;
    static addShowSelectorLabel(builder: flatbuffers.Builder, SHOW_SELECTOR_LABEL: scnToggle): void;
    static addSelectorColor(builder: flatbuffers.Builder, SELECTOR_COLOROffset: flatbuffers.Offset): void;
    static addSelectorWidth(builder: flatbuffers.Builder, SELECTOR_WIDTH: number): void;
    static addSelectorSegments(builder: flatbuffers.Builder, SELECTOR_SEGMENTS: number): void;
    static addSelectorFill(builder: flatbuffers.Builder, SELECTOR_FILL: number): void;
    static addSelectorBinding(builder: flatbuffers.Builder, SELECTOR_BINDINGOffset: flatbuffers.Offset): void;
    static addSelectorMin(builder: flatbuffers.Builder, SELECTOR_MIN: number): void;
    static addSelectorMax(builder: flatbuffers.Builder, SELECTOR_MAX: number): void;
    static addOrientRadialDeg(builder: flatbuffers.Builder, ORIENT_RADIAL_DEG: number): void;
    static addOrientCrossTrackDeg(builder: flatbuffers.Builder, ORIENT_CROSS_TRACK_DEG: number): void;
    static addOrientInTrackDeg(builder: flatbuffers.Builder, ORIENT_IN_TRACK_DEG: number): void;
    static addLabelCount(builder: flatbuffers.Builder, LABEL_COUNT: number): void;
    static addRicAxesCount(builder: flatbuffers.Builder, RIC_AXES_COUNT: number): void;
    static addModelCount(builder: flatbuffers.Builder, MODEL_COUNT: number): void;
    static addCovarianceCount(builder: flatbuffers.Builder, COVARIANCE_COUNT: number): void;
    static addPathLimit(builder: flatbuffers.Builder, PATH_LIMIT: number): void;
    static addModelScale(builder: flatbuffers.Builder, MODEL_SCALE: number): void;
    static addAttitudeLaw(builder: flatbuffers.Builder, ATTITUDE_LAWOffset: flatbuffers.Offset): void;
    static addAttitudeAxis(builder: flatbuffers.Builder, ATTITUDE_AXISOffset: flatbuffers.Offset): void;
    static addAttitudeTarget(builder: flatbuffers.Builder, ATTITUDE_TARGETOffset: flatbuffers.Offset): void;
    static addAttitudeSlewRate(builder: flatbuffers.Builder, ATTITUDE_SLEW_RATE: number): void;
    static addSensorColor(builder: flatbuffers.Builder, SENSOR_COLOROffset: flatbuffers.Offset): void;
    static addSensorOpacity(builder: flatbuffers.Builder, SENSOR_OPACITY: number): void;
    static addSensorVisibleColor(builder: flatbuffers.Builder, SENSOR_VISIBLE_COLOROffset: flatbuffers.Offset): void;
    static addSensorOccludedColor(builder: flatbuffers.Builder, SENSOR_OCCLUDED_COLOROffset: flatbuffers.Offset): void;
    static addSensorIntersectionColor(builder: flatbuffers.Builder, SENSOR_INTERSECTION_COLOROffset: flatbuffers.Offset): void;
    static addSensorDisplay(builder: flatbuffers.Builder, SENSOR_DISPLAYOffset: flatbuffers.Offset): void;
    static addSensorSurface(builder: flatbuffers.Builder, SENSOR_SURFACEOffset: flatbuffers.Offset): void;
    static addSensorStripeColor(builder: flatbuffers.Builder, SENSOR_STRIPE_COLOROffset: flatbuffers.Offset): void;
    static addSensorIntersection(builder: flatbuffers.Builder, SENSOR_INTERSECTION: scnToggle): void;
    static addSensorVolume(builder: flatbuffers.Builder, SENSOR_VOLUME: scnToggle): void;
    static addSensorEndCap(builder: flatbuffers.Builder, SENSOR_END_CAP: scnToggle): void;
    static addSensorViewshed(builder: flatbuffers.Builder, SENSOR_VIEWSHED: scnToggle): void;
    static addSensorOverlay(builder: flatbuffers.Builder, SENSOR_OVERLAYOffset: flatbuffers.Offset): void;
    static addSensorStopAtOcclusion(builder: flatbuffers.Builder, SENSOR_STOP_AT_OCCLUSION: scnToggle): void;
    static addSensorOnTerrain(builder: flatbuffers.Builder, SENSOR_ON_TERRAIN: scnToggle): void;
    static addSensorResolution(builder: flatbuffers.Builder, SENSOR_RESOLUTION: number): void;
    static addSensorLobeCutoffDb(builder: flatbuffers.Builder, SENSOR_LOBE_CUTOFF_DB: number): void;
    static addSensorDetectedDotSize(builder: flatbuffers.Builder, SENSOR_DETECTED_DOT_SIZE: number): void;
    static addSensorDetectedDotColor(builder: flatbuffers.Builder, SENSOR_DETECTED_DOT_COLOROffset: flatbuffers.Offset): void;
    static addPathAheadRev(builder: flatbuffers.Builder, PATH_AHEAD_REV: number): void;
    static addPathBehindRev(builder: flatbuffers.Builder, PATH_BEHIND_REV: number): void;
    static addRicAxesFrame(builder: flatbuffers.Builder, RIC_AXES_FRAME: scnEntityAxesFrame): void;
    static addDotOpacity(builder: flatbuffers.Builder, DOT_OPACITY: number): void;
    static addSensorDetectedDotOpacity(builder: flatbuffers.Builder, SENSOR_DETECTED_DOT_OPACITY: number): void;
    static endSCNDisplayStyle(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSCNDisplayStyle(builder: flatbuffers.Builder, DOT_COLOROffset: flatbuffers.Offset, DOT_SIZE: number, OUTLINE_COLOROffset: flatbuffers.Offset, OUTLINE_WIDTH: number, SHOW_PATH: scnToggle, PATH_RELATIVE_TOOffset: flatbuffers.Offset, PATH_COLOROffset: flatbuffers.Offset, PATH_WIDTH: number, PATH_AHEAD_MIN: number, PATH_BEHIND_MIN: number, SHOW_LABEL: scnToggle, LABEL_COLOROffset: flatbuffers.Offset, LABEL_SIZE: number, LABEL_OPACITY: number, SHOW_RIC_AXES: scnToggle, RIC_AXES_LENGTH_KM: number, SHOW_MODEL: scnToggle, SHOW_COVARIANCE: scnToggle, SHOW_SELECTOR: scnToggle, SHOW_SELECTOR_LABEL: scnToggle, SELECTOR_COLOROffset: flatbuffers.Offset, SELECTOR_WIDTH: number, SELECTOR_SEGMENTS: number, SELECTOR_FILL: number, SELECTOR_BINDINGOffset: flatbuffers.Offset, SELECTOR_MIN: number, SELECTOR_MAX: number, ORIENT_RADIAL_DEG: number, ORIENT_CROSS_TRACK_DEG: number, ORIENT_IN_TRACK_DEG: number, LABEL_COUNT: number, RIC_AXES_COUNT: number, MODEL_COUNT: number, COVARIANCE_COUNT: number, PATH_LIMIT: number, MODEL_SCALE: number, ATTITUDE_LAWOffset: flatbuffers.Offset, ATTITUDE_AXISOffset: flatbuffers.Offset, ATTITUDE_TARGETOffset: flatbuffers.Offset, ATTITUDE_SLEW_RATE: number, SENSOR_COLOROffset: flatbuffers.Offset, SENSOR_OPACITY: number, SENSOR_VISIBLE_COLOROffset: flatbuffers.Offset, SENSOR_OCCLUDED_COLOROffset: flatbuffers.Offset, SENSOR_INTERSECTION_COLOROffset: flatbuffers.Offset, SENSOR_DISPLAYOffset: flatbuffers.Offset, SENSOR_SURFACEOffset: flatbuffers.Offset, SENSOR_STRIPE_COLOROffset: flatbuffers.Offset, SENSOR_INTERSECTION: scnToggle, SENSOR_VOLUME: scnToggle, SENSOR_END_CAP: scnToggle, SENSOR_VIEWSHED: scnToggle, SENSOR_OVERLAYOffset: flatbuffers.Offset, SENSOR_STOP_AT_OCCLUSION: scnToggle, SENSOR_ON_TERRAIN: scnToggle, SENSOR_RESOLUTION: number, SENSOR_LOBE_CUTOFF_DB: number, SENSOR_DETECTED_DOT_SIZE: number, SENSOR_DETECTED_DOT_COLOROffset: flatbuffers.Offset, PATH_AHEAD_REV: number, PATH_BEHIND_REV: number, RIC_AXES_FRAME: scnEntityAxesFrame, DOT_OPACITY: number, SENSOR_DETECTED_DOT_OPACITY: number): flatbuffers.Offset;
    unpack(): SCNDisplayStyleT;
    unpackTo(_o: SCNDisplayStyleT): void;
}
export declare class SCNDisplayStyleT implements flatbuffers.IGeneratedObject {
    DOT_COLOR: string | Uint8Array | null;
    DOT_SIZE: number;
    OUTLINE_COLOR: string | Uint8Array | null;
    OUTLINE_WIDTH: number;
    SHOW_PATH: scnToggle;
    PATH_RELATIVE_TO: string | Uint8Array | null;
    PATH_COLOR: string | Uint8Array | null;
    PATH_WIDTH: number;
    PATH_AHEAD_MIN: number;
    PATH_BEHIND_MIN: number;
    SHOW_LABEL: scnToggle;
    LABEL_COLOR: string | Uint8Array | null;
    LABEL_SIZE: number;
    LABEL_OPACITY: number;
    SHOW_RIC_AXES: scnToggle;
    RIC_AXES_LENGTH_KM: number;
    SHOW_MODEL: scnToggle;
    SHOW_COVARIANCE: scnToggle;
    SHOW_SELECTOR: scnToggle;
    SHOW_SELECTOR_LABEL: scnToggle;
    SELECTOR_COLOR: string | Uint8Array | null;
    SELECTOR_WIDTH: number;
    SELECTOR_SEGMENTS: number;
    SELECTOR_FILL: number;
    SELECTOR_BINDING: string | Uint8Array | null;
    SELECTOR_MIN: number;
    SELECTOR_MAX: number;
    ORIENT_RADIAL_DEG: number;
    ORIENT_CROSS_TRACK_DEG: number;
    ORIENT_IN_TRACK_DEG: number;
    LABEL_COUNT: number;
    RIC_AXES_COUNT: number;
    MODEL_COUNT: number;
    COVARIANCE_COUNT: number;
    PATH_LIMIT: number;
    MODEL_SCALE: number;
    ATTITUDE_LAW: string | Uint8Array | null;
    ATTITUDE_AXIS: string | Uint8Array | null;
    ATTITUDE_TARGET: string | Uint8Array | null;
    ATTITUDE_SLEW_RATE: number;
    SENSOR_COLOR: string | Uint8Array | null;
    SENSOR_OPACITY: number;
    SENSOR_VISIBLE_COLOR: string | Uint8Array | null;
    SENSOR_OCCLUDED_COLOR: string | Uint8Array | null;
    SENSOR_INTERSECTION_COLOR: string | Uint8Array | null;
    SENSOR_DISPLAY: string | Uint8Array | null;
    SENSOR_SURFACE: string | Uint8Array | null;
    SENSOR_STRIPE_COLOR: string | Uint8Array | null;
    SENSOR_INTERSECTION: scnToggle;
    SENSOR_VOLUME: scnToggle;
    SENSOR_END_CAP: scnToggle;
    SENSOR_VIEWSHED: scnToggle;
    SENSOR_OVERLAY: string | Uint8Array | null;
    SENSOR_STOP_AT_OCCLUSION: scnToggle;
    SENSOR_ON_TERRAIN: scnToggle;
    SENSOR_RESOLUTION: number;
    SENSOR_LOBE_CUTOFF_DB: number;
    SENSOR_DETECTED_DOT_SIZE: number;
    SENSOR_DETECTED_DOT_COLOR: string | Uint8Array | null;
    PATH_AHEAD_REV: number;
    PATH_BEHIND_REV: number;
    RIC_AXES_FRAME: scnEntityAxesFrame;
    DOT_OPACITY: number;
    SENSOR_DETECTED_DOT_OPACITY: number;
    constructor(DOT_COLOR?: string | Uint8Array | null, DOT_SIZE?: number, OUTLINE_COLOR?: string | Uint8Array | null, OUTLINE_WIDTH?: number, SHOW_PATH?: scnToggle, PATH_RELATIVE_TO?: string | Uint8Array | null, PATH_COLOR?: string | Uint8Array | null, PATH_WIDTH?: number, PATH_AHEAD_MIN?: number, PATH_BEHIND_MIN?: number, SHOW_LABEL?: scnToggle, LABEL_COLOR?: string | Uint8Array | null, LABEL_SIZE?: number, LABEL_OPACITY?: number, SHOW_RIC_AXES?: scnToggle, RIC_AXES_LENGTH_KM?: number, SHOW_MODEL?: scnToggle, SHOW_COVARIANCE?: scnToggle, SHOW_SELECTOR?: scnToggle, SHOW_SELECTOR_LABEL?: scnToggle, SELECTOR_COLOR?: string | Uint8Array | null, SELECTOR_WIDTH?: number, SELECTOR_SEGMENTS?: number, SELECTOR_FILL?: number, SELECTOR_BINDING?: string | Uint8Array | null, SELECTOR_MIN?: number, SELECTOR_MAX?: number, ORIENT_RADIAL_DEG?: number, ORIENT_CROSS_TRACK_DEG?: number, ORIENT_IN_TRACK_DEG?: number, LABEL_COUNT?: number, RIC_AXES_COUNT?: number, MODEL_COUNT?: number, COVARIANCE_COUNT?: number, PATH_LIMIT?: number, MODEL_SCALE?: number, ATTITUDE_LAW?: string | Uint8Array | null, ATTITUDE_AXIS?: string | Uint8Array | null, ATTITUDE_TARGET?: string | Uint8Array | null, ATTITUDE_SLEW_RATE?: number, SENSOR_COLOR?: string | Uint8Array | null, SENSOR_OPACITY?: number, SENSOR_VISIBLE_COLOR?: string | Uint8Array | null, SENSOR_OCCLUDED_COLOR?: string | Uint8Array | null, SENSOR_INTERSECTION_COLOR?: string | Uint8Array | null, SENSOR_DISPLAY?: string | Uint8Array | null, SENSOR_SURFACE?: string | Uint8Array | null, SENSOR_STRIPE_COLOR?: string | Uint8Array | null, SENSOR_INTERSECTION?: scnToggle, SENSOR_VOLUME?: scnToggle, SENSOR_END_CAP?: scnToggle, SENSOR_VIEWSHED?: scnToggle, SENSOR_OVERLAY?: string | Uint8Array | null, SENSOR_STOP_AT_OCCLUSION?: scnToggle, SENSOR_ON_TERRAIN?: scnToggle, SENSOR_RESOLUTION?: number, SENSOR_LOBE_CUTOFF_DB?: number, SENSOR_DETECTED_DOT_SIZE?: number, SENSOR_DETECTED_DOT_COLOR?: string | Uint8Array | null, PATH_AHEAD_REV?: number, PATH_BEHIND_REV?: number, RIC_AXES_FRAME?: scnEntityAxesFrame, DOT_OPACITY?: number, SENSOR_DETECTED_DOT_OPACITY?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNDisplayStyle.d.ts.map