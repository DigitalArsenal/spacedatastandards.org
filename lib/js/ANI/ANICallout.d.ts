import * as flatbuffers from 'flatbuffers';
import { aniCalloutFeatureType } from './aniCalloutFeatureType.js';
/**
 * One labelled feature of the picture, with its measured size. NaN means not stated.
 */
export declare class ANICallout implements flatbuffers.IUnpackableObject<ANICalloutT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ANICallout;
    static getRootAsANICallout(bb: flatbuffers.ByteBuffer, obj?: ANICallout): ANICallout;
    static getSizePrefixedRootAsANICallout(bb: flatbuffers.ByteBuffer, obj?: ANICallout): ANICallout;
    /**
     * The label, as the source writes it
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What it points at
     */
    FEATURE_TYPE(): aniCalloutFeatureType;
    /**
     * The measured value, in UNITS
     */
    MEASURED_VALUE(): number;
    /**
     * Unit of MEASURED_VALUE and UNCERTAINTY, such as "m"
     */
    UNITS(): string | null;
    UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Uncertainty of MEASURED_VALUE, in UNITS
     */
    UNCERTAINTY(): number;
    /**
     * Where it points in the picture, pixels right and down from the top left corner
     */
    ANCHOR_X_PX(): number;
    ANCHOR_Y_PX(): number;
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startANICallout(builder: flatbuffers.Builder): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addFeatureType(builder: flatbuffers.Builder, FEATURE_TYPE: aniCalloutFeatureType): void;
    static addMeasuredValue(builder: flatbuffers.Builder, MEASURED_VALUE: number): void;
    static addUnits(builder: flatbuffers.Builder, UNITSOffset: flatbuffers.Offset): void;
    static addUncertainty(builder: flatbuffers.Builder, UNCERTAINTY: number): void;
    static addAnchorXPx(builder: flatbuffers.Builder, ANCHOR_X_PX: number): void;
    static addAnchorYPx(builder: flatbuffers.Builder, ANCHOR_Y_PX: number): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endANICallout(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createANICallout(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset, FEATURE_TYPE: aniCalloutFeatureType, MEASURED_VALUE: number, UNITSOffset: flatbuffers.Offset, UNCERTAINTY: number, ANCHOR_X_PX: number, ANCHOR_Y_PX: number, NOTESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ANICalloutT;
    unpackTo(_o: ANICalloutT): void;
}
export declare class ANICalloutT implements flatbuffers.IGeneratedObject {
    LABEL: string | Uint8Array | null;
    FEATURE_TYPE: aniCalloutFeatureType;
    MEASURED_VALUE: number;
    UNITS: string | Uint8Array | null;
    UNCERTAINTY: number;
    ANCHOR_X_PX: number;
    ANCHOR_Y_PX: number;
    NOTES: string | Uint8Array | null;
    constructor(LABEL?: string | Uint8Array | null, FEATURE_TYPE?: aniCalloutFeatureType, MEASURED_VALUE?: number, UNITS?: string | Uint8Array | null, UNCERTAINTY?: number, ANCHOR_X_PX?: number, ANCHOR_Y_PX?: number, NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ANICallout.d.ts.map