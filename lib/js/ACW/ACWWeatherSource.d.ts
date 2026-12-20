import * as flatbuffers from 'flatbuffers';
import { wxfModelClass } from './wxfModelClass.js';
import { wxfVariable } from './wxfVariable.js';
/**
 * The weather product a verdict used, stated from its $WXF record.
 */
export declare class ACWWeatherSource implements flatbuffers.IUnpackableObject<ACWWeatherSourceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACWWeatherSource;
    static getRootAsACWWeatherSource(bb: flatbuffers.ByteBuffer, obj?: ACWWeatherSource): ACWWeatherSource;
    static getSizePrefixedRootAsACWWeatherSource(bb: flatbuffers.ByteBuffer, obj?: ACWWeatherSource): ACWWeatherSource;
    /**
     * CIDv1 of the $WXF record bytes the verdict read.
     */
    WXF_CID(): string | null;
    WXF_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $WXF.MODEL_ID.
     */
    MODEL_ID(): string | null;
    MODEL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $WXF.VARIABLE (TotalCloudCover, HighCloudCover, MediumCloudCover or LowCloudCover).
     */
    VARIABLE(): wxfVariable;
    /**
     * $WXF.VALID_TIME_MS, $WXF.INIT_TIME_MS and $WXF.LEAD_HOURS (NaN for an analysis).
     */
    VALID_TIME_MS(): bigint;
    INIT_TIME_MS(): bigint;
    LEAD_HOURS(): number;
    /**
     * $WXF.MODEL_CLASS: Analysis or a forecast model class. A reader states a figure as a forecast
     * or a nowcast from this and the window's time.
     */
    MODEL_CLASS(): wxfModelClass;
    /**
     * Maximum cloud fraction, 0 to 1, a window may have and still be usable. NaN: not applied.
     */
    CLOUD_THRESHOLD(): number;
    static startACWWeatherSource(builder: flatbuffers.Builder): void;
    static addWxfCid(builder: flatbuffers.Builder, WXF_CIDOffset: flatbuffers.Offset): void;
    static addModelId(builder: flatbuffers.Builder, MODEL_IDOffset: flatbuffers.Offset): void;
    static addVariable(builder: flatbuffers.Builder, VARIABLE: wxfVariable): void;
    static addValidTimeMs(builder: flatbuffers.Builder, VALID_TIME_MS: bigint): void;
    static addInitTimeMs(builder: flatbuffers.Builder, INIT_TIME_MS: bigint): void;
    static addLeadHours(builder: flatbuffers.Builder, LEAD_HOURS: number): void;
    static addModelClass(builder: flatbuffers.Builder, MODEL_CLASS: wxfModelClass): void;
    static addCloudThreshold(builder: flatbuffers.Builder, CLOUD_THRESHOLD: number): void;
    static endACWWeatherSource(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACWWeatherSource(builder: flatbuffers.Builder, WXF_CIDOffset: flatbuffers.Offset, MODEL_IDOffset: flatbuffers.Offset, VARIABLE: wxfVariable, VALID_TIME_MS: bigint, INIT_TIME_MS: bigint, LEAD_HOURS: number, MODEL_CLASS: wxfModelClass, CLOUD_THRESHOLD: number): flatbuffers.Offset;
    unpack(): ACWWeatherSourceT;
    unpackTo(_o: ACWWeatherSourceT): void;
}
export declare class ACWWeatherSourceT implements flatbuffers.IGeneratedObject {
    WXF_CID: string | Uint8Array | null;
    MODEL_ID: string | Uint8Array | null;
    VARIABLE: wxfVariable;
    VALID_TIME_MS: bigint;
    INIT_TIME_MS: bigint;
    LEAD_HOURS: number;
    MODEL_CLASS: wxfModelClass;
    CLOUD_THRESHOLD: number;
    constructor(WXF_CID?: string | Uint8Array | null, MODEL_ID?: string | Uint8Array | null, VARIABLE?: wxfVariable, VALID_TIME_MS?: bigint, INIT_TIME_MS?: bigint, LEAD_HOURS?: number, MODEL_CLASS?: wxfModelClass, CLOUD_THRESHOLD?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACWWeatherSource.d.ts.map