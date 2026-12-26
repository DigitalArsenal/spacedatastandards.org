import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
/**
 * The air around the vehicle. What is NaN or absent the module takes from its
 * own standard atmosphere and says so in PVSOutput.AIR_BASIS.
 */
export declare class PVSAir implements flatbuffers.IUnpackableObject<PVSAirT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSAir;
    static getRootAsPVSAir(bb: flatbuffers.ByteBuffer, obj?: PVSAir): PVSAir;
    static getSizePrefixedRootAsPVSAir(bb: flatbuffers.ByteBuffer, obj?: PVSAir): PVSAir;
    /**
     * kg/m**3; 0 is vacuum.
     */
    DENSITY_KG_M3(): number;
    /**
     * Static pressure, Pa.
     */
    PRESSURE_PA(): number;
    /**
     * Static temperature, K.
     */
    TEMPERATURE_K(): number;
    SPEED_OF_SOUND_M_S(): number;
    /**
     * Velocity of the air relative to the ground, m/s: +X toward the east, +Y
     * toward the north, +Z up, at the vehicle. A wind from the west has a
     * positive X.
     */
    WIND_ENU_M_S(obj?: PVSVector): PVSVector | null;
    static startPVSAir(builder: flatbuffers.Builder): void;
    static addDensityKgM3(builder: flatbuffers.Builder, DENSITY_KG_M3: number): void;
    static addPressurePa(builder: flatbuffers.Builder, PRESSURE_PA: number): void;
    static addTemperatureK(builder: flatbuffers.Builder, TEMPERATURE_K: number): void;
    static addSpeedOfSoundMS(builder: flatbuffers.Builder, SPEED_OF_SOUND_M_S: number): void;
    static addWindEnuMS(builder: flatbuffers.Builder, WIND_ENU_M_SOffset: flatbuffers.Offset): void;
    static endPVSAir(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSAirT;
    unpackTo(_o: PVSAirT): void;
}
export declare class PVSAirT implements flatbuffers.IGeneratedObject {
    DENSITY_KG_M3: number;
    PRESSURE_PA: number;
    TEMPERATURE_K: number;
    SPEED_OF_SOUND_M_S: number;
    WIND_ENU_M_S: PVSVectorT | null;
    constructor(DENSITY_KG_M3?: number, PRESSURE_PA?: number, TEMPERATURE_K?: number, SPEED_OF_SOUND_M_S?: number, WIND_ENU_M_S?: PVSVectorT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSAir.d.ts.map