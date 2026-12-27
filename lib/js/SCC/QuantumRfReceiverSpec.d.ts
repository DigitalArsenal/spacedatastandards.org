import * as flatbuffers from 'flatbuffers';
import { QuantumRfTransducerKind } from './QuantumRfTransducerKind.js';
/**
 * A receiver that measures the radio field itself by a quantum effect, without an antenna tuned to
 * a band. NaN means not stated.
 */
export declare class QuantumRfReceiverSpec implements flatbuffers.IUnpackableObject<QuantumRfReceiverSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): QuantumRfReceiverSpec;
    static getRootAsQuantumRfReceiverSpec(bb: flatbuffers.ByteBuffer, obj?: QuantumRfReceiverSpec): QuantumRfReceiverSpec;
    static getSizePrefixedRootAsQuantumRfReceiverSpec(bb: flatbuffers.ByteBuffer, obj?: QuantumRfReceiverSpec): QuantumRfReceiverSpec;
    /**
     * What turns the field into a signal
     */
    TRANSDUCER_KIND(): QuantumRfTransducerKind;
    /**
     * Atom, as element and mass number, e.g. "Cs-133" or "Rb-87"
     */
    ATOMIC_SPECIES(): string | null;
    ATOMIC_SPECIES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * How the atoms are read, as the source names it, e.g. "EIT_AUTLER_TOWNES" or
     * "SUPERHETERODYNE_OPTICAL"
     */
    INTERROGATION_METHOD(): string | null;
    INTERROGATION_METHOD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lowest frequency it can be tuned to, Hz. SENArrayGeometry has MHz
     */
    MIN_FREQ_HZ(): number;
    /**
     * Highest frequency it can be tuned to, Hz
     */
    MAX_FREQ_HZ(): number;
    /**
     * Weakest electric field it detects, microvolts per meter in a bandwidth of 1 Hz: uV/(m Hz^0.5)
     */
    FIELD_SENSITIVITY_UV_M_RT_HZ(): number;
    /**
     * True when it makes an image of the field across its cell or cells. False means it does not, or
     * not stated
     */
    RF_IMAGING_CAPABLE(): boolean;
    static startQuantumRfReceiverSpec(builder: flatbuffers.Builder): void;
    static addTransducerKind(builder: flatbuffers.Builder, TRANSDUCER_KIND: QuantumRfTransducerKind): void;
    static addAtomicSpecies(builder: flatbuffers.Builder, ATOMIC_SPECIESOffset: flatbuffers.Offset): void;
    static addInterrogationMethod(builder: flatbuffers.Builder, INTERROGATION_METHODOffset: flatbuffers.Offset): void;
    static addMinFreqHz(builder: flatbuffers.Builder, MIN_FREQ_HZ: number): void;
    static addMaxFreqHz(builder: flatbuffers.Builder, MAX_FREQ_HZ: number): void;
    static addFieldSensitivityUvMRtHz(builder: flatbuffers.Builder, FIELD_SENSITIVITY_UV_M_RT_HZ: number): void;
    static addRfImagingCapable(builder: flatbuffers.Builder, RF_IMAGING_CAPABLE: boolean): void;
    static endQuantumRfReceiverSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createQuantumRfReceiverSpec(builder: flatbuffers.Builder, TRANSDUCER_KIND: QuantumRfTransducerKind, ATOMIC_SPECIESOffset: flatbuffers.Offset, INTERROGATION_METHODOffset: flatbuffers.Offset, MIN_FREQ_HZ: number, MAX_FREQ_HZ: number, FIELD_SENSITIVITY_UV_M_RT_HZ: number, RF_IMAGING_CAPABLE: boolean): flatbuffers.Offset;
    unpack(): QuantumRfReceiverSpecT;
    unpackTo(_o: QuantumRfReceiverSpecT): void;
}
export declare class QuantumRfReceiverSpecT implements flatbuffers.IGeneratedObject {
    TRANSDUCER_KIND: QuantumRfTransducerKind;
    ATOMIC_SPECIES: string | Uint8Array | null;
    INTERROGATION_METHOD: string | Uint8Array | null;
    MIN_FREQ_HZ: number;
    MAX_FREQ_HZ: number;
    FIELD_SENSITIVITY_UV_M_RT_HZ: number;
    RF_IMAGING_CAPABLE: boolean;
    constructor(TRANSDUCER_KIND?: QuantumRfTransducerKind, ATOMIC_SPECIES?: string | Uint8Array | null, INTERROGATION_METHOD?: string | Uint8Array | null, MIN_FREQ_HZ?: number, MAX_FREQ_HZ?: number, FIELD_SENSITIVITY_UV_M_RT_HZ?: number, RF_IMAGING_CAPABLE?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=QuantumRfReceiverSpec.d.ts.map