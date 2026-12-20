import * as flatbuffers from 'flatbuffers';
import { plnDegradationKind } from './plnDegradationKind.js';
/**
 * One change that degrades the scenario. A result names the degradations applied together in
 * $MSR.DEGRADATION_IDS, so one case serves the plan and every variant alike.
 */
export declare class PLNDegradation implements flatbuffers.IUnpackableObject<PLNDegradationT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PLNDegradation;
    static getRootAsPLNDegradation(bb: flatbuffers.ByteBuffer, obj?: PLNDegradation): PLNDegradation;
    static getSizePrefixedRootAsPLNDegradation(bb: flatbuffers.ByteBuffer, obj?: PLNDegradation): PLNDegradation;
    /**
     * Unique within the plan; $MSR.DEGRADATION_IDS refers to it.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Name as the plan gives it, such as "Loss of the highest WGS satellite".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    KIND(): plnDegradationKind;
    /**
     * The entity, $SIT site or link removed.
     */
    TARGET_ID(): string | null;
    TARGET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The catalog object removed. 0: none.
     */
    NORAD_CAT_ID(): number;
    /**
     * The record that describes what is added: its three-letter SDS code without the dollar sign,
     * such as "RFE" or "WXF", and its CID.
     */
    RECORD_STANDARD(): string | null;
    RECORD_STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    RECORD_CID(): string | null;
    RECORD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPLNDegradation(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: plnDegradationKind): void;
    static addTargetId(builder: flatbuffers.Builder, TARGET_IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addRecordStandard(builder: flatbuffers.Builder, RECORD_STANDARDOffset: flatbuffers.Offset): void;
    static addRecordCid(builder: flatbuffers.Builder, RECORD_CIDOffset: flatbuffers.Offset): void;
    static endPLNDegradation(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPLNDegradation(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, NAMEOffset: flatbuffers.Offset, KIND: plnDegradationKind, TARGET_IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, RECORD_STANDARDOffset: flatbuffers.Offset, RECORD_CIDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PLNDegradationT;
    unpackTo(_o: PLNDegradationT): void;
}
export declare class PLNDegradationT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    KIND: plnDegradationKind;
    TARGET_ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    RECORD_STANDARD: string | Uint8Array | null;
    RECORD_CID: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, KIND?: plnDegradationKind, TARGET_ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, RECORD_STANDARD?: string | Uint8Array | null, RECORD_CID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PLNDegradation.d.ts.map