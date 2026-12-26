import * as flatbuffers from 'flatbuffers';
/**
 * How the ground holds a wheel. NaN: the vehicle's or the module's own value.
 */
export declare class PVSSoil implements flatbuffers.IUnpackableObject<PVSSoilT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSSoil;
    static getRootAsPVSSoil(bb: flatbuffers.ByteBuffer, obj?: PVSSoil): PVSSoil;
    static getSizePrefixedRootAsPVSSoil(bb: flatbuffers.ByteBuffer, obj?: PVSSoil): PVSSoil;
    /**
     * Coulomb friction with a rubber tire or a metal wheel on it, dimensionless.
     */
    FRICTION(): number;
    /**
     * Rolling resistance over wheel load, dimensionless.
     */
    ROLLING_RESISTANCE(): number;
    /**
     * Bekker pressure and sinkage: p = (K_C / b + K_PHI) z**N, with b the smaller
     * side of the contact patch and z the sinkage. K_C in N/m**(N+1), K_PHI in
     * N/m**(N+2), N dimensionless.
     */
    BEKKER_K_C(): number;
    BEKKER_K_PHI(): number;
    BEKKER_N(): number;
    /**
     * Mohr-Coulomb shear strength: cohesion, Pa, and friction angle, rad.
     */
    COHESION_PA(): number;
    FRICTION_ANGLE_RAD(): number;
    /**
     * Janosi shear displacement, m.
     */
    SHEAR_DISPLACEMENT_M(): number;
    /**
     * Elastic stiffness of the soil as it is unloaded, Pa/m.
     */
    ELASTIC_STIFFNESS_PA_M(): number;
    /**
     * Damping per area, Pa s/m.
     */
    DAMPING_PA_S_M(): number;
    static startPVSSoil(builder: flatbuffers.Builder): void;
    static addFriction(builder: flatbuffers.Builder, FRICTION: number): void;
    static addRollingResistance(builder: flatbuffers.Builder, ROLLING_RESISTANCE: number): void;
    static addBekkerKC(builder: flatbuffers.Builder, BEKKER_K_C: number): void;
    static addBekkerKPhi(builder: flatbuffers.Builder, BEKKER_K_PHI: number): void;
    static addBekkerN(builder: flatbuffers.Builder, BEKKER_N: number): void;
    static addCohesionPa(builder: flatbuffers.Builder, COHESION_PA: number): void;
    static addFrictionAngleRad(builder: flatbuffers.Builder, FRICTION_ANGLE_RAD: number): void;
    static addShearDisplacementM(builder: flatbuffers.Builder, SHEAR_DISPLACEMENT_M: number): void;
    static addElasticStiffnessPaM(builder: flatbuffers.Builder, ELASTIC_STIFFNESS_PA_M: number): void;
    static addDampingPaSM(builder: flatbuffers.Builder, DAMPING_PA_S_M: number): void;
    static endPVSSoil(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVSSoil(builder: flatbuffers.Builder, FRICTION: number, ROLLING_RESISTANCE: number, BEKKER_K_C: number, BEKKER_K_PHI: number, BEKKER_N: number, COHESION_PA: number, FRICTION_ANGLE_RAD: number, SHEAR_DISPLACEMENT_M: number, ELASTIC_STIFFNESS_PA_M: number, DAMPING_PA_S_M: number): flatbuffers.Offset;
    unpack(): PVSSoilT;
    unpackTo(_o: PVSSoilT): void;
}
export declare class PVSSoilT implements flatbuffers.IGeneratedObject {
    FRICTION: number;
    ROLLING_RESISTANCE: number;
    BEKKER_K_C: number;
    BEKKER_K_PHI: number;
    BEKKER_N: number;
    COHESION_PA: number;
    FRICTION_ANGLE_RAD: number;
    SHEAR_DISPLACEMENT_M: number;
    ELASTIC_STIFFNESS_PA_M: number;
    DAMPING_PA_S_M: number;
    constructor(FRICTION?: number, ROLLING_RESISTANCE?: number, BEKKER_K_C?: number, BEKKER_K_PHI?: number, BEKKER_N?: number, COHESION_PA?: number, FRICTION_ANGLE_RAD?: number, SHEAR_DISPLACEMENT_M?: number, ELASTIC_STIFFNESS_PA_M?: number, DAMPING_PA_S_M?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSSoil.d.ts.map