import * as flatbuffers from 'flatbuffers';
import { aniGroundObjectClass } from './aniGroundObjectClass.js';
/**
 * One georeferenced oriented ground-object detection extracted from overhead satellite imagery,
 * optionally linked to its matched and footprint-scaled 3D visual asset ($VAM / $PVD).
 */
export declare class ANIGroundDetection implements flatbuffers.IUnpackableObject<ANIGroundDetectionT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ANIGroundDetection;
    static getRootAsANIGroundDetection(bb: flatbuffers.ByteBuffer, obj?: ANIGroundDetection): ANIGroundDetection;
    static getSizePrefixedRootAsANIGroundDetection(bb: flatbuffers.ByteBuffer, obj?: ANIGroundDetection): ANIGroundDetection;
    /**
     * Stable detection identifier within this $ANI record.
     */
    DETECTION_ID(): string;
    DETECTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Semantic ground object class.
     */
    OBJECT_CLASS(): aniGroundObjectClass;
    /**
     * Raw detector class label (e.g. "plane", "ship", "large-vehicle", "tel-launcher").
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Fine-grained classification subtype (e.g. "B-52H", "F-35A", "Arleigh Burke", "DF-41 TEL").
     */
    SUBTYPE_LABEL(): string | null;
    SUBTYPE_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Detection / classification confidence in [0, 1]. NaN when not stated.
     */
    CONFIDENCE(): number;
    /**
     * Detection centroid geodetic latitude, WGS-84 degrees north. NaN when not stated.
     */
    CENTER_LAT_DEG(): number;
    /**
     * Detection centroid geodetic longitude, WGS-84 degrees east. NaN when not stated.
     */
    CENTER_LON_DEG(): number;
    /**
     * Local ground elevation at detection centroid above WGS-84 ellipsoid, m. NaN when not stated.
     */
    ELEVATION_M(): number;
    /**
     * Oriented major-axis heading clockwise from true north, degrees [0, 360). NaN when not stated.
     */
    HEADING_DEG(): number;
    /**
     * Estimated physical length along major axis, m. NaN when not stated.
     */
    LENGTH_M(): number;
    /**
     * Estimated physical width / beam across minor axis, m. NaN when not stated.
     */
    WIDTH_M(): number;
    /**
     * Estimated physical height above ground, m. NaN when not stated.
     */
    HEIGHT_M(): number;
    /**
     * Estimated aircraft wingspan (when applicable), m. NaN when not stated.
     */
    WINGSPAN_M(): number;
    /**
     * Oriented bounding polygon vertices as consecutive [lon, lat, ...] WGS-84 degree pairs.
     */
    FOOTPRINT_LON_LAT_DEG(index: number): number | null;
    footprintLonLatDegLength(): number;
    footprintLonLatDegArray(): Float64Array | null;
    /**
     * Image-space oriented bounding box [cx_px, cy_px, w_px, h_px, angle_rad].
     */
    PIXEL_OBB_XYWHR(index: number): number | null;
    pixelObbXywhrLength(): number;
    pixelObbXywhrArray(): Float32Array | null;
    /**
     * Source $GDI ground imagery record identifier from which this detection was extracted.
     */
    GDI_ID(): string | null;
    GDI_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CIDv1 of the source $GDI record.
     */
    GDI_CID(): string | null;
    GDI_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Associated military base or launch site $SIT.ID where the object was observed.
     */
    SITE_ID(): string | null;
    SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Matched 3D visual asset manifest $VAM.ID instantiated for this detection.
     */
    VAM_ID(): string | null;
    VAM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CIDv1 of the matched $VAM record.
     */
    VAM_CID(): string | null;
    VAM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Selected $VAM variant identifier.
     */
    VAM_VARIANT_ID(): string | null;
    VAM_VARIANT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional matched $PVD procedural/parametric vehicle definition identifier.
     */
    PVD_VEHICLE_ID(): string | null;
    PVD_VEHICLE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Uniform scale factor applied to fit the canonical 3D model to the detected footprint. NaN when unscaled.
     */
    MODEL_SCALE_FACTOR(): number;
    /**
     * Optional non-uniform [sx, sy, sz] scale vector applied to fit length/width/height.
     */
    MODEL_SCALE_XYZ(index: number): number | null;
    modelScaleXyzLength(): number;
    modelScaleXyzArray(): Float32Array | null;
    /**
     * Residual RMS dimensional fit error between the resized 3D model and measured footprint, m. NaN when not stated.
     */
    MODEL_FIT_RESIDUAL_M(): number;
    /**
     * Identifier of the ONNX/WASM detector or classifier model that produced this detection.
     */
    DETECTOR_MODEL_ID(): string | null;
    DETECTOR_MODEL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Additional analyst or automated pipeline notes.
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startANIGroundDetection(builder: flatbuffers.Builder): void;
    static addDetectionId(builder: flatbuffers.Builder, DETECTION_IDOffset: flatbuffers.Offset): void;
    static addObjectClass(builder: flatbuffers.Builder, OBJECT_CLASS: aniGroundObjectClass): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addSubtypeLabel(builder: flatbuffers.Builder, SUBTYPE_LABELOffset: flatbuffers.Offset): void;
    static addConfidence(builder: flatbuffers.Builder, CONFIDENCE: number): void;
    static addCenterLatDeg(builder: flatbuffers.Builder, CENTER_LAT_DEG: number): void;
    static addCenterLonDeg(builder: flatbuffers.Builder, CENTER_LON_DEG: number): void;
    static addElevationM(builder: flatbuffers.Builder, ELEVATION_M: number): void;
    static addHeadingDeg(builder: flatbuffers.Builder, HEADING_DEG: number): void;
    static addLengthM(builder: flatbuffers.Builder, LENGTH_M: number): void;
    static addWidthM(builder: flatbuffers.Builder, WIDTH_M: number): void;
    static addHeightM(builder: flatbuffers.Builder, HEIGHT_M: number): void;
    static addWingspanM(builder: flatbuffers.Builder, WINGSPAN_M: number): void;
    static addFootprintLonLatDeg(builder: flatbuffers.Builder, FOOTPRINT_LON_LAT_DEGOffset: flatbuffers.Offset): void;
    static createFootprintLonLatDegVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createFootprintLonLatDegVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startFootprintLonLatDegVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPixelObbXywhr(builder: flatbuffers.Builder, PIXEL_OBB_XYWHROffset: flatbuffers.Offset): void;
    static createPixelObbXywhrVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPixelObbXywhrVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPixelObbXywhrVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGdiId(builder: flatbuffers.Builder, GDI_IDOffset: flatbuffers.Offset): void;
    static addGdiCid(builder: flatbuffers.Builder, GDI_CIDOffset: flatbuffers.Offset): void;
    static addSiteId(builder: flatbuffers.Builder, SITE_IDOffset: flatbuffers.Offset): void;
    static addVamId(builder: flatbuffers.Builder, VAM_IDOffset: flatbuffers.Offset): void;
    static addVamCid(builder: flatbuffers.Builder, VAM_CIDOffset: flatbuffers.Offset): void;
    static addVamVariantId(builder: flatbuffers.Builder, VAM_VARIANT_IDOffset: flatbuffers.Offset): void;
    static addPvdVehicleId(builder: flatbuffers.Builder, PVD_VEHICLE_IDOffset: flatbuffers.Offset): void;
    static addModelScaleFactor(builder: flatbuffers.Builder, MODEL_SCALE_FACTOR: number): void;
    static addModelScaleXyz(builder: flatbuffers.Builder, MODEL_SCALE_XYZOffset: flatbuffers.Offset): void;
    static createModelScaleXyzVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createModelScaleXyzVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startModelScaleXyzVector(builder: flatbuffers.Builder, numElems: number): void;
    static addModelFitResidualM(builder: flatbuffers.Builder, MODEL_FIT_RESIDUAL_M: number): void;
    static addDetectorModelId(builder: flatbuffers.Builder, DETECTOR_MODEL_IDOffset: flatbuffers.Offset): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endANIGroundDetection(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createANIGroundDetection(builder: flatbuffers.Builder, DETECTION_IDOffset: flatbuffers.Offset, OBJECT_CLASS: aniGroundObjectClass, LABELOffset: flatbuffers.Offset, SUBTYPE_LABELOffset: flatbuffers.Offset, CONFIDENCE: number, CENTER_LAT_DEG: number, CENTER_LON_DEG: number, ELEVATION_M: number, HEADING_DEG: number, LENGTH_M: number, WIDTH_M: number, HEIGHT_M: number, WINGSPAN_M: number, FOOTPRINT_LON_LAT_DEGOffset: flatbuffers.Offset, PIXEL_OBB_XYWHROffset: flatbuffers.Offset, GDI_IDOffset: flatbuffers.Offset, GDI_CIDOffset: flatbuffers.Offset, SITE_IDOffset: flatbuffers.Offset, VAM_IDOffset: flatbuffers.Offset, VAM_CIDOffset: flatbuffers.Offset, VAM_VARIANT_IDOffset: flatbuffers.Offset, PVD_VEHICLE_IDOffset: flatbuffers.Offset, MODEL_SCALE_FACTOR: number, MODEL_SCALE_XYZOffset: flatbuffers.Offset, MODEL_FIT_RESIDUAL_M: number, DETECTOR_MODEL_IDOffset: flatbuffers.Offset, NOTESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ANIGroundDetectionT;
    unpackTo(_o: ANIGroundDetectionT): void;
}
export declare class ANIGroundDetectionT implements flatbuffers.IGeneratedObject {
    DETECTION_ID: string | Uint8Array | null;
    OBJECT_CLASS: aniGroundObjectClass;
    LABEL: string | Uint8Array | null;
    SUBTYPE_LABEL: string | Uint8Array | null;
    CONFIDENCE: number;
    CENTER_LAT_DEG: number;
    CENTER_LON_DEG: number;
    ELEVATION_M: number;
    HEADING_DEG: number;
    LENGTH_M: number;
    WIDTH_M: number;
    HEIGHT_M: number;
    WINGSPAN_M: number;
    FOOTPRINT_LON_LAT_DEG: (number)[];
    PIXEL_OBB_XYWHR: (number)[];
    GDI_ID: string | Uint8Array | null;
    GDI_CID: string | Uint8Array | null;
    SITE_ID: string | Uint8Array | null;
    VAM_ID: string | Uint8Array | null;
    VAM_CID: string | Uint8Array | null;
    VAM_VARIANT_ID: string | Uint8Array | null;
    PVD_VEHICLE_ID: string | Uint8Array | null;
    MODEL_SCALE_FACTOR: number;
    MODEL_SCALE_XYZ: (number)[];
    MODEL_FIT_RESIDUAL_M: number;
    DETECTOR_MODEL_ID: string | Uint8Array | null;
    NOTES: string | Uint8Array | null;
    constructor(DETECTION_ID?: string | Uint8Array | null, OBJECT_CLASS?: aniGroundObjectClass, LABEL?: string | Uint8Array | null, SUBTYPE_LABEL?: string | Uint8Array | null, CONFIDENCE?: number, CENTER_LAT_DEG?: number, CENTER_LON_DEG?: number, ELEVATION_M?: number, HEADING_DEG?: number, LENGTH_M?: number, WIDTH_M?: number, HEIGHT_M?: number, WINGSPAN_M?: number, FOOTPRINT_LON_LAT_DEG?: (number)[], PIXEL_OBB_XYWHR?: (number)[], GDI_ID?: string | Uint8Array | null, GDI_CID?: string | Uint8Array | null, SITE_ID?: string | Uint8Array | null, VAM_ID?: string | Uint8Array | null, VAM_CID?: string | Uint8Array | null, VAM_VARIANT_ID?: string | Uint8Array | null, PVD_VEHICLE_ID?: string | Uint8Array | null, MODEL_SCALE_FACTOR?: number, MODEL_SCALE_XYZ?: (number)[], MODEL_FIT_RESIDUAL_M?: number, DETECTOR_MODEL_ID?: string | Uint8Array | null, NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ANIGroundDetection.d.ts.map