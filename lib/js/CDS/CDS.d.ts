import * as flatbuffers from 'flatbuffers';
import { CDSRequest, CDSRequestT } from './CDSRequest.js';
import { CDSResult, CDSResultT } from './CDSResult.js';
import { cdsEnvelopeKind } from './cdsEnvelopeKind.js';
export declare class CDS implements flatbuffers.IUnpackableObject<CDST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CDS;
    static getRootAsCDS(bb: flatbuffers.ByteBuffer, obj?: CDS): CDS;
    static getSizePrefixedRootAsCDS(bb: flatbuffers.ByteBuffer, obj?: CDS): CDS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    ENVELOPE_KIND(): cdsEnvelopeKind;
    REQUEST(obj?: CDSRequest): CDSRequest | null;
    RESULT(obj?: CDSResult): CDSResult | null;
    static startCDS(builder: flatbuffers.Builder): void;
    static addEnvelopeKind(builder: flatbuffers.Builder, ENVELOPE_KIND: cdsEnvelopeKind): void;
    static addRequest(builder: flatbuffers.Builder, REQUESTOffset: flatbuffers.Offset): void;
    static addResult(builder: flatbuffers.Builder, RESULTOffset: flatbuffers.Offset): void;
    static endCDS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCDSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCDSBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): CDST;
    unpackTo(_o: CDST): void;
}
export declare class CDST implements flatbuffers.IGeneratedObject {
    ENVELOPE_KIND: cdsEnvelopeKind;
    REQUEST: CDSRequestT | null;
    RESULT: CDSResultT | null;
    constructor(ENVELOPE_KIND?: cdsEnvelopeKind, REQUEST?: CDSRequestT | null, RESULT?: CDSResultT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CDS.d.ts.map