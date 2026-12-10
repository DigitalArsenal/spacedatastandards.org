import * as flatbuffers from 'flatbuffers';
import { GSDObjectKnowledge, GSDObjectKnowledgeT } from './GSDObjectKnowledge.js';
import { GSDOutageWindow, GSDOutageWindowT } from './GSDOutageWindow.js';
import { GSDPacketRecord, GSDPacketRecordT } from './GSDPacketRecord.js';
import { gsdEnvelopeKind } from './gsdEnvelopeKind.js';
/**
 * Ground-Segment Operator-Knowledge record.
 */
export declare class GSD implements flatbuffers.IUnpackableObject<GSDT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GSD;
    static getRootAsGSD(bb: flatbuffers.ByteBuffer, obj?: GSD): GSD;
    static getSizePrefixedRootAsGSD(bb: flatbuffers.ByteBuffer, obj?: GSD): GSD;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    SIMULATION_ID(): string | null;
    SIMULATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ENVELOPE_KIND(): gsdEnvelopeKind;
    CADENCE_S(): number;
    LATENCY_S(): number;
    STALE_AFTER_S(): number;
    PREDICTION_STEP_S(): number;
    CURRENT_TIME_S(): number;
    ACCEPTED_PACKET_COUNT(): number;
    REJECTED_PACKET_COUNT(): number;
    ERROR_CODE(): string | null;
    ERROR_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ERROR_MESSAGE(): string | null;
    ERROR_MESSAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OUTAGES(index: number, obj?: GSDOutageWindow): GSDOutageWindow | null;
    outagesLength(): number;
    PACKETS(index: number, obj?: GSDPacketRecord): GSDPacketRecord | null;
    packetsLength(): number;
    OBJECT_KNOWLEDGE(index: number, obj?: GSDObjectKnowledge): GSDObjectKnowledge | null;
    objectKnowledgeLength(): number;
    static startGSD(builder: flatbuffers.Builder): void;
    static addSimulationId(builder: flatbuffers.Builder, SIMULATION_IDOffset: flatbuffers.Offset): void;
    static addEnvelopeKind(builder: flatbuffers.Builder, ENVELOPE_KIND: gsdEnvelopeKind): void;
    static addCadenceS(builder: flatbuffers.Builder, CADENCE_S: number): void;
    static addLatencyS(builder: flatbuffers.Builder, LATENCY_S: number): void;
    static addStaleAfterS(builder: flatbuffers.Builder, STALE_AFTER_S: number): void;
    static addPredictionStepS(builder: flatbuffers.Builder, PREDICTION_STEP_S: number): void;
    static addCurrentTimeS(builder: flatbuffers.Builder, CURRENT_TIME_S: number): void;
    static addAcceptedPacketCount(builder: flatbuffers.Builder, ACCEPTED_PACKET_COUNT: number): void;
    static addRejectedPacketCount(builder: flatbuffers.Builder, REJECTED_PACKET_COUNT: number): void;
    static addErrorCode(builder: flatbuffers.Builder, ERROR_CODEOffset: flatbuffers.Offset): void;
    static addErrorMessage(builder: flatbuffers.Builder, ERROR_MESSAGEOffset: flatbuffers.Offset): void;
    static addOutages(builder: flatbuffers.Builder, OUTAGESOffset: flatbuffers.Offset): void;
    static createOutagesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startOutagesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPackets(builder: flatbuffers.Builder, PACKETSOffset: flatbuffers.Offset): void;
    static createPacketsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPacketsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addObjectKnowledge(builder: flatbuffers.Builder, OBJECT_KNOWLEDGEOffset: flatbuffers.Offset): void;
    static createObjectKnowledgeVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startObjectKnowledgeVector(builder: flatbuffers.Builder, numElems: number): void;
    static endGSD(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishGSDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedGSDBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createGSD(builder: flatbuffers.Builder, SIMULATION_IDOffset: flatbuffers.Offset, ENVELOPE_KIND: gsdEnvelopeKind, CADENCE_S: number, LATENCY_S: number, STALE_AFTER_S: number, PREDICTION_STEP_S: number, CURRENT_TIME_S: number, ACCEPTED_PACKET_COUNT: number, REJECTED_PACKET_COUNT: number, ERROR_CODEOffset: flatbuffers.Offset, ERROR_MESSAGEOffset: flatbuffers.Offset, OUTAGESOffset: flatbuffers.Offset, PACKETSOffset: flatbuffers.Offset, OBJECT_KNOWLEDGEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GSDT;
    unpackTo(_o: GSDT): void;
}
export declare class GSDT implements flatbuffers.IGeneratedObject {
    SIMULATION_ID: string | Uint8Array | null;
    ENVELOPE_KIND: gsdEnvelopeKind;
    CADENCE_S: number;
    LATENCY_S: number;
    STALE_AFTER_S: number;
    PREDICTION_STEP_S: number;
    CURRENT_TIME_S: number;
    ACCEPTED_PACKET_COUNT: number;
    REJECTED_PACKET_COUNT: number;
    ERROR_CODE: string | Uint8Array | null;
    ERROR_MESSAGE: string | Uint8Array | null;
    OUTAGES: (GSDOutageWindowT)[];
    PACKETS: (GSDPacketRecordT)[];
    OBJECT_KNOWLEDGE: (GSDObjectKnowledgeT)[];
    constructor(SIMULATION_ID?: string | Uint8Array | null, ENVELOPE_KIND?: gsdEnvelopeKind, CADENCE_S?: number, LATENCY_S?: number, STALE_AFTER_S?: number, PREDICTION_STEP_S?: number, CURRENT_TIME_S?: number, ACCEPTED_PACKET_COUNT?: number, REJECTED_PACKET_COUNT?: number, ERROR_CODE?: string | Uint8Array | null, ERROR_MESSAGE?: string | Uint8Array | null, OUTAGES?: (GSDOutageWindowT)[], PACKETS?: (GSDPacketRecordT)[], OBJECT_KNOWLEDGE?: (GSDObjectKnowledgeT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GSD.d.ts.map