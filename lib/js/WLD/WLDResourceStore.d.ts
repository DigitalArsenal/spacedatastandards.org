import * as flatbuffers from 'flatbuffers';
/**
 * One consumable resource store (propellant, battery energy, O2, water, CO2).
 */
export declare class WLDResourceStore implements flatbuffers.IUnpackableObject<WLDResourceStoreT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WLDResourceStore;
    static getRootAsWLDResourceStore(bb: flatbuffers.ByteBuffer, obj?: WLDResourceStore): WLDResourceStore;
    static getSizePrefixedRootAsWLDResourceStore(bb: flatbuffers.ByteBuffer, obj?: WLDResourceStore): WLDResourceStore;
    RESOURCE_KEY(): string;
    RESOURCE_KEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    QUANTITY(): number;
    CAPACITY(): number;
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    NET_RATE_PER_S(): number;
    static startWLDResourceStore(builder: flatbuffers.Builder): void;
    static addResourceKey(builder: flatbuffers.Builder, RESOURCE_KEYOffset: flatbuffers.Offset): void;
    static addQuantity(builder: flatbuffers.Builder, QUANTITY: number): void;
    static addCapacity(builder: flatbuffers.Builder, CAPACITY: number): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addNetRatePerS(builder: flatbuffers.Builder, NET_RATE_PER_S: number): void;
    static endWLDResourceStore(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWLDResourceStore(builder: flatbuffers.Builder, RESOURCE_KEYOffset: flatbuffers.Offset, QUANTITY: number, CAPACITY: number, UNITSOffset: flatbuffers.Offset, NET_RATE_PER_S: number): flatbuffers.Offset;
    unpack(): WLDResourceStoreT;
    unpackTo(_o: WLDResourceStoreT): void;
}
export declare class WLDResourceStoreT implements flatbuffers.IGeneratedObject {
    RESOURCE_KEY: string | Uint8Array | null;
    QUANTITY: number;
    CAPACITY: number;
    UNITS: string | Uint8Array | null;
    NET_RATE_PER_S: number;
    constructor(RESOURCE_KEY?: string | Uint8Array | null, QUANTITY?: number, CAPACITY?: number, UNITS?: string | Uint8Array | null, NET_RATE_PER_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WLDResourceStore.d.ts.map