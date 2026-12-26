import * as flatbuffers from 'flatbuffers';
/**
 * The vessel under an offshore site and the weather it can launch in. NaN, and 0
 * in MAX_SEA_STATE, mean not stated.
 */
export declare class OffshoreConstraints implements flatbuffers.IUnpackableObject<OffshoreConstraintsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OffshoreConstraints;
    static getRootAsOffshoreConstraints(bb: flatbuffers.ByteBuffer, obj?: OffshoreConstraints): OffshoreConstraints;
    static getSizePrefixedRootAsOffshoreConstraints(bb: flatbuffers.ByteBuffer, obj?: OffshoreConstraints): OffshoreConstraints;
    /**
     * Where the platform is based, WGS-84 degrees north and east. SIT.LATITUDE and
     * LONGITUDE stay the place it operates at
     */
    HOME_PORT_LAT_DEG(): number;
    HOME_PORT_LON_DEG(): number;
    /**
     * Maritime Mobile Service Identity, nine digits; joins to $AIS
     */
    VESSEL_MMSI(): string | null;
    VESSEL_MMSI(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * IMO ship number, seven digits
     */
    VESSEL_IMO(): string | null;
    VESSEL_IMO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Entity key of the vessel's $AIS track
     */
    AIS_ENTITY_ID(): string | null;
    AIS_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Highest sea state for a launch, WMO code 1 to 9
     */
    MAX_SEA_STATE(): number;
    /**
     * Highest significant wave height for a launch, m
     */
    MAX_SIG_WAVE_HEIGHT_M(): number;
    /**
     * Highest wind for a launch, m/s
     */
    MAX_WIND_SWELL_MS(): number;
    static startOffshoreConstraints(builder: flatbuffers.Builder): void;
    static addHomePortLatDeg(builder: flatbuffers.Builder, HOME_PORT_LAT_DEG: number): void;
    static addHomePortLonDeg(builder: flatbuffers.Builder, HOME_PORT_LON_DEG: number): void;
    static addVesselMmsi(builder: flatbuffers.Builder, VESSEL_MMSIOffset: flatbuffers.Offset): void;
    static addVesselImo(builder: flatbuffers.Builder, VESSEL_IMOOffset: flatbuffers.Offset): void;
    static addAisEntityId(builder: flatbuffers.Builder, AIS_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addMaxSeaState(builder: flatbuffers.Builder, MAX_SEA_STATE: number): void;
    static addMaxSigWaveHeightM(builder: flatbuffers.Builder, MAX_SIG_WAVE_HEIGHT_M: number): void;
    static addMaxWindSwellMs(builder: flatbuffers.Builder, MAX_WIND_SWELL_MS: number): void;
    static endOffshoreConstraints(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOffshoreConstraints(builder: flatbuffers.Builder, HOME_PORT_LAT_DEG: number, HOME_PORT_LON_DEG: number, VESSEL_MMSIOffset: flatbuffers.Offset, VESSEL_IMOOffset: flatbuffers.Offset, AIS_ENTITY_IDOffset: flatbuffers.Offset, MAX_SEA_STATE: number, MAX_SIG_WAVE_HEIGHT_M: number, MAX_WIND_SWELL_MS: number): flatbuffers.Offset;
    unpack(): OffshoreConstraintsT;
    unpackTo(_o: OffshoreConstraintsT): void;
}
export declare class OffshoreConstraintsT implements flatbuffers.IGeneratedObject {
    HOME_PORT_LAT_DEG: number;
    HOME_PORT_LON_DEG: number;
    VESSEL_MMSI: string | Uint8Array | null;
    VESSEL_IMO: string | Uint8Array | null;
    AIS_ENTITY_ID: string | Uint8Array | null;
    MAX_SEA_STATE: number;
    MAX_SIG_WAVE_HEIGHT_M: number;
    MAX_WIND_SWELL_MS: number;
    constructor(HOME_PORT_LAT_DEG?: number, HOME_PORT_LON_DEG?: number, VESSEL_MMSI?: string | Uint8Array | null, VESSEL_IMO?: string | Uint8Array | null, AIS_ENTITY_ID?: string | Uint8Array | null, MAX_SEA_STATE?: number, MAX_SIG_WAVE_HEIGHT_M?: number, MAX_WIND_SWELL_MS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OffshoreConstraints.d.ts.map