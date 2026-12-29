import * as flatbuffers from 'flatbuffers';
import { VAMVector3, VAMVector3T } from './VAMVector3.js';
/**
 * Reaction control thruster port anchor on a 3D model.
 */
export declare class VAMRcsPort implements flatbuffers.IUnpackableObject<VAMRcsPortT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMRcsPort;
    static getRootAsVAMRcsPort(bb: flatbuffers.ByteBuffer, obj?: VAMRcsPort): VAMRcsPort;
    static getSizePrefixedRootAsVAMRcsPort(bb: flatbuffers.ByteBuffer, obj?: VAMRcsPort): VAMRcsPort;
    PORT_ID(): string;
    PORT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PART_ID(): string | null;
    PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    GLTF_NODE_NAME(): string | null;
    GLTF_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    POSITION_M(obj?: VAMVector3): VAMVector3 | null;
    THRUST_AXIS(obj?: VAMVector3): VAMVector3 | null;
    static startVAMRcsPort(builder: flatbuffers.Builder): void;
    static addPortId(builder: flatbuffers.Builder, PORT_IDOffset: flatbuffers.Offset): void;
    static addPartId(builder: flatbuffers.Builder, PART_IDOffset: flatbuffers.Offset): void;
    static addGltfNodeName(builder: flatbuffers.Builder, GLTF_NODE_NAMEOffset: flatbuffers.Offset): void;
    static addPositionM(builder: flatbuffers.Builder, POSITION_MOffset: flatbuffers.Offset): void;
    static addThrustAxis(builder: flatbuffers.Builder, THRUST_AXISOffset: flatbuffers.Offset): void;
    static endVAMRcsPort(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VAMRcsPortT;
    unpackTo(_o: VAMRcsPortT): void;
}
export declare class VAMRcsPortT implements flatbuffers.IGeneratedObject {
    PORT_ID: string | Uint8Array | null;
    PART_ID: string | Uint8Array | null;
    GLTF_NODE_NAME: string | Uint8Array | null;
    POSITION_M: VAMVector3T | null;
    THRUST_AXIS: VAMVector3T | null;
    constructor(PORT_ID?: string | Uint8Array | null, PART_ID?: string | Uint8Array | null, GLTF_NODE_NAME?: string | Uint8Array | null, POSITION_M?: VAMVector3T | null, THRUST_AXIS?: VAMVector3T | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMRcsPort.d.ts.map