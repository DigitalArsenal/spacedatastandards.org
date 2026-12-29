import * as flatbuffers from 'flatbuffers';
import { VAMVector3, VAMVector3T } from './VAMVector3.js';
/**
 * Articulated landing-leg pivot anchor on a 3D booster or lander model.
 */
export declare class VAMLegPivot implements flatbuffers.IUnpackableObject<VAMLegPivotT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMLegPivot;
    static getRootAsVAMLegPivot(bb: flatbuffers.ByteBuffer, obj?: VAMLegPivot): VAMLegPivot;
    static getSizePrefixedRootAsVAMLegPivot(bb: flatbuffers.ByteBuffer, obj?: VAMLegPivot): VAMLegPivot;
    LEG_ID(): string;
    LEG_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PART_ID(): string | null;
    PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    GLTF_NODE_NAME(): string | null;
    GLTF_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LEG_INDEX(): number;
    POSITION_M(obj?: VAMVector3): VAMVector3 | null;
    HINGE_AXIS(obj?: VAMVector3): VAMVector3 | null;
    STOW_ANGLE_RAD(): number;
    static startVAMLegPivot(builder: flatbuffers.Builder): void;
    static addLegId(builder: flatbuffers.Builder, LEG_IDOffset: flatbuffers.Offset): void;
    static addPartId(builder: flatbuffers.Builder, PART_IDOffset: flatbuffers.Offset): void;
    static addGltfNodeName(builder: flatbuffers.Builder, GLTF_NODE_NAMEOffset: flatbuffers.Offset): void;
    static addLegIndex(builder: flatbuffers.Builder, LEG_INDEX: number): void;
    static addPositionM(builder: flatbuffers.Builder, POSITION_MOffset: flatbuffers.Offset): void;
    static addHingeAxis(builder: flatbuffers.Builder, HINGE_AXISOffset: flatbuffers.Offset): void;
    static addStowAngleRad(builder: flatbuffers.Builder, STOW_ANGLE_RAD: number): void;
    static endVAMLegPivot(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VAMLegPivotT;
    unpackTo(_o: VAMLegPivotT): void;
}
export declare class VAMLegPivotT implements flatbuffers.IGeneratedObject {
    LEG_ID: string | Uint8Array | null;
    PART_ID: string | Uint8Array | null;
    GLTF_NODE_NAME: string | Uint8Array | null;
    LEG_INDEX: number;
    POSITION_M: VAMVector3T | null;
    HINGE_AXIS: VAMVector3T | null;
    STOW_ANGLE_RAD: number;
    constructor(LEG_ID?: string | Uint8Array | null, PART_ID?: string | Uint8Array | null, GLTF_NODE_NAME?: string | Uint8Array | null, LEG_INDEX?: number, POSITION_M?: VAMVector3T | null, HINGE_AXIS?: VAMVector3T | null, STOW_ANGLE_RAD?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMLegPivot.d.ts.map