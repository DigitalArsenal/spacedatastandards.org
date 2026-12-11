import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
import { ppeSourceKind } from './ppeSourceKind.js';
/**
 * A provenance boundary may occur inside a polynomial window.
 * Times are seconds from REFERENCE_EPOCH in TIME_SYSTEM. Intervals
 * are ordered, non-overlapping and half-open, including the final end.
 */
export declare class PPESourceInterval implements flatbuffers.IUnpackableObject<PPESourceIntervalT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PPESourceInterval;
    static getRootAsPPESourceInterval(bb: flatbuffers.ByteBuffer, obj?: PPESourceInterval): PPESourceInterval;
    static getSizePrefixedRootAsPPESourceInterval(bb: flatbuffers.ByteBuffer, obj?: PPESourceInterval): PPESourceInterval;
    /**
     * First covered instant.
     */
    START_SECONDS(): number;
    /**
     * Exclusive upper bound except at the end of the ephemeris.
     */
    STOP_SECONDS(): number;
    /**
     * How the underlying states were obtained.
     */
    KIND(): ppeSourceKind;
    /**
     * Provenance specific to this interval. If absent, use PPE.PROVENANCE.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * Raw CID of the archived source record, e.g. a $FIL containing a
     * reconstruction kernel. Its payload digest is PVN.SOURCE_SHA256.
     */
    SOURCE_RECORD_CID(): string | null;
    SOURCE_RECORD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPPESourceInterval(builder: flatbuffers.Builder): void;
    static addStartSeconds(builder: flatbuffers.Builder, START_SECONDS: number): void;
    static addStopSeconds(builder: flatbuffers.Builder, STOP_SECONDS: number): void;
    static addKind(builder: flatbuffers.Builder, KIND: ppeSourceKind): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addSourceRecordCid(builder: flatbuffers.Builder, SOURCE_RECORD_CIDOffset: flatbuffers.Offset): void;
    static endPPESourceInterval(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PPESourceIntervalT;
    unpackTo(_o: PPESourceIntervalT): void;
}
export declare class PPESourceIntervalT implements flatbuffers.IGeneratedObject {
    START_SECONDS: number;
    STOP_SECONDS: number;
    KIND: ppeSourceKind;
    PROVENANCE: PVNT | null;
    SOURCE_RECORD_CID: string | Uint8Array | null;
    constructor(START_SECONDS?: number, STOP_SECONDS?: number, KIND?: ppeSourceKind, PROVENANCE?: PVNT | null, SOURCE_RECORD_CID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PPESourceInterval.d.ts.map