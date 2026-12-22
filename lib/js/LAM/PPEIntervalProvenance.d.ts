import * as flatbuffers from 'flatbuffers';
import { PPEInputLink, PPEInputLinkT } from './PPEInputLink.js';
import { PVN, PVNT } from './PVN.js';
import { ppeIntervalSourceKind } from './ppeIntervalSourceKind.js';
/**
 * Typed trajectory source provenance for one UTC interval of a `$PPE` message.
 * Intervals should be ordered chronologically by START_TIME and document every
 * reconstruction, gap-fill, observation, interpolation, and modeled span.
 */
export declare class PPEIntervalProvenance implements flatbuffers.IUnpackableObject<PPEIntervalProvenanceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PPEIntervalProvenance;
    static getRootAsPPEIntervalProvenance(bb: flatbuffers.ByteBuffer, obj?: PPEIntervalProvenance): PPEIntervalProvenance;
    static getSizePrefixedRootAsPPEIntervalProvenance(bb: flatbuffers.ByteBuffer, obj?: PPEIntervalProvenance): PPEIntervalProvenance;
    /**
     * Stable identifier for this interval within the `$PPE`.
     */
    INTERVAL_ID(): string | null;
    INTERVAL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Classification of how states in this interval were produced.
     */
    SOURCE_KIND(): ppeIntervalSourceKind;
    /**
     * Inclusive start epoch of this provenance interval (ISO-8601 UTC).
     */
    START_TIME(): string;
    START_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Inclusive stop epoch of this provenance interval (ISO-8601 UTC).
     */
    STOP_TIME(): string;
    STOP_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Product provenance (`$PVN`) governing this interval's source, originator,
     * provider, license class, and retrieval receipts.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * Immutable content-addressed links to the exact input records used for
     * record-level replay of this interval.
     */
    INPUT_LINKS(index: number, obj?: PPEInputLink): PPEInputLink | null;
    inputLinksLength(): number;
    /**
     * Human-readable description of the reconstruction, fill, interpolation, or
     * propagation method applied over this interval.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPPEIntervalProvenance(builder: flatbuffers.Builder): void;
    static addIntervalId(builder: flatbuffers.Builder, INTERVAL_IDOffset: flatbuffers.Offset): void;
    static addSourceKind(builder: flatbuffers.Builder, SOURCE_KIND: ppeIntervalSourceKind): void;
    static addStartTime(builder: flatbuffers.Builder, START_TIMEOffset: flatbuffers.Offset): void;
    static addStopTime(builder: flatbuffers.Builder, STOP_TIMEOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addInputLinks(builder: flatbuffers.Builder, INPUT_LINKSOffset: flatbuffers.Offset): void;
    static createInputLinksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInputLinksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static endPPEIntervalProvenance(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PPEIntervalProvenanceT;
    unpackTo(_o: PPEIntervalProvenanceT): void;
}
export declare class PPEIntervalProvenanceT implements flatbuffers.IGeneratedObject {
    INTERVAL_ID: string | Uint8Array | null;
    SOURCE_KIND: ppeIntervalSourceKind;
    START_TIME: string | Uint8Array | null;
    STOP_TIME: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    INPUT_LINKS: (PPEInputLinkT)[];
    DESCRIPTION: string | Uint8Array | null;
    constructor(INTERVAL_ID?: string | Uint8Array | null, SOURCE_KIND?: ppeIntervalSourceKind, START_TIME?: string | Uint8Array | null, STOP_TIME?: string | Uint8Array | null, PROVENANCE?: PVNT | null, INPUT_LINKS?: (PPEInputLinkT)[], DESCRIPTION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PPEIntervalProvenance.d.ts.map