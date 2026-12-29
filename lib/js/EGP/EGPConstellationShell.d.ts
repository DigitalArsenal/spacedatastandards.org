import * as flatbuffers from 'flatbuffers';
import { egpOrbitClass } from './egpOrbitClass.js';
/**
 * One orbital shell or cislunar population envelope within a filed or active constellation.
 */
export declare class EGPConstellationShell implements flatbuffers.IUnpackableObject<EGPConstellationShellT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EGPConstellationShell;
    static getRootAsEGPConstellationShell(bb: flatbuffers.ByteBuffer, obj?: EGPConstellationShell): EGPConstellationShell;
    static getSizePrefixedRootAsEGPConstellationShell(bb: flatbuffers.ByteBuffer, obj?: EGPConstellationShell): EGPConstellationShell;
    /**
     * Stable shell identifier within the group (e.g. "A", "B", "D1").
     */
    SHELL_ID(): string;
    SHELL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable shell or segment label.
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Maximum spacecraft count requested or authorized in this shell (0 = unstated).
     */
    MAX_SATELLITES(): number;
    /**
     * Active operational spacecraft count or nominal subset within MAX_SATELLITES (0 = unstated).
     */
    ACTIVE_SATELLITES(): number;
    /**
     * NAIF ID of the central body or system barycenter (399 Earth, 301 Moon, 3 Earth-Moon barycenter).
     */
    CENTER_NAIF_ID(): number;
    /**
     * Orbital regime or multi-body orbit family of this shell.
     */
    ORBIT_CLASS(): egpOrbitClass;
    /**
     * Optional libration point name ("L1", "L2", "L3", "L4", "L5") when applicable.
     */
    LIBRATION_POINT(): string | null;
    LIBRATION_POINT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Minimum and maximum shell altitude or perigee bounds, km; NaN = unstated.
     */
    ALTITUDE_MIN_KM(): number;
    ALTITUDE_MAX_KM(): number;
    /**
     * Minimum and maximum apogee altitude bounds for elliptical shells, km; NaN = circular/unstated.
     */
    APOGEE_MIN_KM(): number;
    APOGEE_MAX_KM(): number;
    /**
     * Minimum and maximum inclination bounds, deg; NaN = unstated.
     */
    INCLINATION_MIN_DEG(): number;
    INCLINATION_MAX_DEG(): number;
    /**
     * Minimum and maximum orbital period bounds, days; NaN = unstated.
     */
    PERIOD_MIN_DAYS(): number;
    PERIOD_MAX_DAYS(): number;
    /**
     * Maximum number of sub-shells allowed inside this envelope (0 = single shell / unstated).
     */
    MAX_SUB_SHELLS(): number;
    static startEGPConstellationShell(builder: flatbuffers.Builder): void;
    static addShellId(builder: flatbuffers.Builder, SHELL_IDOffset: flatbuffers.Offset): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addMaxSatellites(builder: flatbuffers.Builder, MAX_SATELLITES: number): void;
    static addActiveSatellites(builder: flatbuffers.Builder, ACTIVE_SATELLITES: number): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addOrbitClass(builder: flatbuffers.Builder, ORBIT_CLASS: egpOrbitClass): void;
    static addLibrationPoint(builder: flatbuffers.Builder, LIBRATION_POINTOffset: flatbuffers.Offset): void;
    static addAltitudeMinKm(builder: flatbuffers.Builder, ALTITUDE_MIN_KM: number): void;
    static addAltitudeMaxKm(builder: flatbuffers.Builder, ALTITUDE_MAX_KM: number): void;
    static addApogeeMinKm(builder: flatbuffers.Builder, APOGEE_MIN_KM: number): void;
    static addApogeeMaxKm(builder: flatbuffers.Builder, APOGEE_MAX_KM: number): void;
    static addInclinationMinDeg(builder: flatbuffers.Builder, INCLINATION_MIN_DEG: number): void;
    static addInclinationMaxDeg(builder: flatbuffers.Builder, INCLINATION_MAX_DEG: number): void;
    static addPeriodMinDays(builder: flatbuffers.Builder, PERIOD_MIN_DAYS: number): void;
    static addPeriodMaxDays(builder: flatbuffers.Builder, PERIOD_MAX_DAYS: number): void;
    static addMaxSubShells(builder: flatbuffers.Builder, MAX_SUB_SHELLS: number): void;
    static endEGPConstellationShell(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createEGPConstellationShell(builder: flatbuffers.Builder, SHELL_IDOffset: flatbuffers.Offset, LABELOffset: flatbuffers.Offset, MAX_SATELLITES: number, ACTIVE_SATELLITES: number, CENTER_NAIF_ID: number, ORBIT_CLASS: egpOrbitClass, LIBRATION_POINTOffset: flatbuffers.Offset, ALTITUDE_MIN_KM: number, ALTITUDE_MAX_KM: number, APOGEE_MIN_KM: number, APOGEE_MAX_KM: number, INCLINATION_MIN_DEG: number, INCLINATION_MAX_DEG: number, PERIOD_MIN_DAYS: number, PERIOD_MAX_DAYS: number, MAX_SUB_SHELLS: number): flatbuffers.Offset;
    unpack(): EGPConstellationShellT;
    unpackTo(_o: EGPConstellationShellT): void;
}
export declare class EGPConstellationShellT implements flatbuffers.IGeneratedObject {
    SHELL_ID: string | Uint8Array | null;
    LABEL: string | Uint8Array | null;
    MAX_SATELLITES: number;
    ACTIVE_SATELLITES: number;
    CENTER_NAIF_ID: number;
    ORBIT_CLASS: egpOrbitClass;
    LIBRATION_POINT: string | Uint8Array | null;
    ALTITUDE_MIN_KM: number;
    ALTITUDE_MAX_KM: number;
    APOGEE_MIN_KM: number;
    APOGEE_MAX_KM: number;
    INCLINATION_MIN_DEG: number;
    INCLINATION_MAX_DEG: number;
    PERIOD_MIN_DAYS: number;
    PERIOD_MAX_DAYS: number;
    MAX_SUB_SHELLS: number;
    constructor(SHELL_ID?: string | Uint8Array | null, LABEL?: string | Uint8Array | null, MAX_SATELLITES?: number, ACTIVE_SATELLITES?: number, CENTER_NAIF_ID?: number, ORBIT_CLASS?: egpOrbitClass, LIBRATION_POINT?: string | Uint8Array | null, ALTITUDE_MIN_KM?: number, ALTITUDE_MAX_KM?: number, APOGEE_MIN_KM?: number, APOGEE_MAX_KM?: number, INCLINATION_MIN_DEG?: number, INCLINATION_MAX_DEG?: number, PERIOD_MIN_DAYS?: number, PERIOD_MAX_DAYS?: number, MAX_SUB_SHELLS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EGPConstellationShell.d.ts.map