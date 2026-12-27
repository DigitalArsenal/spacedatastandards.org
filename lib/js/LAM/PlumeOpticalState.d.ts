import * as flatbuffers from 'flatbuffers';
/**
 * The exhaust plume as light sees it at one time of the ascent. NaN means not
 * stated.
 */
export declare class PlumeOpticalState implements flatbuffers.IUnpackableObject<PlumeOpticalStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PlumeOpticalState;
    static getRootAsPlumeOpticalState(bb: flatbuffers.ByteBuffer, obj?: PlumeOpticalState): PlumeOpticalState;
    static getSizePrefixedRootAsPlumeOpticalState(bb: flatbuffers.ByteBuffer, obj?: PlumeOpticalState): PlumeOpticalState;
    /**
     * Time from liftoff in seconds.
     */
    T_PLUS_S(): number;
    /**
     * Altitude of the vehicle in kilometers above the WGS-84 ellipsoid.
     */
    ALTITUDE_KM(): number;
    /**
     * Radius to which the plume has expanded, in kilometers.
     */
    EXPANSION_RADIUS_KM(): number;
    /**
     * Share of the Sun's disk that lights the plume: 1 is full sunlight and 0
     * is the umbra.
     */
    SOLAR_ILLUMINATION_FRAC(): number;
    /**
     * True while the Earth covers part of the Sun's disk. False in full
     * sunlight, in the umbra, or not stated: SOLAR_ILLUMINATION_FRAC tells them
     * apart.
     */
    IN_EARTH_PENUMBRA(): boolean;
    /**
     * True when an ice cloud stays behind after the engines stop.
     */
    PERSISTENT_ICE_CLOUD(): boolean;
    /**
     * Light of the burning exhaust itself, in watts per steradian.
     */
    BURN_RADIANCE_W_SR(): number;
    /**
     * Sunlight that the plume scatters, in watts per steradian.
     */
    SCATTERED_RADIANCE_W_SR(): number;
    static startPlumeOpticalState(builder: flatbuffers.Builder): void;
    static addTPlusS(builder: flatbuffers.Builder, T_PLUS_S: number): void;
    static addAltitudeKm(builder: flatbuffers.Builder, ALTITUDE_KM: number): void;
    static addExpansionRadiusKm(builder: flatbuffers.Builder, EXPANSION_RADIUS_KM: number): void;
    static addSolarIlluminationFrac(builder: flatbuffers.Builder, SOLAR_ILLUMINATION_FRAC: number): void;
    static addInEarthPenumbra(builder: flatbuffers.Builder, IN_EARTH_PENUMBRA: boolean): void;
    static addPersistentIceCloud(builder: flatbuffers.Builder, PERSISTENT_ICE_CLOUD: boolean): void;
    static addBurnRadianceWSr(builder: flatbuffers.Builder, BURN_RADIANCE_W_SR: number): void;
    static addScatteredRadianceWSr(builder: flatbuffers.Builder, SCATTERED_RADIANCE_W_SR: number): void;
    static endPlumeOpticalState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPlumeOpticalState(builder: flatbuffers.Builder, T_PLUS_S: number, ALTITUDE_KM: number, EXPANSION_RADIUS_KM: number, SOLAR_ILLUMINATION_FRAC: number, IN_EARTH_PENUMBRA: boolean, PERSISTENT_ICE_CLOUD: boolean, BURN_RADIANCE_W_SR: number, SCATTERED_RADIANCE_W_SR: number): flatbuffers.Offset;
    unpack(): PlumeOpticalStateT;
    unpackTo(_o: PlumeOpticalStateT): void;
}
export declare class PlumeOpticalStateT implements flatbuffers.IGeneratedObject {
    T_PLUS_S: number;
    ALTITUDE_KM: number;
    EXPANSION_RADIUS_KM: number;
    SOLAR_ILLUMINATION_FRAC: number;
    IN_EARTH_PENUMBRA: boolean;
    PERSISTENT_ICE_CLOUD: boolean;
    BURN_RADIANCE_W_SR: number;
    SCATTERED_RADIANCE_W_SR: number;
    constructor(T_PLUS_S?: number, ALTITUDE_KM?: number, EXPANSION_RADIUS_KM?: number, SOLAR_ILLUMINATION_FRAC?: number, IN_EARTH_PENUMBRA?: boolean, PERSISTENT_ICE_CLOUD?: boolean, BURN_RADIANCE_W_SR?: number, SCATTERED_RADIANCE_W_SR?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PlumeOpticalState.d.ts.map