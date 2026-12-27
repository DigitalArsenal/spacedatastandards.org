import * as flatbuffers from 'flatbuffers';
import { SOIMaterialEstimate, SOIMaterialEstimateT } from './SOIMaterialEstimate.js';
import { SOIVisibilitySignature, SOIVisibilitySignatureT } from './SOIVisibilitySignature.js';
import { soiCharacterizationMethod } from './soiCharacterizationMethod.js';
import { soiShapeClass } from './soiShapeClass.js';
/**
 * Shape, materials, spin and brightness worked out from observations. An
 * estimate, never an observation. NaN means not worked out.
 */
export declare class SOICharacterization implements flatbuffers.IUnpackableObject<SOICharacterizationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SOICharacterization;
    static getRootAsSOICharacterization(bb: flatbuffers.ByteBuffer, obj?: SOICharacterization): SOICharacterization;
    static getSizePrefixedRootAsSOICharacterization(bb: flatbuffers.ByteBuffer, obj?: SOICharacterization): SOICharacterization;
    /**
     * Time the estimate stands for (ISO 8601 UTC)
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $SOI.ID of every observation set it was worked out from
     */
    SOURCE_SOI_IDS(index: number): string;
    SOURCE_SOI_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    sourceSoiIdsLength(): number;
    /**
     * Sidereal spin period (s)
     */
    SPIN_PERIOD_S(): number;
    /**
     * Direction of the spin axis, GCRF right ascension and declination (degrees)
     */
    SPIN_AXIS_RA_DEG(): number;
    SPIN_AXIS_DEC_DEG(): number;
    /**
     * True when it turns about more than one axis. False: it does not, or not stated
     */
    TUMBLING(): boolean;
    /**
     * Attitude quaternion at EPOCH, GCRF to body, scalar last (q1, q2, q3, qc), as in $PPS. 4 values, or
     * empty
     */
    ATTITUDE_QUAT(index: number): number | null;
    attitudeQuatLength(): number;
    attitudeQuatArray(): Float64Array | null;
    /**
     * Covariance of the small rotation error about the body axes X, Y, Z (rad^2), row by row. 9 values, or
     * empty
     */
    ATTITUDE_COV(index: number): number | null;
    attitudeCovLength(): number;
    attitudeCovArray(): Float64Array | null;
    /**
     * Simple shape that fits best
     */
    SHAPE_CLASS(): soiShapeClass;
    /**
     * Size of that shape (m)
     */
    EST_LENGTH_M(): number;
    EST_WIDTH_M(): number;
    EST_HEIGHT_M(): number;
    /**
     * Address of a mesh of the shape, such as a $VAM variant
     */
    VAM_MESH_URI(): string | null;
    VAM_MESH_URI(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Materials, the largest share first
     */
    MATERIALS(index: number, obj?: SOIMaterialEstimate): SOIMaterialEstimate | null;
    materialsLength(): number;
    /**
     * Predicted brightness, by phase angle and sensor
     */
    VISIBILITY_SIGNATURES(index: number, obj?: SOIVisibilitySignature): SOIVisibilitySignature | null;
    visibilitySignaturesLength(): number;
    /**
     * How it was worked out
     */
    METHOD(): soiCharacterizationMethod;
    /**
     * Version of the software that worked it out
     */
    SOFTWARE_VERSION(): string | null;
    SOFTWARE_VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $EPM of who worked it out
     */
    PRODUCER_EPM_ID(): string | null;
    PRODUCER_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSOICharacterization(builder: flatbuffers.Builder): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addSourceSoiIds(builder: flatbuffers.Builder, SOURCE_SOI_IDSOffset: flatbuffers.Offset): void;
    static createSourceSoiIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourceSoiIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSpinPeriodS(builder: flatbuffers.Builder, SPIN_PERIOD_S: number): void;
    static addSpinAxisRaDeg(builder: flatbuffers.Builder, SPIN_AXIS_RA_DEG: number): void;
    static addSpinAxisDecDeg(builder: flatbuffers.Builder, SPIN_AXIS_DEC_DEG: number): void;
    static addTumbling(builder: flatbuffers.Builder, TUMBLING: boolean): void;
    static addAttitudeQuat(builder: flatbuffers.Builder, ATTITUDE_QUATOffset: flatbuffers.Offset): void;
    static createAttitudeQuatVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAttitudeQuatVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAttitudeQuatVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAttitudeCov(builder: flatbuffers.Builder, ATTITUDE_COVOffset: flatbuffers.Offset): void;
    static createAttitudeCovVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createAttitudeCovVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startAttitudeCovVector(builder: flatbuffers.Builder, numElems: number): void;
    static addShapeClass(builder: flatbuffers.Builder, SHAPE_CLASS: soiShapeClass): void;
    static addEstLengthM(builder: flatbuffers.Builder, EST_LENGTH_M: number): void;
    static addEstWidthM(builder: flatbuffers.Builder, EST_WIDTH_M: number): void;
    static addEstHeightM(builder: flatbuffers.Builder, EST_HEIGHT_M: number): void;
    static addVamMeshUri(builder: flatbuffers.Builder, VAM_MESH_URIOffset: flatbuffers.Offset): void;
    static addMaterials(builder: flatbuffers.Builder, MATERIALSOffset: flatbuffers.Offset): void;
    static createMaterialsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMaterialsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVisibilitySignatures(builder: flatbuffers.Builder, VISIBILITY_SIGNATURESOffset: flatbuffers.Offset): void;
    static createVisibilitySignaturesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startVisibilitySignaturesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMethod(builder: flatbuffers.Builder, METHOD: soiCharacterizationMethod): void;
    static addSoftwareVersion(builder: flatbuffers.Builder, SOFTWARE_VERSIONOffset: flatbuffers.Offset): void;
    static addProducerEpmId(builder: flatbuffers.Builder, PRODUCER_EPM_IDOffset: flatbuffers.Offset): void;
    static endSOICharacterization(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSOICharacterization(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset, SOURCE_SOI_IDSOffset: flatbuffers.Offset, SPIN_PERIOD_S: number, SPIN_AXIS_RA_DEG: number, SPIN_AXIS_DEC_DEG: number, TUMBLING: boolean, ATTITUDE_QUATOffset: flatbuffers.Offset, ATTITUDE_COVOffset: flatbuffers.Offset, SHAPE_CLASS: soiShapeClass, EST_LENGTH_M: number, EST_WIDTH_M: number, EST_HEIGHT_M: number, VAM_MESH_URIOffset: flatbuffers.Offset, MATERIALSOffset: flatbuffers.Offset, VISIBILITY_SIGNATURESOffset: flatbuffers.Offset, METHOD: soiCharacterizationMethod, SOFTWARE_VERSIONOffset: flatbuffers.Offset, PRODUCER_EPM_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SOICharacterizationT;
    unpackTo(_o: SOICharacterizationT): void;
}
export declare class SOICharacterizationT implements flatbuffers.IGeneratedObject {
    EPOCH: string | Uint8Array | null;
    SOURCE_SOI_IDS: (string)[];
    SPIN_PERIOD_S: number;
    SPIN_AXIS_RA_DEG: number;
    SPIN_AXIS_DEC_DEG: number;
    TUMBLING: boolean;
    ATTITUDE_QUAT: (number)[];
    ATTITUDE_COV: (number)[];
    SHAPE_CLASS: soiShapeClass;
    EST_LENGTH_M: number;
    EST_WIDTH_M: number;
    EST_HEIGHT_M: number;
    VAM_MESH_URI: string | Uint8Array | null;
    MATERIALS: (SOIMaterialEstimateT)[];
    VISIBILITY_SIGNATURES: (SOIVisibilitySignatureT)[];
    METHOD: soiCharacterizationMethod;
    SOFTWARE_VERSION: string | Uint8Array | null;
    PRODUCER_EPM_ID: string | Uint8Array | null;
    constructor(EPOCH?: string | Uint8Array | null, SOURCE_SOI_IDS?: (string)[], SPIN_PERIOD_S?: number, SPIN_AXIS_RA_DEG?: number, SPIN_AXIS_DEC_DEG?: number, TUMBLING?: boolean, ATTITUDE_QUAT?: (number)[], ATTITUDE_COV?: (number)[], SHAPE_CLASS?: soiShapeClass, EST_LENGTH_M?: number, EST_WIDTH_M?: number, EST_HEIGHT_M?: number, VAM_MESH_URI?: string | Uint8Array | null, MATERIALS?: (SOIMaterialEstimateT)[], VISIBILITY_SIGNATURES?: (SOIVisibilitySignatureT)[], METHOD?: soiCharacterizationMethod, SOFTWARE_VERSION?: string | Uint8Array | null, PRODUCER_EPM_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SOICharacterization.d.ts.map