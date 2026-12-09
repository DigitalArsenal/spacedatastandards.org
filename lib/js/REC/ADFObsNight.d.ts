import * as flatbuffers from 'flatbuffers';
/**
 * One observing night entry for a Solar System orbit finding viewer.
 */
export declare class ADFObsNight implements flatbuffers.IUnpackableObject<ADFObsNightT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ADFObsNight;
    static getRootAsADFObsNight(bb: flatbuffers.ByteBuffer, obj?: ADFObsNight): ADFObsNight;
    static getSizePrefixedRootAsADFObsNight(bb: flatbuffers.ByteBuffer, obj?: ADFObsNight): ADFObsNight;
    /**
     * Observation epoch, Julian Date (UTC/TT).
     */
    EPOCH_JD(): number;
    /**
     * True when this night belongs to the discovery/confirmation epoch set rather than archival precovery.
     */
    IS_DISCOVERY(): boolean;
    /**
     * Observatory MPC site code or telescope identifier (e.g., "W84", "X05").
     */
    SITE_CODE(): string | null;
    SITE_CODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startADFObsNight(builder: flatbuffers.Builder): void;
    static addEpochJd(builder: flatbuffers.Builder, EPOCH_JD: number): void;
    static addIsDiscovery(builder: flatbuffers.Builder, IS_DISCOVERY: boolean): void;
    static addSiteCode(builder: flatbuffers.Builder, SITE_CODEOffset: flatbuffers.Offset): void;
    static endADFObsNight(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createADFObsNight(builder: flatbuffers.Builder, EPOCH_JD: number, IS_DISCOVERY: boolean, SITE_CODEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ADFObsNightT;
    unpackTo(_o: ADFObsNightT): void;
}
export declare class ADFObsNightT implements flatbuffers.IGeneratedObject {
    EPOCH_JD: number;
    IS_DISCOVERY: boolean;
    SITE_CODE: string | Uint8Array | null;
    constructor(EPOCH_JD?: number, IS_DISCOVERY?: boolean, SITE_CODE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ADFObsNight.d.ts.map