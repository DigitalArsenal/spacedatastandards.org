import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
/**
 * Deterministic ocean sea-state summary passed to WASM buoyancy solvers (matches OceanSpectrum.cpp).
 */
export declare class PVSOceanState implements flatbuffers.IUnpackableObject<PVSOceanStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSOceanState;
    static getRootAsPVSOceanState(bb: flatbuffers.ByteBuffer, obj?: PVSOceanState): PVSOceanState;
    static getSizePrefixedRootAsPVSOceanState(bb: flatbuffers.ByteBuffer, obj?: PVSOceanState): PVSOceanState;
    /**
     * True when vehicle position lies over navigable ocean water.
     */
    OVER_WATER(): boolean;
    /**
     * Local mean sea-surface elevation above reference ellipsoid, m.
     */
    MEAN_SURFACE_HEIGHT_M(): number;
    /**
     * Local instantaneous displaced wave height above mean surface, m.
     */
    WAVE_HEIGHT_M(): number;
    /**
     * Local wave surface outward normal in body-fixed ENU axes.
     */
    WAVE_NORMAL_ENU(obj?: PVSVector): PVSVector | null;
    /**
     * Local orbital water particle velocity in ENU axes, m/s.
     */
    WATER_VELOCITY_ENU_M_S(obj?: PVSVector): PVSVector | null;
    /**
     * Significant wave height (Hs) driving sea state, m.
     */
    SIGNIFICANT_WAVE_HEIGHT_M(): number;
    /**
     * Surface wind speed and heading used by JONSWAP spectrum, m/s and rad.
     */
    WIND_SPEED_M_S(): number;
    WIND_HEADING_RAD(): number;
    static startPVSOceanState(builder: flatbuffers.Builder): void;
    static addOverWater(builder: flatbuffers.Builder, OVER_WATER: boolean): void;
    static addMeanSurfaceHeightM(builder: flatbuffers.Builder, MEAN_SURFACE_HEIGHT_M: number): void;
    static addWaveHeightM(builder: flatbuffers.Builder, WAVE_HEIGHT_M: number): void;
    static addWaveNormalEnu(builder: flatbuffers.Builder, WAVE_NORMAL_ENUOffset: flatbuffers.Offset): void;
    static addWaterVelocityEnuMS(builder: flatbuffers.Builder, WATER_VELOCITY_ENU_M_SOffset: flatbuffers.Offset): void;
    static addSignificantWaveHeightM(builder: flatbuffers.Builder, SIGNIFICANT_WAVE_HEIGHT_M: number): void;
    static addWindSpeedMS(builder: flatbuffers.Builder, WIND_SPEED_M_S: number): void;
    static addWindHeadingRad(builder: flatbuffers.Builder, WIND_HEADING_RAD: number): void;
    static endPVSOceanState(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSOceanStateT;
    unpackTo(_o: PVSOceanStateT): void;
}
export declare class PVSOceanStateT implements flatbuffers.IGeneratedObject {
    OVER_WATER: boolean;
    MEAN_SURFACE_HEIGHT_M: number;
    WAVE_HEIGHT_M: number;
    WAVE_NORMAL_ENU: PVSVectorT | null;
    WATER_VELOCITY_ENU_M_S: PVSVectorT | null;
    SIGNIFICANT_WAVE_HEIGHT_M: number;
    WIND_SPEED_M_S: number;
    WIND_HEADING_RAD: number;
    constructor(OVER_WATER?: boolean, MEAN_SURFACE_HEIGHT_M?: number, WAVE_HEIGHT_M?: number, WAVE_NORMAL_ENU?: PVSVectorT | null, WATER_VELOCITY_ENU_M_S?: PVSVectorT | null, SIGNIFICANT_WAVE_HEIGHT_M?: number, WIND_SPEED_M_S?: number, WIND_HEADING_RAD?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSOceanState.d.ts.map