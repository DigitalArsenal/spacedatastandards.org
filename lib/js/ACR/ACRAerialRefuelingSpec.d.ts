import * as flatbuffers from 'flatbuffers';
import { acrRefuelingKind } from './acrRefuelingKind.js';
/**
 * What a tanker gives in flight.
 */
export declare class ACRAerialRefuelingSpec implements flatbuffers.IUnpackableObject<ACRAerialRefuelingSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACRAerialRefuelingSpec;
    static getRootAsACRAerialRefuelingSpec(bb: flatbuffers.ByteBuffer, obj?: ACRAerialRefuelingSpec): ACRAerialRefuelingSpec;
    static getSizePrefixedRootAsACRAerialRefuelingSpec(bb: flatbuffers.ByteBuffer, obj?: ACRAerialRefuelingSpec): ACRAerialRefuelingSpec;
    /**
     * How it passes fuel.
     */
    REFUELING_KIND(): acrRefuelingKind;
    /**
     * Most fuel it can give on one flight, kg. NaN means not stated.
     */
    MAX_FUEL_OFFLOAD_KG(): number;
    /**
     * Fuel it gives per minute, kg/min. NaN means not stated.
     */
    OFFLOAD_RATE_KG_MIN(): number;
    /**
     * Aircraft types it can refuel, as the source names them. Empty means not stated.
     */
    RECEIVER_COMPATIBILITY(index: number): string;
    RECEIVER_COMPATIBILITY(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    receiverCompatibilityLength(): number;
    /**
     * The tanker's own engine: its designation, or the identifier of its bill of materials.
     */
    PROPULSION_ENGINE_REF(): string | null;
    PROPULSION_ENGINE_REF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startACRAerialRefuelingSpec(builder: flatbuffers.Builder): void;
    static addRefuelingKind(builder: flatbuffers.Builder, REFUELING_KIND: acrRefuelingKind): void;
    static addMaxFuelOffloadKg(builder: flatbuffers.Builder, MAX_FUEL_OFFLOAD_KG: number): void;
    static addOffloadRateKgMin(builder: flatbuffers.Builder, OFFLOAD_RATE_KG_MIN: number): void;
    static addReceiverCompatibility(builder: flatbuffers.Builder, RECEIVER_COMPATIBILITYOffset: flatbuffers.Offset): void;
    static createReceiverCompatibilityVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReceiverCompatibilityVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPropulsionEngineRef(builder: flatbuffers.Builder, PROPULSION_ENGINE_REFOffset: flatbuffers.Offset): void;
    static endACRAerialRefuelingSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACRAerialRefuelingSpec(builder: flatbuffers.Builder, REFUELING_KIND: acrRefuelingKind, MAX_FUEL_OFFLOAD_KG: number, OFFLOAD_RATE_KG_MIN: number, RECEIVER_COMPATIBILITYOffset: flatbuffers.Offset, PROPULSION_ENGINE_REFOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ACRAerialRefuelingSpecT;
    unpackTo(_o: ACRAerialRefuelingSpecT): void;
}
export declare class ACRAerialRefuelingSpecT implements flatbuffers.IGeneratedObject {
    REFUELING_KIND: acrRefuelingKind;
    MAX_FUEL_OFFLOAD_KG: number;
    OFFLOAD_RATE_KG_MIN: number;
    RECEIVER_COMPATIBILITY: (string)[];
    PROPULSION_ENGINE_REF: string | Uint8Array | null;
    constructor(REFUELING_KIND?: acrRefuelingKind, MAX_FUEL_OFFLOAD_KG?: number, OFFLOAD_RATE_KG_MIN?: number, RECEIVER_COMPATIBILITY?: (string)[], PROPULSION_ENGINE_REF?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACRAerialRefuelingSpec.d.ts.map