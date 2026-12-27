import * as flatbuffers from 'flatbuffers';
/**
 * Predicted brightness at one phase angle, and whether one sensor detects it.
 */
export declare class SOIVisibilitySignature implements flatbuffers.IUnpackableObject<SOIVisibilitySignatureT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SOIVisibilitySignature;
    static getRootAsSOIVisibilitySignature(bb: flatbuffers.ByteBuffer, obj?: SOIVisibilitySignature): SOIVisibilitySignature;
    static getSizePrefixedRootAsSOIVisibilitySignature(bb: flatbuffers.ByteBuffer, obj?: SOIVisibilitySignature): SOIVisibilitySignature;
    /**
     * Angle Sun - object - sensor (degrees). NaN means not stated
     */
    PHASE_ANGLE_DEG(): number;
    /**
     * Predicted visual magnitude. NaN means not stated
     */
    PREDICTED_VMAG(): number;
    /**
     * The sensor. Absent when the entry is for no sensor
     */
    SENSOR_NAME(): string | null;
    SENSOR_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True when that sensor detects it. False: it does not, or no sensor is named
     */
    DETECTABLE(): boolean;
    static startSOIVisibilitySignature(builder: flatbuffers.Builder): void;
    static addPhaseAngleDeg(builder: flatbuffers.Builder, PHASE_ANGLE_DEG: number): void;
    static addPredictedVmag(builder: flatbuffers.Builder, PREDICTED_VMAG: number): void;
    static addSensorName(builder: flatbuffers.Builder, SENSOR_NAMEOffset: flatbuffers.Offset): void;
    static addDetectable(builder: flatbuffers.Builder, DETECTABLE: boolean): void;
    static endSOIVisibilitySignature(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSOIVisibilitySignature(builder: flatbuffers.Builder, PHASE_ANGLE_DEG: number, PREDICTED_VMAG: number, SENSOR_NAMEOffset: flatbuffers.Offset, DETECTABLE: boolean): flatbuffers.Offset;
    unpack(): SOIVisibilitySignatureT;
    unpackTo(_o: SOIVisibilitySignatureT): void;
}
export declare class SOIVisibilitySignatureT implements flatbuffers.IGeneratedObject {
    PHASE_ANGLE_DEG: number;
    PREDICTED_VMAG: number;
    SENSOR_NAME: string | Uint8Array | null;
    DETECTABLE: boolean;
    constructor(PHASE_ANGLE_DEG?: number, PREDICTED_VMAG?: number, SENSOR_NAME?: string | Uint8Array | null, DETECTABLE?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SOIVisibilitySignature.d.ts.map