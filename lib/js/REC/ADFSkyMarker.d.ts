import * as flatbuffers from 'flatbuffers';
/**
 * Sky-coordinate marker for sky-map, cutout, or unlinked-detection finding viewers.
 */
export declare class ADFSkyMarker implements flatbuffers.IUnpackableObject<ADFSkyMarkerT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFSkyMarker;
    static getRootAsADFSkyMarker(bb: flatbuffers.ByteBuffer, obj?: ADFSkyMarker): ADFSkyMarker;
    static getSizePrefixedRootAsADFSkyMarker(bb: flatbuffers.ByteBuffer, obj?: ADFSkyMarker): ADFSkyMarker;
    /**
     * Marker caption or designation.
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ICRS Right Ascension, degrees [0, 360].
     */
    RA_DEG(): number;
    /**
     * ICRS Declination, degrees [-90, +90].
     */
    DEC_DEG(): number;
    /**
     * Optional observation epoch Julian Date; meaningful when HAS_EPOCH_JD.
     */
    EPOCH_JD(): number;
    /**
     * True when EPOCH_JD is populated.
     */
    HAS_EPOCH_JD(): boolean;
    /**
     * Display color hint.
     */
    COLOR(): string | null;
    COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADFSkyMarker(builder: flatbuffers.Builder): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addRaDeg(builder: flatbuffers.Builder, RA_DEG: number): void;
    static addDecDeg(builder: flatbuffers.Builder, DEC_DEG: number): void;
    static addEpochJd(builder: flatbuffers.Builder, EPOCH_JD: number): void;
    static addHasEpochJd(builder: flatbuffers.Builder, HAS_EPOCH_JD: boolean): void;
    static addColor(builder: flatbuffers.Builder, COLOROffset: flatbuffers.Offset): void;
    static endADFSkyMarker(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFSkyMarker(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset, RA_DEG: number, DEC_DEG: number, EPOCH_JD: number, HAS_EPOCH_JD: boolean, COLOROffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFSkyMarkerT;
    unpackTo(_o: ADFSkyMarkerT): void;
}
export declare class ADFSkyMarkerT implements flatbuffers.IGeneratedObject {
    LABEL: string | Uint8Array | null;
    RA_DEG: number;
    DEC_DEG: number;
    EPOCH_JD: number;
    HAS_EPOCH_JD: boolean;
    COLOR: string | Uint8Array | null;
    constructor(LABEL?: string | Uint8Array | null, RA_DEG?: number, DEC_DEG?: number, EPOCH_JD?: number, HAS_EPOCH_JD?: boolean, COLOR?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFSkyMarker.d.ts.map