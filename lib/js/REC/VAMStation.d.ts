import * as flatbuffers from 'flatbuffers';
import { VAMQuaternion, VAMQuaternionT } from './VAMQuaternion.js';
import { VAMVector3, VAMVector3T } from './VAMVector3.js';
/**
 * Interactive operator station on a 3D asset (seat, airlock hatch, lift control, telescope eyepiece).
 */
export declare class VAMStation implements flatbuffers.IUnpackableObject<VAMStationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMStation;
    static getRootAsVAMStation(bb: flatbuffers.ByteBuffer, obj?: VAMStation): VAMStation;
    static getSizePrefixedRootAsVAMStation(bb: flatbuffers.ByteBuffer, obj?: VAMStation): VAMStation;
    STATION_ID(): string;
    STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    KIND(): string | null;
    KIND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PART_ID(): string | null;
    PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    GLTF_NODE_NAME(): string | null;
    GLTF_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    POSITION_M(obj?: VAMVector3): VAMVector3 | null;
    ORIENTATION(obj?: VAMQuaternion): VAMQuaternion | null;
    INTERACT_RADIUS_M(): number;
    static startVAMStation(builder: flatbuffers.Builder): void;
    static addStationId(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KINDOffset: flatbuffers.Offset): void;
    static addPartId(builder: flatbuffers.Builder, PART_IDOffset: flatbuffers.Offset): void;
    static addGltfNodeName(builder: flatbuffers.Builder, GLTF_NODE_NAMEOffset: flatbuffers.Offset): void;
    static addPositionM(builder: flatbuffers.Builder, POSITION_MOffset: flatbuffers.Offset): void;
    static addOrientation(builder: flatbuffers.Builder, ORIENTATIONOffset: flatbuffers.Offset): void;
    static addInteractRadiusM(builder: flatbuffers.Builder, INTERACT_RADIUS_M: number): void;
    static endVAMStation(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VAMStationT;
    unpackTo(_o: VAMStationT): void;
}
export declare class VAMStationT implements flatbuffers.IGeneratedObject {
    STATION_ID: string | Uint8Array | null;
    KIND: string | Uint8Array | null;
    PART_ID: string | Uint8Array | null;
    GLTF_NODE_NAME: string | Uint8Array | null;
    POSITION_M: VAMVector3T | null;
    ORIENTATION: VAMQuaternionT | null;
    INTERACT_RADIUS_M: number;
    constructor(STATION_ID?: string | Uint8Array | null, KIND?: string | Uint8Array | null, PART_ID?: string | Uint8Array | null, GLTF_NODE_NAME?: string | Uint8Array | null, POSITION_M?: VAMVector3T | null, ORIENTATION?: VAMQuaternionT | null, INTERACT_RADIUS_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMStation.d.ts.map