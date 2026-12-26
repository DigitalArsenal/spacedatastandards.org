import * as flatbuffers from 'flatbuffers';
/**
 * The body a rotorcraft flies on and the air around it. Absent on $HEL means Earth. NaN means not stated.
 */
export declare class HELPlanetaryEnvironment implements flatbuffers.IUnpackableObject<HELPlanetaryEnvironmentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): HELPlanetaryEnvironment;
    static getRootAsHELPlanetaryEnvironment(bb: flatbuffers.ByteBuffer, obj?: HELPlanetaryEnvironment): HELPlanetaryEnvironment;
    static getSizePrefixedRootAsHELPlanetaryEnvironment(bb: flatbuffers.ByteBuffer, obj?: HELPlanetaryEnvironment): HELPlanetaryEnvironment;
    /**
     * Body, spelled as the CCSDS CENTER_NAME keyword (EARTH, MARS, TITAN).
     */
    CENTRAL_BODY(): string | null;
    CENTRAL_BODY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Acceleration of gravity at the surface, m/s^2.
     */
    SURFACE_GRAVITY_M_S2(): number;
    /**
     * Density of the air at the rotorcraft, kg/m^3.
     */
    ATMOSPHERIC_DENSITY_KG_M3(): number;
    /**
     * Pressure of the air at the rotorcraft, Pa.
     */
    AMBIENT_PRESSURE_PA(): number;
    /**
     * Temperature of the air at the rotorcraft, K.
     */
    AMBIENT_TEMP_K(): number;
    /**
     * Main gases, with mole fractions when stated, such as "N2 0.95, CH4 0.05".
     */
    GAS_COMPOSITION(): string | null;
    GAS_COMPOSITION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startHELPlanetaryEnvironment(builder: flatbuffers.Builder): void;
    static addCentralBody(builder: flatbuffers.Builder, CENTRAL_BODYOffset: flatbuffers.Offset): void;
    static addSurfaceGravityMS2(builder: flatbuffers.Builder, SURFACE_GRAVITY_M_S2: number): void;
    static addAtmosphericDensityKgM3(builder: flatbuffers.Builder, ATMOSPHERIC_DENSITY_KG_M3: number): void;
    static addAmbientPressurePa(builder: flatbuffers.Builder, AMBIENT_PRESSURE_PA: number): void;
    static addAmbientTempK(builder: flatbuffers.Builder, AMBIENT_TEMP_K: number): void;
    static addGasComposition(builder: flatbuffers.Builder, GAS_COMPOSITIONOffset: flatbuffers.Offset): void;
    static endHELPlanetaryEnvironment(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createHELPlanetaryEnvironment(builder: flatbuffers.Builder, CENTRAL_BODYOffset: flatbuffers.Offset, SURFACE_GRAVITY_M_S2: number, ATMOSPHERIC_DENSITY_KG_M3: number, AMBIENT_PRESSURE_PA: number, AMBIENT_TEMP_K: number, GAS_COMPOSITIONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): HELPlanetaryEnvironmentT;
    unpackTo(_o: HELPlanetaryEnvironmentT): void;
}
export declare class HELPlanetaryEnvironmentT implements flatbuffers.IGeneratedObject {
    CENTRAL_BODY: string | Uint8Array | null;
    SURFACE_GRAVITY_M_S2: number;
    ATMOSPHERIC_DENSITY_KG_M3: number;
    AMBIENT_PRESSURE_PA: number;
    AMBIENT_TEMP_K: number;
    GAS_COMPOSITION: string | Uint8Array | null;
    constructor(CENTRAL_BODY?: string | Uint8Array | null, SURFACE_GRAVITY_M_S2?: number, ATMOSPHERIC_DENSITY_KG_M3?: number, AMBIENT_PRESSURE_PA?: number, AMBIENT_TEMP_K?: number, GAS_COMPOSITION?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=HELPlanetaryEnvironment.d.ts.map