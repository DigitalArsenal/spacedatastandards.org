import * as flatbuffers from 'flatbuffers';
/**
 * Parameters for estimating an exterior panel model from a source mesh.
 * Counts are dimensionless. A producer records the settings it used so
 * the result can be reproduced independently of the display geometry.
 */
export declare class PNLMeshGeneration implements flatbuffers.IUnpackableObject<PNLMeshGenerationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PNLMeshGeneration;
    static getRootAsPNLMeshGeneration(bb: flatbuffers.ByteBuffer, obj?: PNLMeshGeneration): PNLMeshGeneration;
    static getSizePrefixedRootAsPNLMeshGeneration(bb: flatbuffers.ByteBuffer, obj?: PNLMeshGeneration): PNLMeshGeneration;
    /**
     * Number of exterior sampling rays. Positive, default 4096.
     */
    RAY_COUNT(): number;
    /**
     * Target number of representative surface patches. Positive, default
     * 64. There may be fewer when too few distinct surfaces are visible.
     */
    CLUSTER_COUNT(): number;
    /**
     * Maximum number of cluster refinement passes. Positive, default 8.
     */
    ITERATIONS(): number;
    static startPNLMeshGeneration(builder: flatbuffers.Builder): void;
    static addRayCount(builder: flatbuffers.Builder, RAY_COUNT: number): void;
    static addClusterCount(builder: flatbuffers.Builder, CLUSTER_COUNT: number): void;
    static addIterations(builder: flatbuffers.Builder, ITERATIONS: number): void;
    static endPNLMeshGeneration(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPNLMeshGeneration(builder: flatbuffers.Builder, RAY_COUNT: number, CLUSTER_COUNT: number, ITERATIONS: number): flatbuffers.Offset;
    unpack(): PNLMeshGenerationT;
    unpackTo(_o: PNLMeshGenerationT): void;
}
export declare class PNLMeshGenerationT implements flatbuffers.IGeneratedObject {
    RAY_COUNT: number;
    CLUSTER_COUNT: number;
    ITERATIONS: number;
    constructor(RAY_COUNT?: number, CLUSTER_COUNT?: number, ITERATIONS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PNLMeshGeneration.d.ts.map