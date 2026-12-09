import * as flatbuffers from 'flatbuffers';
/**
 * Detection cutout plate or static figure asset referenced by a finding.
 */
export declare class ADFMediaRef implements flatbuffers.IUnpackableObject<ADFMediaRefT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFMediaRef;
    static getRootAsADFMediaRef(bb: flatbuffers.ByteBuffer, obj?: ADFMediaRef): ADFMediaRef;
    static getSizePrefixedRootAsADFMediaRef(bb: flatbuffers.ByteBuffer, obj?: ADFMediaRef): ADFMediaRef;
    /**
     * Role of this media asset ("cutout", "cutout_frame", "figure").
     */
    ROLE(): string | null;
    ROLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Repository-relative path or URL to the compressed image asset.
     */
    PATH(): string | null;
    PATH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Caption or observation metadata label (telescope, band, UTC timestamp).
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Public imaging survey identifier ("auto", "ps1", "legacy", "dss2", "unwise").
     */
    SURVEY(): string | null;
    SURVEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Angular field of view width of the cutout, arcseconds; meaningful when HAS_FOV_ARCSEC.
     */
    FOV_ARCSEC(): number;
    /**
     * True when FOV_ARCSEC is populated.
     */
    HAS_FOV_ARCSEC(): boolean;
    /**
     * Optional scale bar caption (e.g., '10" (~14,000 AU)').
     */
    SCALE_LABEL(): string | null;
    SCALE_LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADFMediaRef(builder: flatbuffers.Builder): void;
    static addRole(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset): void;
    static addPath(builder: flatbuffers.Builder, PATHOffset: flatbuffers.Offset): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addSurvey(builder: flatbuffers.Builder, SURVEYOffset: flatbuffers.Offset): void;
    static addFovArcsec(builder: flatbuffers.Builder, FOV_ARCSEC: number): void;
    static addHasFovArcsec(builder: flatbuffers.Builder, HAS_FOV_ARCSEC: boolean): void;
    static addScaleLabel(builder: flatbuffers.Builder, SCALE_LABELOffset: flatbuffers.Offset): void;
    static endADFMediaRef(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFMediaRef(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset, PATHOffset: flatbuffers.Offset, LABELOffset: flatbuffers.Offset, SURVEYOffset: flatbuffers.Offset, FOV_ARCSEC: number, HAS_FOV_ARCSEC: boolean, SCALE_LABELOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFMediaRefT;
    unpackTo(_o: ADFMediaRefT): void;
}
export declare class ADFMediaRefT implements flatbuffers.IGeneratedObject {
    ROLE: string | Uint8Array | null;
    PATH: string | Uint8Array | null;
    LABEL: string | Uint8Array | null;
    SURVEY: string | Uint8Array | null;
    FOV_ARCSEC: number;
    HAS_FOV_ARCSEC: boolean;
    SCALE_LABEL: string | Uint8Array | null;
    constructor(ROLE?: string | Uint8Array | null, PATH?: string | Uint8Array | null, LABEL?: string | Uint8Array | null, SURVEY?: string | Uint8Array | null, FOV_ARCSEC?: number, HAS_FOV_ARCSEC?: boolean, SCALE_LABEL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFMediaRef.d.ts.map