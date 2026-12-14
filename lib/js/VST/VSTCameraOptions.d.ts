import * as flatbuffers from 'flatbuffers';
import { VSTCameraRotation, VSTCameraRotationT } from './VSTCameraRotation.js';
import { viewerCameraFrameMode } from './viewerCameraFrameMode.js';
import { viewerSatelliteAlignmentMode } from './viewerSatelliteAlignmentMode.js';
/**
 * Camera options for a space-domain scenario viewer.
 */
export declare class VSTCameraOptions implements flatbuffers.IUnpackableObject<VSTCameraOptionsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VSTCameraOptions;
    static getRootAsVSTCameraOptions(bb: flatbuffers.ByteBuffer, obj?: VSTCameraOptions): VSTCameraOptions;
    static getSizePrefixedRootAsVSTCameraOptions(bb: flatbuffers.ByteBuffer, obj?: VSTCameraOptions): VSTCameraOptions;
    /**
     * Camera frame relative to the focused target or default scene.
     */
    CAMERA_FRAME_MODE(): viewerCameraFrameMode;
    /**
     * Satellite body alignment mode when focused on a satellite.
     */
    SATELLITE_ALIGNMENT(): viewerSatelliteAlignmentMode;
    /**
     * Camera distance from the current target in kilometers.
     */
    DISTANCE_FROM_TARGET(): number;
    /**
     * Camera orientation offset.
     */
    ROTATION(obj?: VSTCameraRotation): VSTCameraRotation | null;
    /**
     * Camera world position X in the central body's reference frame, in meters (NaN when unset).
     */
    POSITION_X(): number;
    /**
     * Camera world position Y in the central body's reference frame, in meters (NaN when unset).
     */
    POSITION_Y(): number;
    /**
     * Camera world position Z in the central body's reference frame, in meters (NaN when unset).
     */
    POSITION_Z(): number;
    /**
     * Camera local offset X in the tracked entity's reference frame, in meters (NaN when unset).
     */
    TRACKED_OFFSET_X(): number;
    /**
     * Camera local offset Y in the tracked entity's reference frame, in meters (NaN when unset).
     */
    TRACKED_OFFSET_Y(): number;
    /**
     * Camera local offset Z in the tracked entity's reference frame, in meters (NaN when unset).
     */
    TRACKED_OFFSET_Z(): number;
    /**
     * Engine tracking reference frame identifier when tracking an entity (-1 when unset).
     */
    TRACKING_REFERENCE_FRAME(): number;
    /**
     * Camera vertical field of view in radians (NaN when unset).
     */
    FOV_RAD(): number;
    /**
     * Sensor reference id when viewing along a sensor boresight.
     */
    VIEW_SENSOR_ID(): string | null;
    VIEW_SENSOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when ground surface observer mode is active.
     */
    SURFACE_OBSERVER(): boolean;
    static startVSTCameraOptions(builder: flatbuffers.Builder): void;
    static addCameraFrameMode(builder: flatbuffers.Builder, CAMERA_FRAME_MODE: viewerCameraFrameMode): void;
    static addSatelliteAlignment(builder: flatbuffers.Builder, SATELLITE_ALIGNMENT: viewerSatelliteAlignmentMode): void;
    static addDistanceFromTarget(builder: flatbuffers.Builder, DISTANCE_FROM_TARGET: number): void;
    static addRotation(builder: flatbuffers.Builder, ROTATIONOffset: flatbuffers.Offset): void;
    static addPositionX(builder: flatbuffers.Builder, POSITION_X: number): void;
    static addPositionY(builder: flatbuffers.Builder, POSITION_Y: number): void;
    static addPositionZ(builder: flatbuffers.Builder, POSITION_Z: number): void;
    static addTrackedOffsetX(builder: flatbuffers.Builder, TRACKED_OFFSET_X: number): void;
    static addTrackedOffsetY(builder: flatbuffers.Builder, TRACKED_OFFSET_Y: number): void;
    static addTrackedOffsetZ(builder: flatbuffers.Builder, TRACKED_OFFSET_Z: number): void;
    static addTrackingReferenceFrame(builder: flatbuffers.Builder, TRACKING_REFERENCE_FRAME: number): void;
    static addFovRad(builder: flatbuffers.Builder, FOV_RAD: number): void;
    static addViewSensorId(builder: flatbuffers.Builder, VIEW_SENSOR_IDOffset: flatbuffers.Offset): void;
    static addSurfaceObserver(builder: flatbuffers.Builder, SURFACE_OBSERVER: boolean): void;
    static endVSTCameraOptions(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VSTCameraOptionsT;
    unpackTo(_o: VSTCameraOptionsT): void;
}
export declare class VSTCameraOptionsT implements flatbuffers.IGeneratedObject {
    CAMERA_FRAME_MODE: viewerCameraFrameMode;
    SATELLITE_ALIGNMENT: viewerSatelliteAlignmentMode;
    DISTANCE_FROM_TARGET: number;
    ROTATION: VSTCameraRotationT | null;
    POSITION_X: number;
    POSITION_Y: number;
    POSITION_Z: number;
    TRACKED_OFFSET_X: number;
    TRACKED_OFFSET_Y: number;
    TRACKED_OFFSET_Z: number;
    TRACKING_REFERENCE_FRAME: number;
    FOV_RAD: number;
    VIEW_SENSOR_ID: string | Uint8Array | null;
    SURFACE_OBSERVER: boolean;
    constructor(CAMERA_FRAME_MODE?: viewerCameraFrameMode, SATELLITE_ALIGNMENT?: viewerSatelliteAlignmentMode, DISTANCE_FROM_TARGET?: number, ROTATION?: VSTCameraRotationT | null, POSITION_X?: number, POSITION_Y?: number, POSITION_Z?: number, TRACKED_OFFSET_X?: number, TRACKED_OFFSET_Y?: number, TRACKED_OFFSET_Z?: number, TRACKING_REFERENCE_FRAME?: number, FOV_RAD?: number, VIEW_SENSOR_ID?: string | Uint8Array | null, SURFACE_OBSERVER?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VSTCameraOptions.d.ts.map