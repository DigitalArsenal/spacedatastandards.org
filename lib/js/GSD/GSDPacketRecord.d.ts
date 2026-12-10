import * as flatbuffers from 'flatbuffers';
import { gsdPacketDisposition } from './gsdPacketDisposition.js';
import { gsdPacketKind } from './gsdPacketKind.js';
/**
 * One ground-segment packet delivery and processing record.
 */
export declare class GSDPacketRecord implements flatbuffers.IUnpackableObject<GSDPacketRecordT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GSDPacketRecord;
    static getRootAsGSDPacketRecord(bb: flatbuffers.ByteBuffer, obj?: GSDPacketRecord): GSDPacketRecord;
    static getSizePrefixedRootAsGSDPacketRecord(bb: flatbuffers.ByteBuffer, obj?: GSDPacketRecord): GSDPacketRecord;
    STATION_ID(): string | null;
    STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OBJECT_ID(): string | null;
    OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PACKET_KIND(): gsdPacketKind;
    DISPOSITION(): gsdPacketDisposition;
    MEASUREMENT_TIME_S(): number;
    RECEPTION_TIME_S(): number;
    PROCESSED_TIME_S(): number;
    LATENCY_S(): number;
    INNOVATION_NORM(): number;
    DETAIL(): string | null;
    DETAIL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startGSDPacketRecord(builder: flatbuffers.Builder): void;
    static addStationId(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset): void;
    static addObjectId(builder: flatbuffers.Builder, OBJECT_IDOffset: flatbuffers.Offset): void;
    static addPacketKind(builder: flatbuffers.Builder, PACKET_KIND: gsdPacketKind): void;
    static addDisposition(builder: flatbuffers.Builder, DISPOSITION: gsdPacketDisposition): void;
    static addMeasurementTimeS(builder: flatbuffers.Builder, MEASUREMENT_TIME_S: number): void;
    static addReceptionTimeS(builder: flatbuffers.Builder, RECEPTION_TIME_S: number): void;
    static addProcessedTimeS(builder: flatbuffers.Builder, PROCESSED_TIME_S: number): void;
    static addLatencyS(builder: flatbuffers.Builder, LATENCY_S: number): void;
    static addInnovationNorm(builder: flatbuffers.Builder, INNOVATION_NORM: number): void;
    static addDetail(builder: flatbuffers.Builder, DETAILOffset: flatbuffers.Offset): void;
    static endGSDPacketRecord(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGSDPacketRecord(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset, OBJECT_IDOffset: flatbuffers.Offset, PACKET_KIND: gsdPacketKind, DISPOSITION: gsdPacketDisposition, MEASUREMENT_TIME_S: number, RECEPTION_TIME_S: number, PROCESSED_TIME_S: number, LATENCY_S: number, INNOVATION_NORM: number, DETAILOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): GSDPacketRecordT;
    unpackTo(_o: GSDPacketRecordT): void;
}
export declare class GSDPacketRecordT implements flatbuffers.IGeneratedObject {
    STATION_ID: string | Uint8Array | null;
    OBJECT_ID: string | Uint8Array | null;
    PACKET_KIND: gsdPacketKind;
    DISPOSITION: gsdPacketDisposition;
    MEASUREMENT_TIME_S: number;
    RECEPTION_TIME_S: number;
    PROCESSED_TIME_S: number;
    LATENCY_S: number;
    INNOVATION_NORM: number;
    DETAIL: string | Uint8Array | null;
    constructor(STATION_ID?: string | Uint8Array | null, OBJECT_ID?: string | Uint8Array | null, PACKET_KIND?: gsdPacketKind, DISPOSITION?: gsdPacketDisposition, MEASUREMENT_TIME_S?: number, RECEPTION_TIME_S?: number, PROCESSED_TIME_S?: number, LATENCY_S?: number, INNOVATION_NORM?: number, DETAIL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GSDPacketRecord.d.ts.map