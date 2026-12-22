import * as flatbuffers from 'flatbuffers';
import { PFTLoad, PFTLoadT } from './PFTLoad.js';
import { pftReleaseShape } from './pftReleaseShape.js';
/**
 * One piece of the trail.
 */
export declare class PFTPuff implements flatbuffers.IUnpackableObject<PFTPuffT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PFTPuff;
    static getRootAsPFTPuff(bb: flatbuffers.ByteBuffer, obj?: PFTPuff): PFTPuff;
    static getSizePrefixedRootAsPFTPuff(bb: flatbuffers.ByteBuffer, obj?: PFTPuff): PFTPuff;
    /**
     * Release time, s after EPOCH: when the source passed the puff's middle.
     */
    RELEASE_TIME_S(): number;
    /**
     * Geodetic latitude of the release place, degrees, WGS 84. The release
     * place is where the matter came to rest against the air, or joined a
     * cloud that was there. A rocket's exhaust runs backward when it leaves the
     * nozzle, and comes to rest behind the place where it was let out.
     */
    LATITUDE_DEG(): number;
    /**
     * Longitude of the release place, degrees east.
     */
    LONGITUDE_DEG(): number;
    /**
     * Height of the release place above the WGS 84 ellipsoid, m.
     */
    ALTITUDE_M(): number;
    /**
     * How it was released.
     */
    SHAPE(): pftReleaseShape;
    /**
     * Stage or part of the source that released it, counted from 1. 0: not
     * stated.
     */
    STAGE_NUMBER(): number;
    /**
     * Everything released into the puff, gas included, kg.
     */
    RELEASED_MASS_KG(): number;
    /**
     * Half of the puff's length along the path, to the east, m. Lines of
     * neighbours may overlap; see the header.
     */
    AXIS_E_M(): number;
    /**
     * Half of the puff's length along the path, to the north, m.
     */
    AXIS_N_M(): number;
    /**
     * Half of the puff's length along the path, upward, m.
     */
    AXIS_U_M(): number;
    /**
     * Radius once the matter has expanded to the pressure of the air, m.
     */
    INITIAL_RADIUS_M(): number;
    /**
     * Exponent n of the growth law: 3 for a line that rises by itself, 4 for a
     * ball and for a line that a ball takes up.
     */
    GROWTH_EXPONENT(): number;
    /**
     * Coefficient of the growth law, m^n/s^2: the push of the puff's heat.
     */
    GROWTH_COEFFICIENT(): number;
    /**
     * Frequency at which the air's layering stops the rise, 1/s. 0: air that
     * does not resist.
     */
    STABILITY_PER_S(): number;
    /**
     * Age at which the rise ends, s.
     */
    RISE_END_S(): number;
    /**
     * Growth of the radius per metre of rise. Never 0.
     */
    ENTRAINMENT(): number;
    /**
     * Turbulent diffusivity along the horizontal, m^2/s.
     */
    DIFFUSIVITY_H_M2_PER_S(): number;
    /**
     * Turbulent and molecular diffusivity along the vertical, m^2/s.
     */
    DIFFUSIVITY_V_M2_PER_S(): number;
    /**
     * Speed at which larger eddies widen the puff along the horizontal, m/s,
     * as a standard deviation.
     */
    EXPANSION_H_M_PER_S(): number;
    /**
     * Whether the wind of this puff was given. false: it was not. Where wind was
     * given at other heights, the nearest of it is held here, and ASSUMPTIONS
     * names the heights. Where none was given at all, the wind and shear below
     * are 0 because nothing is known, not because the air is calm.
     */
    WIND_KNOWN(): boolean;
    /**
     * Eastward wind while the puff rises, m/s.
     */
    RISE_WIND_E_M_PER_S(): number;
    /**
     * Northward wind while the puff rises, m/s.
     */
    RISE_WIND_N_M_PER_S(): number;
    /**
     * Eastward wind after the rise, m/s: the mean over the heights that the
     * puff then fills.
     */
    WIND_E_M_PER_S(): number;
    /**
     * Northward wind after the rise, m/s: the mean over the same heights.
     */
    WIND_N_M_PER_S(): number;
    /**
     * Change of the eastward wind along the line per metre of height, 1/s. The
     * ends of a line go with the winds of its neighbours, which keeps the trail
     * whole.
     */
    SHEAR_E_PER_S(): number;
    /**
     * Change of the northward wind along the line per metre of height, 1/s.
     */
    SHEAR_N_PER_S(): number;
    /**
     * Matter in the puff, one entry for each kind.
     */
    LOADS(index: number, obj?: PFTLoad): PFTLoad | null;
    loadsLength(): number;
    /**
     * Age after which the optical depth across the trail at the puff's middle,
     * overlapping neighbours included, stays under the record's
     * VISIBLE_OPTICAL_DEPTH, s. Infinite: beyond what the
     * producer looked at. NaN: not worked out.
     */
    VISIBLE_UNTIL_S(): number;
    /**
     * Dispersion of the matter along a rising column: its coefficient over the
     * column's radius and speed. 0: none, as for a ball.
     */
    RISE_DISPERSION(): number;
    /**
     * Time over which the puff's matter came out, s, with RELEASE_TIME_S in its
     * middle: for a line, from the source's passing of its tail to its passing
     * of its head; for a ball, the time it was fed. Before the release is
     * complete, only the share already released exists; see the header. 0: not
     * stated.
     */
    RELEASE_DURATION_S(): number;
    static startPFTPuff(builder: flatbuffers.Builder): void;
    static addReleaseTimeS(builder: flatbuffers.Builder, RELEASE_TIME_S: number): void;
    static addLatitudeDeg(builder: flatbuffers.Builder, LATITUDE_DEG: number): void;
    static addLongitudeDeg(builder: flatbuffers.Builder, LONGITUDE_DEG: number): void;
    static addAltitudeM(builder: flatbuffers.Builder, ALTITUDE_M: number): void;
    static addShape(builder: flatbuffers.Builder, SHAPE: pftReleaseShape): void;
    static addStageNumber(builder: flatbuffers.Builder, STAGE_NUMBER: number): void;
    static addReleasedMassKg(builder: flatbuffers.Builder, RELEASED_MASS_KG: number): void;
    static addAxisEM(builder: flatbuffers.Builder, AXIS_E_M: number): void;
    static addAxisNM(builder: flatbuffers.Builder, AXIS_N_M: number): void;
    static addAxisUM(builder: flatbuffers.Builder, AXIS_U_M: number): void;
    static addInitialRadiusM(builder: flatbuffers.Builder, INITIAL_RADIUS_M: number): void;
    static addGrowthExponent(builder: flatbuffers.Builder, GROWTH_EXPONENT: number): void;
    static addGrowthCoefficient(builder: flatbuffers.Builder, GROWTH_COEFFICIENT: number): void;
    static addStabilityPerS(builder: flatbuffers.Builder, STABILITY_PER_S: number): void;
    static addRiseEndS(builder: flatbuffers.Builder, RISE_END_S: number): void;
    static addEntrainment(builder: flatbuffers.Builder, ENTRAINMENT: number): void;
    static addDiffusivityHM2PerS(builder: flatbuffers.Builder, DIFFUSIVITY_H_M2_PER_S: number): void;
    static addDiffusivityVM2PerS(builder: flatbuffers.Builder, DIFFUSIVITY_V_M2_PER_S: number): void;
    static addExpansionHMPerS(builder: flatbuffers.Builder, EXPANSION_H_M_PER_S: number): void;
    static addWindKnown(builder: flatbuffers.Builder, WIND_KNOWN: boolean): void;
    static addRiseWindEMPerS(builder: flatbuffers.Builder, RISE_WIND_E_M_PER_S: number): void;
    static addRiseWindNMPerS(builder: flatbuffers.Builder, RISE_WIND_N_M_PER_S: number): void;
    static addWindEMPerS(builder: flatbuffers.Builder, WIND_E_M_PER_S: number): void;
    static addWindNMPerS(builder: flatbuffers.Builder, WIND_N_M_PER_S: number): void;
    static addShearEPerS(builder: flatbuffers.Builder, SHEAR_E_PER_S: number): void;
    static addShearNPerS(builder: flatbuffers.Builder, SHEAR_N_PER_S: number): void;
    static addLoads(builder: flatbuffers.Builder, LOADSOffset: flatbuffers.Offset): void;
    static createLoadsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startLoadsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addVisibleUntilS(builder: flatbuffers.Builder, VISIBLE_UNTIL_S: number): void;
    static addRiseDispersion(builder: flatbuffers.Builder, RISE_DISPERSION: number): void;
    static addReleaseDurationS(builder: flatbuffers.Builder, RELEASE_DURATION_S: number): void;
    static endPFTPuff(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPFTPuff(builder: flatbuffers.Builder, RELEASE_TIME_S: number, LATITUDE_DEG: number, LONGITUDE_DEG: number, ALTITUDE_M: number, SHAPE: pftReleaseShape, STAGE_NUMBER: number, RELEASED_MASS_KG: number, AXIS_E_M: number, AXIS_N_M: number, AXIS_U_M: number, INITIAL_RADIUS_M: number, GROWTH_EXPONENT: number, GROWTH_COEFFICIENT: number, STABILITY_PER_S: number, RISE_END_S: number, ENTRAINMENT: number, DIFFUSIVITY_H_M2_PER_S: number, DIFFUSIVITY_V_M2_PER_S: number, EXPANSION_H_M_PER_S: number, WIND_KNOWN: boolean, RISE_WIND_E_M_PER_S: number, RISE_WIND_N_M_PER_S: number, WIND_E_M_PER_S: number, WIND_N_M_PER_S: number, SHEAR_E_PER_S: number, SHEAR_N_PER_S: number, LOADSOffset: flatbuffers.Offset, VISIBLE_UNTIL_S: number, RISE_DISPERSION: number, RELEASE_DURATION_S: number): flatbuffers.Offset;
    unpack(): PFTPuffT;
    unpackTo(_o: PFTPuffT): void;
}
export declare class PFTPuffT implements flatbuffers.IGeneratedObject {
    RELEASE_TIME_S: number;
    LATITUDE_DEG: number;
    LONGITUDE_DEG: number;
    ALTITUDE_M: number;
    SHAPE: pftReleaseShape;
    STAGE_NUMBER: number;
    RELEASED_MASS_KG: number;
    AXIS_E_M: number;
    AXIS_N_M: number;
    AXIS_U_M: number;
    INITIAL_RADIUS_M: number;
    GROWTH_EXPONENT: number;
    GROWTH_COEFFICIENT: number;
    STABILITY_PER_S: number;
    RISE_END_S: number;
    ENTRAINMENT: number;
    DIFFUSIVITY_H_M2_PER_S: number;
    DIFFUSIVITY_V_M2_PER_S: number;
    EXPANSION_H_M_PER_S: number;
    WIND_KNOWN: boolean;
    RISE_WIND_E_M_PER_S: number;
    RISE_WIND_N_M_PER_S: number;
    WIND_E_M_PER_S: number;
    WIND_N_M_PER_S: number;
    SHEAR_E_PER_S: number;
    SHEAR_N_PER_S: number;
    LOADS: (PFTLoadT)[];
    VISIBLE_UNTIL_S: number;
    RISE_DISPERSION: number;
    RELEASE_DURATION_S: number;
    constructor(RELEASE_TIME_S?: number, LATITUDE_DEG?: number, LONGITUDE_DEG?: number, ALTITUDE_M?: number, SHAPE?: pftReleaseShape, STAGE_NUMBER?: number, RELEASED_MASS_KG?: number, AXIS_E_M?: number, AXIS_N_M?: number, AXIS_U_M?: number, INITIAL_RADIUS_M?: number, GROWTH_EXPONENT?: number, GROWTH_COEFFICIENT?: number, STABILITY_PER_S?: number, RISE_END_S?: number, ENTRAINMENT?: number, DIFFUSIVITY_H_M2_PER_S?: number, DIFFUSIVITY_V_M2_PER_S?: number, EXPANSION_H_M_PER_S?: number, WIND_KNOWN?: boolean, RISE_WIND_E_M_PER_S?: number, RISE_WIND_N_M_PER_S?: number, WIND_E_M_PER_S?: number, WIND_N_M_PER_S?: number, SHEAR_E_PER_S?: number, SHEAR_N_PER_S?: number, LOADS?: (PFTLoadT)[], VISIBLE_UNTIL_S?: number, RISE_DISPERSION?: number, RELEASE_DURATION_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PFTPuff.d.ts.map