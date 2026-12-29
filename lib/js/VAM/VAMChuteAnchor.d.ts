import * as flatbuffers from 'flatbuffers';
import { VAMVector3, VAMVector3T } from './VAMVector3.js';
/**
 * Parachute riser attachment anchor on a 3D capsule or booster model.
 */
export declare class VAMChuteAnchor implements flatbuffers.IUnpackableObject<VAMChuteAnchorT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMChuteAnchor;
    static getRootAsVAMChuteAnchor(bb: flatbuffers.ByteBuffer, obj?: VAMChuteAnchor): VAMChuteAnchor;
    static getSizePrefixedRootAsVAMChuteAnchor(bb: flatbuffers.ByteBuffer, obj?: VAMChuteAnchor): VAMChuteAnchor;
    ANCHOR_ID(): string;
    ANCHOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PART_ID(): string | null;
    PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    GLTF_NODE_NAME(): string | null;
    GLTF_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    CHUTE_INDEX(): number;
    POSITION_M(obj?: VAMVector3): VAMVector3 | null;
    DEPLOY_AXIS(obj?: VAMVector3): VAMVector3 | null;
    static startVAMChuteAnchor(builder: flatbuffers.Builder): void;
    static addAnchorId(builder: flatbuffers.Builder, ANCHOR_IDOffset: flatbuffers.Offset): void;
    static addPartId(builder: flatbuffers.Builder, PART_IDOffset: flatbuffers.Offset): void;
    static addGltfNodeName(builder: flatbuffers.Builder, GLTF_NODE_NAMEOffset: flatbuffers.Offset): void;
    static addChuteIndex(builder: flatbuffers.Builder, CHUTE_INDEX: number): void;
    static addPositionM(builder: flatbuffers.Builder, POSITION_MOffset: flatbuffers.Offset): void;
    static addDeployAxis(builder: flatbuffers.Builder, DEPLOY_AXISOffset: flatbuffers.Offset): void;
    static endVAMChuteAnchor(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VAMChuteAnchorT;
    unpackTo(_o: VAMChuteAnchorT): void;
}
export declare class VAMChuteAnchorT implements flatbuffers.IGeneratedObject {
    ANCHOR_ID: string | Uint8Array | null;
    PART_ID: string | Uint8Array | null;
    GLTF_NODE_NAME: string | Uint8Array | null;
    CHUTE_INDEX: number;
    POSITION_M: VAMVector3T | null;
    DEPLOY_AXIS: VAMVector3T | null;
    constructor(ANCHOR_ID?: string | Uint8Array | null, PART_ID?: string | Uint8Array | null, GLTF_NODE_NAME?: string | Uint8Array | null, CHUTE_INDEX?: number, POSITION_M?: VAMVector3T | null, DEPLOY_AXIS?: VAMVector3T | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMChuteAnchor.d.ts.map