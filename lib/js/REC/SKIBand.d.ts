import * as flatbuffers from 'flatbuffers';
/**
 * Pixel values of one spectral band of a picture
 */
export declare class SKIBand implements flatbuffers.IUnpackableObject<SKIBandT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SKIBand;
    static getRootAsSKIBand(bb: flatbuffers.ByteBuffer, obj?: SKIBand): SKIBand;
    static getSizePrefixedRootAsSKIBand(bb: flatbuffers.ByteBuffer, obj?: SKIBand): SKIBand;
    /**
     * Center wavelength (micrometers)
     */
    WAVELENGTH_UM(): number;
    /**
     * Full width of the band (micrometers), 0 when not stated
     */
    BANDWIDTH_UM(): number;
    /**
     * What a value times SCALE_FACTOR is, such as Radiance at the sensor
     */
    QUANTITY(): string | null;
    QUANTITY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Units of a value times SCALE_FACTOR, such as W m-2 sr-1 um-1
     */
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Multiplies every value
     */
    SCALE_FACTOR(): number;
    /**
     * FRAME_WIDTH_PIXELS x FRAME_HEIGHT_PIXELS values, row by row from the top of the frame, each row from the left
     */
    VALUES(index: number): number | null;
    valuesLength(): number;
    valuesArray(): Uint16Array | null;
    static startSKIBand(builder: flatbuffers.Builder): void;
    static addWavelengthUm(builder: flatbuffers.Builder, WAVELENGTH_UM: number): void;
    static addBandwidthUm(builder: flatbuffers.Builder, BANDWIDTH_UM: number): void;
    static addQuantity(builder: flatbuffers.Builder, QUANTITYOffset: flatbuffers.Offset): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addScaleFactor(builder: flatbuffers.Builder, SCALE_FACTOR: number): void;
    static addValues(builder: flatbuffers.Builder, VALUESOffset: flatbuffers.Offset): void;
    static createValuesVector(builder: flatbuffers.Builder, data: number[] | Uint16Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createValuesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startValuesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endSKIBand(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSKIBand(builder: flatbuffers.Builder, WAVELENGTH_UM: number, BANDWIDTH_UM: number, QUANTITYOffset: flatbuffers.Offset, UNITSOffset: flatbuffers.Offset, SCALE_FACTOR: number, VALUESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SKIBandT;
    unpackTo(_o: SKIBandT): void;
}
export declare class SKIBandT implements flatbuffers.IGeneratedObject {
    WAVELENGTH_UM: number;
    BANDWIDTH_UM: number;
    QUANTITY: string | Uint8Array | null;
    UNITS: string | Uint8Array | null;
    SCALE_FACTOR: number;
    VALUES: (number)[];
    constructor(WAVELENGTH_UM?: number, BANDWIDTH_UM?: number, QUANTITY?: string | Uint8Array | null, UNITS?: string | Uint8Array | null, SCALE_FACTOR?: number, VALUES?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SKIBand.d.ts.map