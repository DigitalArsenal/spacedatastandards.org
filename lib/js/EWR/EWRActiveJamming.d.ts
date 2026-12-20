import * as flatbuffers from 'flatbuffers';
import { JammingType } from './JammingType.js';
import { WaveformType } from './WaveformType.js';
/**
 * Structured active jamming assignment referencing an authoritative $RFE emitter.
 */
export declare class EWRActiveJamming implements flatbuffers.IUnpackableObject<EWRActiveJammingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EWRActiveJamming;
    static getRootAsEWRActiveJamming(bb: flatbuffers.ByteBuffer, obj?: EWRActiveJamming): EWRActiveJamming;
    static getSizePrefixedRootAsEWRActiveJamming(bb: flatbuffers.ByteBuffer, obj?: EWRActiveJamming): EWRActiveJamming;
    /**
     * Optional CID of the authoritative $RFE emitter record.
     */
    EMITTER_RFE_CID(): string | null;
    EMITTER_RFE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Target entity or satellite link identifier.
     */
    TARGET_ENTITY_ID(): string | null;
    TARGET_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Jamming technique.
     */
    TECHNIQUE(): JammingType;
    /**
     * Center frequency in MHz.
     */
    FREQUENCY_MHZ(): number;
    /**
     * Bandwidth in MHz.
     */
    BANDWIDTH_MHZ(): number;
    /**
     * Effective isotropic radiated power in dBW.
     */
    EIRP_DBW(): number;
    /**
     * Waveform modulation type.
     */
    WAVEFORM(): WaveformType;
    static startEWRActiveJamming(builder: flatbuffers.Builder): void;
    static addEmitterRfeCid(builder: flatbuffers.Builder, EMITTER_RFE_CIDOffset: flatbuffers.Offset): void;
    static addTargetEntityId(builder: flatbuffers.Builder, TARGET_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addTechnique(builder: flatbuffers.Builder, TECHNIQUE: JammingType): void;
    static addFrequencyMhz(builder: flatbuffers.Builder, FREQUENCY_MHZ: number): void;
    static addBandwidthMhz(builder: flatbuffers.Builder, BANDWIDTH_MHZ: number): void;
    static addEirpDbw(builder: flatbuffers.Builder, EIRP_DBW: number): void;
    static addWaveform(builder: flatbuffers.Builder, WAVEFORM: WaveformType): void;
    static endEWRActiveJamming(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEWRActiveJamming(builder: flatbuffers.Builder, EMITTER_RFE_CIDOffset: flatbuffers.Offset, TARGET_ENTITY_IDOffset: flatbuffers.Offset, TECHNIQUE: JammingType, FREQUENCY_MHZ: number, BANDWIDTH_MHZ: number, EIRP_DBW: number, WAVEFORM: WaveformType): flatbuffers.Offset;
    unpack(): EWRActiveJammingT;
    unpackTo(_o: EWRActiveJammingT): void;
}
export declare class EWRActiveJammingT implements flatbuffers.IGeneratedObject {
    EMITTER_RFE_CID: string | Uint8Array | null;
    TARGET_ENTITY_ID: string | Uint8Array | null;
    TECHNIQUE: JammingType;
    FREQUENCY_MHZ: number;
    BANDWIDTH_MHZ: number;
    EIRP_DBW: number;
    WAVEFORM: WaveformType;
    constructor(EMITTER_RFE_CID?: string | Uint8Array | null, TARGET_ENTITY_ID?: string | Uint8Array | null, TECHNIQUE?: JammingType, FREQUENCY_MHZ?: number, BANDWIDTH_MHZ?: number, EIRP_DBW?: number, WAVEFORM?: WaveformType);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EWRActiveJamming.d.ts.map