import * as flatbuffers from 'flatbuffers';
import { senArrayTopology } from './senArrayTopology.js';
import { senPropagationMode } from './senPropagationMode.js';
/**
 * Layout and performance of an antenna array. NaN, and 0 in a count, mean not stated.
 */
export declare class SENArrayGeometry implements flatbuffers.IUnpackableObject<SENArrayGeometryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SENArrayGeometry;
    static getRootAsSENArrayGeometry(bb: flatbuffers.ByteBuffer, obj?: SENArrayGeometry): SENArrayGeometry;
    static getSizePrefixedRootAsSENArrayGeometry(bb: flatbuffers.ByteBuffer, obj?: SENArrayGeometry): SENArrayGeometry;
    /**
     * How the elements are laid out
     */
    TOPOLOGY(): senArrayTopology;
    /**
     * Number of antenna elements in all rings together
     */
    ELEMENT_COUNT(): number;
    /**
     * Number of concentric rings
     */
    RING_COUNT(): number;
    /**
     * Diameter of the outermost ring, or the longest side of another layout, m
     */
    ARRAY_DIAMETER_M(): number;
    /**
     * Lowest frequency received, MHz
     */
    FREQ_MIN_MHZ(): number;
    /**
     * Highest frequency received, MHz
     */
    FREQ_MAX_MHZ(): number;
    /**
     * Paths by which the array receives. Empty means not stated
     */
    PROPAGATION_MODES(index: number): senPropagationMode | null;
    propagationModesLength(): number;
    propagationModesArray(): Int8Array | null;
    /**
     * Error of a measured bearing, 1-sigma, degrees
     */
    BEARING_SIGMA_DEG(): number;
    /**
     * Error of a measured elevation, 1-sigma, degrees
     */
    ELEVATION_SIGMA_DEG(): number;
    static startSENArrayGeometry(builder: flatbuffers.Builder): void;
    static addTopology(builder: flatbuffers.Builder, TOPOLOGY: senArrayTopology): void;
    static addElementCount(builder: flatbuffers.Builder, ELEMENT_COUNT: number): void;
    static addRingCount(builder: flatbuffers.Builder, RING_COUNT: number): void;
    static addArrayDiameterM(builder: flatbuffers.Builder, ARRAY_DIAMETER_M: number): void;
    static addFreqMinMhz(builder: flatbuffers.Builder, FREQ_MIN_MHZ: number): void;
    static addFreqMaxMhz(builder: flatbuffers.Builder, FREQ_MAX_MHZ: number): void;
    static addPropagationModes(builder: flatbuffers.Builder, PROPAGATION_MODESOffset: flatbuffers.Offset): void;
    static createPropagationModesVector(builder: flatbuffers.Builder, data: senPropagationMode[]): flatbuffers.Offset;
    static startPropagationModesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBearingSigmaDeg(builder: flatbuffers.Builder, BEARING_SIGMA_DEG: number): void;
    static addElevationSigmaDeg(builder: flatbuffers.Builder, ELEVATION_SIGMA_DEG: number): void;
    static endSENArrayGeometry(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSENArrayGeometry(builder: flatbuffers.Builder, TOPOLOGY: senArrayTopology, ELEMENT_COUNT: number, RING_COUNT: number, ARRAY_DIAMETER_M: number, FREQ_MIN_MHZ: number, FREQ_MAX_MHZ: number, PROPAGATION_MODESOffset: flatbuffers.Offset, BEARING_SIGMA_DEG: number, ELEVATION_SIGMA_DEG: number): flatbuffers.Offset;
    unpack(): SENArrayGeometryT;
    unpackTo(_o: SENArrayGeometryT): void;
}
export declare class SENArrayGeometryT implements flatbuffers.IGeneratedObject {
    TOPOLOGY: senArrayTopology;
    ELEMENT_COUNT: number;
    RING_COUNT: number;
    ARRAY_DIAMETER_M: number;
    FREQ_MIN_MHZ: number;
    FREQ_MAX_MHZ: number;
    PROPAGATION_MODES: (senPropagationMode)[];
    BEARING_SIGMA_DEG: number;
    ELEVATION_SIGMA_DEG: number;
    constructor(TOPOLOGY?: senArrayTopology, ELEMENT_COUNT?: number, RING_COUNT?: number, ARRAY_DIAMETER_M?: number, FREQ_MIN_MHZ?: number, FREQ_MAX_MHZ?: number, PROPAGATION_MODES?: (senPropagationMode)[], BEARING_SIGMA_DEG?: number, ELEVATION_SIGMA_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SENArrayGeometry.d.ts.map