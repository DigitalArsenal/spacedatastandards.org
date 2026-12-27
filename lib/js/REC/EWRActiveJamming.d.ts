import * as flatbuffers from 'flatbuffers';
import { JammingType } from './JammingType.js';
import { WaveformType } from './WaveformType.js';
import { ewrDeploymentKind } from './ewrDeploymentKind.js';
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
    /**
     * Target frequency bands in MHz (e.g. "2400-2483.5", "5150-5250", "5725-5875", "1575.42").
     */
    TARGET_FREQUENCY_BANDS_MHZ(index: number): string;
    TARGET_FREQUENCY_BANDS_MHZ(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    targetFrequencyBandsMhzLength(): number;
    /**
     * Deployment class of the jamming or PNT-disruption effector.
     */
    DEPLOYMENT_CLASS(): ewrDeploymentKind;
    /**
     * Directional antenna 3-dB beamwidth, degrees. NaN when omnidirectional or not stated.
     */
    BEAMWIDTH_DEG(): number;
    /**
     * Nominal minimum effective range, m. NaN when not stated.
     */
    EFFECTIVE_RANGE_MIN_M(): number;
    /**
     * Nominal maximum effective range, m. NaN when not stated.
     */
    EFFECTIVE_RANGE_MAX_M(): number;
    static startEWRActiveJamming(builder: flatbuffers.Builder): void;
    static addEmitterRfeCid(builder: flatbuffers.Builder, EMITTER_RFE_CIDOffset: flatbuffers.Offset): void;
    static addTargetEntityId(builder: flatbuffers.Builder, TARGET_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addTechnique(builder: flatbuffers.Builder, TECHNIQUE: JammingType): void;
    static addFrequencyMhz(builder: flatbuffers.Builder, FREQUENCY_MHZ: number): void;
    static addBandwidthMhz(builder: flatbuffers.Builder, BANDWIDTH_MHZ: number): void;
    static addEirpDbw(builder: flatbuffers.Builder, EIRP_DBW: number): void;
    static addWaveform(builder: flatbuffers.Builder, WAVEFORM: WaveformType): void;
    static addTargetFrequencyBandsMhz(builder: flatbuffers.Builder, TARGET_FREQUENCY_BANDS_MHZOffset: flatbuffers.Offset): void;
    static createTargetFrequencyBandsMhzVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTargetFrequencyBandsMhzVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDeploymentClass(builder: flatbuffers.Builder, DEPLOYMENT_CLASS: ewrDeploymentKind): void;
    static addBeamwidthDeg(builder: flatbuffers.Builder, BEAMWIDTH_DEG: number): void;
    static addEffectiveRangeMinM(builder: flatbuffers.Builder, EFFECTIVE_RANGE_MIN_M: number): void;
    static addEffectiveRangeMaxM(builder: flatbuffers.Builder, EFFECTIVE_RANGE_MAX_M: number): void;
    static endEWRActiveJamming(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEWRActiveJamming(builder: flatbuffers.Builder, EMITTER_RFE_CIDOffset: flatbuffers.Offset, TARGET_ENTITY_IDOffset: flatbuffers.Offset, TECHNIQUE: JammingType, FREQUENCY_MHZ: number, BANDWIDTH_MHZ: number, EIRP_DBW: number, WAVEFORM: WaveformType, TARGET_FREQUENCY_BANDS_MHZOffset: flatbuffers.Offset, DEPLOYMENT_CLASS: ewrDeploymentKind, BEAMWIDTH_DEG: number, EFFECTIVE_RANGE_MIN_M: number, EFFECTIVE_RANGE_MAX_M: number): flatbuffers.Offset;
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
    TARGET_FREQUENCY_BANDS_MHZ: (string)[];
    DEPLOYMENT_CLASS: ewrDeploymentKind;
    BEAMWIDTH_DEG: number;
    EFFECTIVE_RANGE_MIN_M: number;
    EFFECTIVE_RANGE_MAX_M: number;
    constructor(EMITTER_RFE_CID?: string | Uint8Array | null, TARGET_ENTITY_ID?: string | Uint8Array | null, TECHNIQUE?: JammingType, FREQUENCY_MHZ?: number, BANDWIDTH_MHZ?: number, EIRP_DBW?: number, WAVEFORM?: WaveformType, TARGET_FREQUENCY_BANDS_MHZ?: (string)[], DEPLOYMENT_CLASS?: ewrDeploymentKind, BEAMWIDTH_DEG?: number, EFFECTIVE_RANGE_MIN_M?: number, EFFECTIVE_RANGE_MAX_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EWRActiveJamming.d.ts.map