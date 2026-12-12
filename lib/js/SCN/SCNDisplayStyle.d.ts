import * as flatbuffers from 'flatbuffers';
import { scnAxesFrame } from './scnAxesFrame.js';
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
    PATH_AHEAD_MIN(): number;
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
     * Reference frame of the axes controlled by SHOW_RIC_AXES.
     */
    AXES_FRAME(): scnAxesFrame;
    /**
     * Explicit display choice. Physical link budget and access range are unchanged.
     */
    SENSOR_PATTERN_AT_RANGE(): scnToggle;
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
    static addAxesFrame(builder: flatbuffers.Builder, AXES_FRAME: scnAxesFrame): void;
    static addSensorPatternAtRange(builder: flatbuffers.Builder, SENSOR_PATTERN_AT_RANGE: scnToggle): void;
    static endSCNDisplayStyle(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSCNDisplayStyle(builder: flatbuffers.Builder, DOT_COLOROffset: flatbuffers.Offset, DOT_SIZE: number, OUTLINE_COLOROffset: flatbuffers.Offset, OUTLINE_WIDTH: number, SHOW_PATH: scnToggle, PATH_RELATIVE_TOOffset: flatbuffers.Offset, PATH_COLOROffset: flatbuffers.Offset, PATH_WIDTH: number, PATH_AHEAD_MIN: number, PATH_BEHIND_MIN: number, SHOW_LABEL: scnToggle, LABEL_COLOROffset: flatbuffers.Offset, LABEL_SIZE: number, LABEL_OPACITY: number, SHOW_RIC_AXES: scnToggle, RIC_AXES_LENGTH_KM: number, SHOW_MODEL: scnToggle, SHOW_COVARIANCE: scnToggle, SHOW_SELECTOR: scnToggle, SHOW_SELECTOR_LABEL: scnToggle, SELECTOR_COLOROffset: flatbuffers.Offset, SELECTOR_WIDTH: number, SELECTOR_SEGMENTS: number, SELECTOR_FILL: number, SELECTOR_BINDINGOffset: flatbuffers.Offset, SELECTOR_MIN: number, SELECTOR_MAX: number, ORIENT_RADIAL_DEG: number, ORIENT_CROSS_TRACK_DEG: number, ORIENT_IN_TRACK_DEG: number, LABEL_COUNT: number, RIC_AXES_COUNT: number, MODEL_COUNT: number, COVARIANCE_COUNT: number, AXES_FRAME: scnAxesFrame, SENSOR_PATTERN_AT_RANGE: scnToggle): flatbuffers.Offset;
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
    AXES_FRAME: scnAxesFrame;
    SENSOR_PATTERN_AT_RANGE: scnToggle;
    constructor(DOT_COLOR?: string | Uint8Array | null, DOT_SIZE?: number, OUTLINE_COLOR?: string | Uint8Array | null, OUTLINE_WIDTH?: number, SHOW_PATH?: scnToggle, PATH_RELATIVE_TO?: string | Uint8Array | null, PATH_COLOR?: string | Uint8Array | null, PATH_WIDTH?: number, PATH_AHEAD_MIN?: number, PATH_BEHIND_MIN?: number, SHOW_LABEL?: scnToggle, LABEL_COLOR?: string | Uint8Array | null, LABEL_SIZE?: number, LABEL_OPACITY?: number, SHOW_RIC_AXES?: scnToggle, RIC_AXES_LENGTH_KM?: number, SHOW_MODEL?: scnToggle, SHOW_COVARIANCE?: scnToggle, SHOW_SELECTOR?: scnToggle, SHOW_SELECTOR_LABEL?: scnToggle, SELECTOR_COLOR?: string | Uint8Array | null, SELECTOR_WIDTH?: number, SELECTOR_SEGMENTS?: number, SELECTOR_FILL?: number, SELECTOR_BINDING?: string | Uint8Array | null, SELECTOR_MIN?: number, SELECTOR_MAX?: number, ORIENT_RADIAL_DEG?: number, ORIENT_CROSS_TRACK_DEG?: number, ORIENT_IN_TRACK_DEG?: number, LABEL_COUNT?: number, RIC_AXES_COUNT?: number, MODEL_COUNT?: number, COVARIANCE_COUNT?: number, AXES_FRAME?: scnAxesFrame, SENSOR_PATTERN_AT_RANGE?: scnToggle);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNDisplayStyle.d.ts.map