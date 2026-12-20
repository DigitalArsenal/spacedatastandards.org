import * as flatbuffers from 'flatbuffers';
import { scnPersonaKind } from './scnPersonaKind.js';
/**
 * Metadata entry for a persona-tagged SDN training video linked to a live scenario (#3388).
 */
export declare class SCNTrainingVideo implements flatbuffers.IUnpackableObject<SCNTrainingVideoT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCNTrainingVideo;
    static getRootAsSCNTrainingVideo(bb: flatbuffers.ByteBuffer, obj?: SCNTrainingVideo): SCNTrainingVideo;
    static getSizePrefixedRootAsSCNTrainingVideo(bb: flatbuffers.ByteBuffer, obj?: SCNTrainingVideo): SCNTrainingVideo;
    /**
     * Stable training video identifier.
     */
    VIDEO_ID(): string | null;
    VIDEO_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Display title shown in the SpaceAware Landing Hub training gallery.
     */
    TITLE(): string | null;
    TITLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Concise description of what the walkthrough covers.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Target SpaceAware workspace persona for filtering and live launch.
     */
    PERSONA(): scnPersonaKind;
    /**
     * Provider-relative or Cloudflare-cached artifact path for the video stream.
     */
    MEDIA_PATH(): string | null;
    MEDIA_PATH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Provider-relative or Cloudflare-cached poster image path.
     */
    POSTER_PATH(): string | null;
    POSTER_PATH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Provider-relative or Cloudflare-cached WebVTT captions track path.
     */
    CAPTIONS_PATH(): string | null;
    CAPTIONS_PATH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Runtime length of the video in seconds (NaN when unknown).
     */
    DURATION_SEC(): number;
    /**
     * Optional CIDv1 of a companion signed $SCN scenario for 1-click "Try Live".
     */
    SCENARIO_CID(): string | null;
    SCENARIO_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Ordered chapter markers formatted as "MM:SS Chapter Title".
     */
    CHAPTERS(index: number): string;
    CHAPTERS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    chaptersLength(): number;
    /**
     * Track or difficulty tag (e.g. "Quick Start", "Deep Dive", "Workflow").
     */
    SKILL_LEVEL(): string | null;
    SKILL_LEVEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSCNTrainingVideo(builder: flatbuffers.Builder): void;
    static addVideoId(builder: flatbuffers.Builder, VIDEO_IDOffset: flatbuffers.Offset): void;
    static addTitle(builder: flatbuffers.Builder, TITLEOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addPersona(builder: flatbuffers.Builder, PERSONA: scnPersonaKind): void;
    static addMediaPath(builder: flatbuffers.Builder, MEDIA_PATHOffset: flatbuffers.Offset): void;
    static addPosterPath(builder: flatbuffers.Builder, POSTER_PATHOffset: flatbuffers.Offset): void;
    static addCaptionsPath(builder: flatbuffers.Builder, CAPTIONS_PATHOffset: flatbuffers.Offset): void;
    static addDurationSec(builder: flatbuffers.Builder, DURATION_SEC: number): void;
    static addScenarioCid(builder: flatbuffers.Builder, SCENARIO_CIDOffset: flatbuffers.Offset): void;
    static addChapters(builder: flatbuffers.Builder, CHAPTERSOffset: flatbuffers.Offset): void;
    static createChaptersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startChaptersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSkillLevel(builder: flatbuffers.Builder, SKILL_LEVELOffset: flatbuffers.Offset): void;
    static endSCNTrainingVideo(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSCNTrainingVideo(builder: flatbuffers.Builder, VIDEO_IDOffset: flatbuffers.Offset, TITLEOffset: flatbuffers.Offset, DESCRIPTIONOffset: flatbuffers.Offset, PERSONA: scnPersonaKind, MEDIA_PATHOffset: flatbuffers.Offset, POSTER_PATHOffset: flatbuffers.Offset, CAPTIONS_PATHOffset: flatbuffers.Offset, DURATION_SEC: number, SCENARIO_CIDOffset: flatbuffers.Offset, CHAPTERSOffset: flatbuffers.Offset, SKILL_LEVELOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SCNTrainingVideoT;
    unpackTo(_o: SCNTrainingVideoT): void;
}
export declare class SCNTrainingVideoT implements flatbuffers.IGeneratedObject {
    VIDEO_ID: string | Uint8Array | null;
    TITLE: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    PERSONA: scnPersonaKind;
    MEDIA_PATH: string | Uint8Array | null;
    POSTER_PATH: string | Uint8Array | null;
    CAPTIONS_PATH: string | Uint8Array | null;
    DURATION_SEC: number;
    SCENARIO_CID: string | Uint8Array | null;
    CHAPTERS: (string)[];
    SKILL_LEVEL: string | Uint8Array | null;
    constructor(VIDEO_ID?: string | Uint8Array | null, TITLE?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, PERSONA?: scnPersonaKind, MEDIA_PATH?: string | Uint8Array | null, POSTER_PATH?: string | Uint8Array | null, CAPTIONS_PATH?: string | Uint8Array | null, DURATION_SEC?: number, SCENARIO_CID?: string | Uint8Array | null, CHAPTERS?: (string)[], SKILL_LEVEL?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNTrainingVideo.d.ts.map