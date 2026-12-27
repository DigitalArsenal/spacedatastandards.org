import * as flatbuffers from 'flatbuffers';
import { UpperAirProfileLevel, UpperAirProfileLevelT } from './UpperAirProfileLevel.js';
import { UpperAirSourceType } from './UpperAirSourceType.js';
/**
 * Profile of the air above one station or launch site, level by level. SOUNDING_PROFILE is the track of a
 * platform that steers or floats, sample by sample.
 */
export declare class UpperAirSounding implements flatbuffers.IUnpackableObject<UpperAirSoundingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): UpperAirSounding;
    static getRootAsUpperAirSounding(bb: flatbuffers.ByteBuffer, obj?: UpperAirSounding): UpperAirSounding;
    static getSizePrefixedRootAsUpperAirSounding(bb: flatbuffers.ByteBuffer, obj?: UpperAirSounding): UpperAirSounding;
    /**
     * Identifier of the sounding station, e.g. of the IGRA archive
     */
    STATION_ID(): string | null;
    STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $SIT.ID of the site the profile stands for
     */
    SITE_ID(): string | null;
    SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where the profile comes from
     */
    SOURCE_TYPE(): UpperAirSourceType;
    /**
     * When the sonde was released, or the forecast was started (ISO 8601 UTC)
     */
    RELEASE_EPOCH(): string | null;
    RELEASE_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time the profile stands for (ISO 8601 UTC)
     */
    VALID_EPOCH(): string | null;
    VALID_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The levels, from the ground up
     */
    LEVELS(index: number, obj?: UpperAirProfileLevel): UpperAirProfileLevel | null;
    levelsLength(): number;
    static startUpperAirSounding(builder: flatbuffers.Builder): void;
    static addStationId(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset): void;
    static addSiteId(builder: flatbuffers.Builder, SITE_IDOffset: flatbuffers.Offset): void;
    static addSourceType(builder: flatbuffers.Builder, SOURCE_TYPE: UpperAirSourceType): void;
    static addReleaseEpoch(builder: flatbuffers.Builder, RELEASE_EPOCHOffset: flatbuffers.Offset): void;
    static addValidEpoch(builder: flatbuffers.Builder, VALID_EPOCHOffset: flatbuffers.Offset): void;
    static addLevels(builder: flatbuffers.Builder, LEVELSOffset: flatbuffers.Offset): void;
    static createLevelsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLevelsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endUpperAirSounding(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createUpperAirSounding(builder: flatbuffers.Builder, STATION_IDOffset: flatbuffers.Offset, SITE_IDOffset: flatbuffers.Offset, SOURCE_TYPE: UpperAirSourceType, RELEASE_EPOCHOffset: flatbuffers.Offset, VALID_EPOCHOffset: flatbuffers.Offset, LEVELSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): UpperAirSoundingT;
    unpackTo(_o: UpperAirSoundingT): void;
}
export declare class UpperAirSoundingT implements flatbuffers.IGeneratedObject {
    STATION_ID: string | Uint8Array | null;
    SITE_ID: string | Uint8Array | null;
    SOURCE_TYPE: UpperAirSourceType;
    RELEASE_EPOCH: string | Uint8Array | null;
    VALID_EPOCH: string | Uint8Array | null;
    LEVELS: (UpperAirProfileLevelT)[];
    constructor(STATION_ID?: string | Uint8Array | null, SITE_ID?: string | Uint8Array | null, SOURCE_TYPE?: UpperAirSourceType, RELEASE_EPOCH?: string | Uint8Array | null, VALID_EPOCH?: string | Uint8Array | null, LEVELS?: (UpperAirProfileLevelT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=UpperAirSounding.d.ts.map