import * as flatbuffers from 'flatbuffers';
/**
 * Equipment Bay
 */
export declare class ROCEquipmentBay implements flatbuffers.IUnpackableObject<ROCEquipmentBayT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ROCEquipmentBay;
    static getRootAsROCEquipmentBay(bb: flatbuffers.ByteBuffer, obj?: ROCEquipmentBay): ROCEquipmentBay;
    static getSizePrefixedRootAsROCEquipmentBay(bb: flatbuffers.ByteBuffer, obj?: ROCEquipmentBay): ROCEquipmentBay;
    /**
     * Name of the bay, as its maker names it.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Mass, kg. NaN: not stated.
     */
    MASS_KG(): number;
    /**
     * Height, m. NaN: not stated.
     */
    HEIGHT_M(): number;
    /**
     * Outer diameter, m. NaN: not stated.
     */
    DIAMETER_M(): number;
    /**
     * What the bay carries.
     */
    AVIONICS_NOTES(): string | null;
    AVIONICS_NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startROCEquipmentBay(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addHeightM(builder: flatbuffers.Builder, HEIGHT_M: number): void;
    static addDiameterM(builder: flatbuffers.Builder, DIAMETER_M: number): void;
    static addAvionicsNotes(builder: flatbuffers.Builder, AVIONICS_NOTESOffset: flatbuffers.Offset): void;
    static endROCEquipmentBay(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createROCEquipmentBay(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, MASS_KG: number, HEIGHT_M: number, DIAMETER_M: number, AVIONICS_NOTESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ROCEquipmentBayT;
    unpackTo(_o: ROCEquipmentBayT): void;
}
export declare class ROCEquipmentBayT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    MASS_KG: number;
    HEIGHT_M: number;
    DIAMETER_M: number;
    AVIONICS_NOTES: string | Uint8Array | null;
    constructor(NAME?: string | Uint8Array | null, MASS_KG?: number, HEIGHT_M?: number, DIAMETER_M?: number, AVIONICS_NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ROCEquipmentBay.d.ts.map