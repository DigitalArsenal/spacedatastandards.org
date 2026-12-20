import * as flatbuffers from 'flatbuffers';
import { plnChangeKind } from './plnChangeKind.js';
/**
 * One change a course of action makes to the scenario it is measured in.
 */
export declare class PLNVariantChange implements flatbuffers.IUnpackableObject<PLNVariantChangeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLNVariantChange;
    static getRootAsPLNVariantChange(bb: flatbuffers.ByteBuffer, obj?: PLNVariantChange): PLNVariantChange;
    static getSizePrefixedRootAsPLNVariantChange(bb: flatbuffers.ByteBuffer, obj?: PLNVariantChange): PLNVariantChange;
    KIND(): plnChangeKind;
    /**
     * PLNTask.ID of the task whose set an entity change applies to. Empty: every task of the plan.
     */
    TASK_ID(): string | null;
    TASK_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The entity, $SIT site or link added or taken out.
     */
    TARGET_ID(): string | null;
    TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The catalog object added or taken out. 0: none.
     */
    NORAD_CAT_ID(): number;
    /**
     * The record that describes what is added: its three-letter SDS code without the dollar sign,
     * such as "OMM" or "SIT", and its CID.
     */
    RECORD_STANDARD(): string | null;
    RECORD_STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    RECORD_CID(): string | null;
    RECORD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The change as the planner words it.
     */
    NOTE(): string | null;
    NOTE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPLNVariantChange(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: plnChangeKind): void;
    static addTaskId(builder: flatbuffers.Builder, TASK_IDOffset: flatbuffers.Offset): void;
    static addTargetId(builder: flatbuffers.Builder, TARGET_IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addRecordStandard(builder: flatbuffers.Builder, RECORD_STANDARDOffset: flatbuffers.Offset): void;
    static addRecordCid(builder: flatbuffers.Builder, RECORD_CIDOffset: flatbuffers.Offset): void;
    static addNote(builder: flatbuffers.Builder, NOTEOffset: flatbuffers.Offset): void;
    static endPLNVariantChange(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPLNVariantChange(builder: flatbuffers.Builder, KIND: plnChangeKind, TASK_IDOffset: flatbuffers.Offset, TARGET_IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, RECORD_STANDARDOffset: flatbuffers.Offset, RECORD_CIDOffset: flatbuffers.Offset, NOTEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PLNVariantChangeT;
    unpackTo(_o: PLNVariantChangeT): void;
}
export declare class PLNVariantChangeT implements flatbuffers.IGeneratedObject {
    KIND: plnChangeKind;
    TASK_ID: string | Uint8Array | null;
    TARGET_ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    RECORD_STANDARD: string | Uint8Array | null;
    RECORD_CID: string | Uint8Array | null;
    NOTE: string | Uint8Array | null;
    constructor(KIND?: plnChangeKind, TASK_ID?: string | Uint8Array | null, TARGET_ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, RECORD_STANDARD?: string | Uint8Array | null, RECORD_CID?: string | Uint8Array | null, NOTE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLNVariantChange.d.ts.map