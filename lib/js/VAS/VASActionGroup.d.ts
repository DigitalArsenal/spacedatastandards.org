import * as flatbuffers from 'flatbuffers';
import { vasActionKind } from './vasActionKind.js';
/**
 * One flight-key action binding on the assembled vehicle.
 */
export declare class VASActionGroup implements flatbuffers.IUnpackableObject<VASActionGroupT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VASActionGroup;
    static getRootAsVASActionGroup(bb: flatbuffers.ByteBuffer, obj?: VASActionGroup): VASActionGroup;
    static getSizePrefixedRootAsVASActionGroup(bb: flatbuffers.ByteBuffer, obj?: VASActionGroup): VASActionGroup;
    GROUP_INDEX(): number;
    KEY_LABEL(): string | null;
    KEY_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ACTION_KIND(): vasActionKind;
    PART_INSTANCE_IDS(index: number): string;
    PART_INSTANCE_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    partInstanceIdsLength(): number;
    static startVASActionGroup(builder: flatbuffers.Builder): void;
    static addGroupIndex(builder: flatbuffers.Builder, GROUP_INDEX: number): void;
    static addKeyLabel(builder: flatbuffers.Builder, KEY_LABELOffset: flatbuffers.Offset): void;
    static addActionKind(builder: flatbuffers.Builder, ACTION_KIND: vasActionKind): void;
    static addPartInstanceIds(builder: flatbuffers.Builder, PART_INSTANCE_IDSOffset: flatbuffers.Offset): void;
    static createPartInstanceIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPartInstanceIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endVASActionGroup(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createVASActionGroup(builder: flatbuffers.Builder, GROUP_INDEX: number, KEY_LABELOffset: flatbuffers.Offset, ACTION_KIND: vasActionKind, PART_INSTANCE_IDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): VASActionGroupT;
    unpackTo(_o: VASActionGroupT): void;
}
export declare class VASActionGroupT implements flatbuffers.IGeneratedObject {
    GROUP_INDEX: number;
    KEY_LABEL: string | Uint8Array | null;
    ACTION_KIND: vasActionKind;
    PART_INSTANCE_IDS: (string)[];
    constructor(GROUP_INDEX?: number, KEY_LABEL?: string | Uint8Array | null, ACTION_KIND?: vasActionKind, PART_INSTANCE_IDS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VASActionGroup.d.ts.map