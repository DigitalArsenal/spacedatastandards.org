import * as flatbuffers from 'flatbuffers';
import { SITCitation, SITCitationT } from './SITCitation.js';
/**
 * Orbital launch pad geometry, safety corridor, and recovery hardware specifications.
 * All quantities in SI units; NaN / -1 mean not stated.
 */
export declare class SITLaunchPadSpec implements flatbuffers.IUnpackableObject<SITLaunchPadSpecT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SITLaunchPadSpec;
    static getRootAsSITLaunchPadSpec(bb: flatbuffers.ByteBuffer, obj?: SITLaunchPadSpec): SITLaunchPadSpec;
    static getSizePrefixedRootAsSITLaunchPadSpec(bb: flatbuffers.ByteBuffer, obj?: SITLaunchPadSpec): SITLaunchPadSpec;
    /**
     * Launch mount elevation above local terrain surface, m.
     */
    MOUNT_HEIGHT_M(): number;
    /**
     * Primary flame-trench exhaust exit azimuth, degrees clockwise from true north.
     */
    FLAME_TRENCH_AZIMUTH_DEG(): number;
    /**
     * Hold-down clamp ring radius from pad centerline, m.
     */
    CLAMP_RADIUS_M(): number;
    /**
     * Number of pad hold-down clamps. -1: not stated.
     */
    CLAMP_COUNT(): number;
    /**
     * Service/catch tower offset east and north of pad centerline, m.
     */
    TOWER_OFFSET_EAST_M(): number;
    TOWER_OFFSET_NORTH_M(): number;
    /**
     * Service/catch tower total height above pad deck, m.
     */
    TOWER_HEIGHT_M(): number;
    /**
     * Booster catch-arm vertical travel bounds above pad deck, m.
     */
    CATCH_ARM_MIN_HEIGHT_M(): number;
    CATCH_ARM_MAX_HEIGHT_M(): number;
    /**
     * Sound-suppression water deluge volumetric flow rate, m^3/s.
     */
    DELUGE_FLOW_RATE_M3_S(): number;
    /**
     * Permitted launch flight azimuth corridor, degrees clockwise from true north.
     */
    LAUNCH_AZIMUTH_MIN_DEG(): number;
    LAUNCH_AZIMUTH_MAX_DEG(): number;
    /**
     * CIDv1 of the canonical pad complex 3D $VAM asset.
     */
    PAD_VAM_CID(): string | null;
    PAD_VAM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source citation supporting these launch pad figures.
     */
    CITATION(obj?: SITCitation): SITCitation | null;
    static startSITLaunchPadSpec(builder: flatbuffers.Builder): void;
    static addMountHeightM(builder: flatbuffers.Builder, MOUNT_HEIGHT_M: number): void;
    static addFlameTrenchAzimuthDeg(builder: flatbuffers.Builder, FLAME_TRENCH_AZIMUTH_DEG: number): void;
    static addClampRadiusM(builder: flatbuffers.Builder, CLAMP_RADIUS_M: number): void;
    static addClampCount(builder: flatbuffers.Builder, CLAMP_COUNT: number): void;
    static addTowerOffsetEastM(builder: flatbuffers.Builder, TOWER_OFFSET_EAST_M: number): void;
    static addTowerOffsetNorthM(builder: flatbuffers.Builder, TOWER_OFFSET_NORTH_M: number): void;
    static addTowerHeightM(builder: flatbuffers.Builder, TOWER_HEIGHT_M: number): void;
    static addCatchArmMinHeightM(builder: flatbuffers.Builder, CATCH_ARM_MIN_HEIGHT_M: number): void;
    static addCatchArmMaxHeightM(builder: flatbuffers.Builder, CATCH_ARM_MAX_HEIGHT_M: number): void;
    static addDelugeFlowRateM3S(builder: flatbuffers.Builder, DELUGE_FLOW_RATE_M3_S: number): void;
    static addLaunchAzimuthMinDeg(builder: flatbuffers.Builder, LAUNCH_AZIMUTH_MIN_DEG: number): void;
    static addLaunchAzimuthMaxDeg(builder: flatbuffers.Builder, LAUNCH_AZIMUTH_MAX_DEG: number): void;
    static addPadVamCid(builder: flatbuffers.Builder, PAD_VAM_CIDOffset: flatbuffers.Offset): void;
    static addCitation(builder: flatbuffers.Builder, CITATIONOffset: flatbuffers.Offset): void;
    static endSITLaunchPadSpec(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): SITLaunchPadSpecT;
    unpackTo(_o: SITLaunchPadSpecT): void;
}
export declare class SITLaunchPadSpecT implements flatbuffers.IGeneratedObject {
    MOUNT_HEIGHT_M: number;
    FLAME_TRENCH_AZIMUTH_DEG: number;
    CLAMP_RADIUS_M: number;
    CLAMP_COUNT: number;
    TOWER_OFFSET_EAST_M: number;
    TOWER_OFFSET_NORTH_M: number;
    TOWER_HEIGHT_M: number;
    CATCH_ARM_MIN_HEIGHT_M: number;
    CATCH_ARM_MAX_HEIGHT_M: number;
    DELUGE_FLOW_RATE_M3_S: number;
    LAUNCH_AZIMUTH_MIN_DEG: number;
    LAUNCH_AZIMUTH_MAX_DEG: number;
    PAD_VAM_CID: string | Uint8Array | null;
    CITATION: SITCitationT | null;
    constructor(MOUNT_HEIGHT_M?: number, FLAME_TRENCH_AZIMUTH_DEG?: number, CLAMP_RADIUS_M?: number, CLAMP_COUNT?: number, TOWER_OFFSET_EAST_M?: number, TOWER_OFFSET_NORTH_M?: number, TOWER_HEIGHT_M?: number, CATCH_ARM_MIN_HEIGHT_M?: number, CATCH_ARM_MAX_HEIGHT_M?: number, DELUGE_FLOW_RATE_M3_S?: number, LAUNCH_AZIMUTH_MIN_DEG?: number, LAUNCH_AZIMUTH_MAX_DEG?: number, PAD_VAM_CID?: string | Uint8Array | null, CITATION?: SITCitationT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SITLaunchPadSpec.d.ts.map