import * as flatbuffers from 'flatbuffers';
import { VAMQuaternion, VAMQuaternionT } from './VAMQuaternion.js';
import { VAMVector3, VAMVector3T } from './VAMVector3.js';
/**
 * Named mechanical attach socket on a 3D hardware model (model meters, canonical +Y up / +Z forward).
 */
export declare class VAMAttachSocket implements flatbuffers.IUnpackableObject<VAMAttachSocketT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMAttachSocket;
    static getRootAsVAMAttachSocket(bb: flatbuffers.ByteBuffer, obj?: VAMAttachSocket): VAMAttachSocket;
    static getSizePrefixedRootAsVAMAttachSocket(bb: flatbuffers.ByteBuffer, obj?: VAMAttachSocket): VAMAttachSocket;
    SOCKET_ID(): string;
    SOCKET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PART_ID(): string | null;
    PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    GLTF_NODE_NAME(): string | null;
    GLTF_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    INTERFACE_CLASS(): string | null;
    INTERFACE_CLASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DIAMETER_M(): number;
    POSITION_M(obj?: VAMVector3): VAMVector3 | null;
    NORMAL(obj?: VAMVector3): VAMVector3 | null;
    ORIENTATION(obj?: VAMQuaternion): VAMQuaternion | null;
    static startVAMAttachSocket(builder: flatbuffers.Builder): void;
    static addSocketId(builder: flatbuffers.Builder, SOCKET_IDOffset: flatbuffers.Offset): void;
    static addPartId(builder: flatbuffers.Builder, PART_IDOffset: flatbuffers.Offset): void;
    static addGltfNodeName(builder: flatbuffers.Builder, GLTF_NODE_NAMEOffset: flatbuffers.Offset): void;
    static addInterfaceClass(builder: flatbuffers.Builder, INTERFACE_CLASSOffset: flatbuffers.Offset): void;
    static addDiameterM(builder: flatbuffers.Builder, DIAMETER_M: number): void;
    static addPositionM(builder: flatbuffers.Builder, POSITION_MOffset: flatbuffers.Offset): void;
    static addNormal(builder: flatbuffers.Builder, NORMALOffset: flatbuffers.Offset): void;
    static addOrientation(builder: flatbuffers.Builder, ORIENTATIONOffset: flatbuffers.Offset): void;
    static endVAMAttachSocket(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VAMAttachSocketT;
    unpackTo(_o: VAMAttachSocketT): void;
}
export declare class VAMAttachSocketT implements flatbuffers.IGeneratedObject {
    SOCKET_ID: string | Uint8Array | null;
    PART_ID: string | Uint8Array | null;
    GLTF_NODE_NAME: string | Uint8Array | null;
    INTERFACE_CLASS: string | Uint8Array | null;
    DIAMETER_M: number;
    POSITION_M: VAMVector3T | null;
    NORMAL: VAMVector3T | null;
    ORIENTATION: VAMQuaternionT | null;
    constructor(SOCKET_ID?: string | Uint8Array | null, PART_ID?: string | Uint8Array | null, GLTF_NODE_NAME?: string | Uint8Array | null, INTERFACE_CLASS?: string | Uint8Array | null, DIAMETER_M?: number, POSITION_M?: VAMVector3T | null, NORMAL?: VAMVector3T | null, ORIENTATION?: VAMQuaternionT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMAttachSocket.d.ts.map