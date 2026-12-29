import * as flatbuffers from 'flatbuffers';
import { VAMVector3, VAMVector3T } from './VAMVector3.js';
/**
 * Engine nozzle exit anchor on a 3D model for plume rendering and thrust alignment.
 */
export declare class VAMNozzleExit implements flatbuffers.IUnpackableObject<VAMNozzleExitT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMNozzleExit;
    static getRootAsVAMNozzleExit(bb: flatbuffers.ByteBuffer, obj?: VAMNozzleExit): VAMNozzleExit;
    static getSizePrefixedRootAsVAMNozzleExit(bb: flatbuffers.ByteBuffer, obj?: VAMNozzleExit): VAMNozzleExit;
    NOZZLE_ID(): string;
    NOZZLE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PART_ID(): string | null;
    PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    GLTF_NODE_NAME(): string | null;
    GLTF_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ENGINE_INDEX(): number;
    POSITION_M(obj?: VAMVector3): VAMVector3 | null;
    THRUST_AXIS(obj?: VAMVector3): VAMVector3 | null;
    EXIT_RADIUS_M(): number;
    static startVAMNozzleExit(builder: flatbuffers.Builder): void;
    static addNozzleId(builder: flatbuffers.Builder, NOZZLE_IDOffset: flatbuffers.Offset): void;
    static addPartId(builder: flatbuffers.Builder, PART_IDOffset: flatbuffers.Offset): void;
    static addGltfNodeName(builder: flatbuffers.Builder, GLTF_NODE_NAMEOffset: flatbuffers.Offset): void;
    static addEngineIndex(builder: flatbuffers.Builder, ENGINE_INDEX: number): void;
    static addPositionM(builder: flatbuffers.Builder, POSITION_MOffset: flatbuffers.Offset): void;
    static addThrustAxis(builder: flatbuffers.Builder, THRUST_AXISOffset: flatbuffers.Offset): void;
    static addExitRadiusM(builder: flatbuffers.Builder, EXIT_RADIUS_M: number): void;
    static endVAMNozzleExit(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VAMNozzleExitT;
    unpackTo(_o: VAMNozzleExitT): void;
}
export declare class VAMNozzleExitT implements flatbuffers.IGeneratedObject {
    NOZZLE_ID: string | Uint8Array | null;
    PART_ID: string | Uint8Array | null;
    GLTF_NODE_NAME: string | Uint8Array | null;
    ENGINE_INDEX: number;
    POSITION_M: VAMVector3T | null;
    THRUST_AXIS: VAMVector3T | null;
    EXIT_RADIUS_M: number;
    constructor(NOZZLE_ID?: string | Uint8Array | null, PART_ID?: string | Uint8Array | null, GLTF_NODE_NAME?: string | Uint8Array | null, ENGINE_INDEX?: number, POSITION_M?: VAMVector3T | null, THRUST_AXIS?: VAMVector3T | null, EXIT_RADIUS_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMNozzleExit.d.ts.map