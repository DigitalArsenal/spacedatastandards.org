import * as flatbuffers from 'flatbuffers';
/**
 * One live or recorded video of the launch.
 */
export declare class LaunchVideoFeed implements flatbuffers.IUnpackableObject<LaunchVideoFeedT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): LaunchVideoFeed;
    static getRootAsLaunchVideoFeed(bb: flatbuffers.ByteBuffer, obj?: LaunchVideoFeed): LaunchVideoFeed;
    static getSizePrefixedRootAsLaunchVideoFeed(bb: flatbuffers.ByteBuffer, obj?: LaunchVideoFeed): LaunchVideoFeed;
    /**
     * Who makes the video, as the source names it.
     */
    PROVIDER(): string | null;
    PROVIDER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where it is shown, e.g. "YouTube".
     */
    PLATFORM(): string | null;
    PLATFORM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Address of the video.
     */
    STREAM_URL(): string | null;
    STREAM_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The platform's own identifier, for a player that embeds it.
     */
    EMBED_ID(): string | null;
    EMBED_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True while it is broadcast live.
     */
    IS_LIVE(): boolean;
    /**
     * True when it is a recording. False together with IS_LIVE: announced, not
     * yet begun.
     */
    IS_REPLAY(): boolean;
    /**
     * When it began or is to begin, RFC 3339 UTC.
     */
    START_EPOCH(): string | null;
    START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When it ended, RFC 3339 UTC. Empty while it runs.
     */
    END_EPOCH(): string | null;
    END_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * False when the source states that nobody talks over it.
     */
    HAS_COMMENTARY(): boolean;
    /**
     * Name of the camera, as the source gives it.
     */
    CAMERA_NAME(): string | null;
    CAMERA_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What the camera sees, e.g. "pad, wide".
     */
    VIEWPOINT(): string | null;
    VIEWPOINT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $SIT.ID of the place the camera shows.
     */
    SITE_ID(): string | null;
    SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Credit and terms of reuse, in the source's words. Empty means terms
     * unknown, not a grant.
     */
    CREDIT_LICENSE_TEXT(): string | null;
    CREDIT_LICENSE_TEXT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startLaunchVideoFeed(builder: flatbuffers.Builder): void;
    static addProvider(builder: flatbuffers.Builder, PROVIDEROffset: flatbuffers.Offset): void;
    static addPlatform(builder: flatbuffers.Builder, PLATFORMOffset: flatbuffers.Offset): void;
    static addStreamUrl(builder: flatbuffers.Builder, STREAM_URLOffset: flatbuffers.Offset): void;
    static addEmbedId(builder: flatbuffers.Builder, EMBED_IDOffset: flatbuffers.Offset): void;
    static addIsLive(builder: flatbuffers.Builder, IS_LIVE: boolean): void;
    static addIsReplay(builder: flatbuffers.Builder, IS_REPLAY: boolean): void;
    static addStartEpoch(builder: flatbuffers.Builder, START_EPOCHOffset: flatbuffers.Offset): void;
    static addEndEpoch(builder: flatbuffers.Builder, END_EPOCHOffset: flatbuffers.Offset): void;
    static addHasCommentary(builder: flatbuffers.Builder, HAS_COMMENTARY: boolean): void;
    static addCameraName(builder: flatbuffers.Builder, CAMERA_NAMEOffset: flatbuffers.Offset): void;
    static addViewpoint(builder: flatbuffers.Builder, VIEWPOINTOffset: flatbuffers.Offset): void;
    static addSiteId(builder: flatbuffers.Builder, SITE_IDOffset: flatbuffers.Offset): void;
    static addCreditLicenseText(builder: flatbuffers.Builder, CREDIT_LICENSE_TEXTOffset: flatbuffers.Offset): void;
    static endLaunchVideoFeed(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createLaunchVideoFeed(builder: flatbuffers.Builder, PROVIDEROffset: flatbuffers.Offset, PLATFORMOffset: flatbuffers.Offset, STREAM_URLOffset: flatbuffers.Offset, EMBED_IDOffset: flatbuffers.Offset, IS_LIVE: boolean, IS_REPLAY: boolean, START_EPOCHOffset: flatbuffers.Offset, END_EPOCHOffset: flatbuffers.Offset, HAS_COMMENTARY: boolean, CAMERA_NAMEOffset: flatbuffers.Offset, VIEWPOINTOffset: flatbuffers.Offset, SITE_IDOffset: flatbuffers.Offset, CREDIT_LICENSE_TEXTOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): LaunchVideoFeedT;
    unpackTo(_o: LaunchVideoFeedT): void;
}
export declare class LaunchVideoFeedT implements flatbuffers.IGeneratedObject {
    PROVIDER: string | Uint8Array | null;
    PLATFORM: string | Uint8Array | null;
    STREAM_URL: string | Uint8Array | null;
    EMBED_ID: string | Uint8Array | null;
    IS_LIVE: boolean;
    IS_REPLAY: boolean;
    START_EPOCH: string | Uint8Array | null;
    END_EPOCH: string | Uint8Array | null;
    HAS_COMMENTARY: boolean;
    CAMERA_NAME: string | Uint8Array | null;
    VIEWPOINT: string | Uint8Array | null;
    SITE_ID: string | Uint8Array | null;
    CREDIT_LICENSE_TEXT: string | Uint8Array | null;
    constructor(PROVIDER?: string | Uint8Array | null, PLATFORM?: string | Uint8Array | null, STREAM_URL?: string | Uint8Array | null, EMBED_ID?: string | Uint8Array | null, IS_LIVE?: boolean, IS_REPLAY?: boolean, START_EPOCH?: string | Uint8Array | null, END_EPOCH?: string | Uint8Array | null, HAS_COMMENTARY?: boolean, CAMERA_NAME?: string | Uint8Array | null, VIEWPOINT?: string | Uint8Array | null, SITE_ID?: string | Uint8Array | null, CREDIT_LICENSE_TEXT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=LaunchVideoFeed.d.ts.map