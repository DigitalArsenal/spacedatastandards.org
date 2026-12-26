import * as flatbuffers from 'flatbuffers';
/**
 * The cosmological model that derived distances and times were computed with.
 * Density parameters are present-day fractions of the critical density and sum to 1.
 * NaN means not stated.
 */
export declare class ssyCosmology implements flatbuffers.IUnpackableObject<ssyCosmologyT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ssyCosmology;
    static getRootAsssyCosmology(bb: flatbuffers.ByteBuffer, obj?: ssyCosmology): ssyCosmology;
    static getSizePrefixedRootAsssyCosmology(bb: flatbuffers.ByteBuffer, obj?: ssyCosmology): ssyCosmology;
    /**
     * Name of the parameter set, e.g. Planck18.
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Hubble constant, km/s/Mpc.
     */
    H0_KM_S_MPC(): number;
    /**
     * Matter.
     */
    OMEGA_M(): number;
    /**
     * Dark energy (cosmological constant).
     */
    OMEGA_LAMBDA(): number;
    /**
     * Curvature; 0 for a flat model.
     */
    OMEGA_K(): number;
    /**
     * Radiation and neutrinos.
     */
    OMEGA_R(): number;
    static startssyCosmology(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addH0KmSMpc(builder: flatbuffers.Builder, H0_KM_S_MPC: number): void;
    static addOmegaM(builder: flatbuffers.Builder, OMEGA_M: number): void;
    static addOmegaLambda(builder: flatbuffers.Builder, OMEGA_LAMBDA: number): void;
    static addOmegaK(builder: flatbuffers.Builder, OMEGA_K: number): void;
    static addOmegaR(builder: flatbuffers.Builder, OMEGA_R: number): void;
    static endssyCosmology(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createssyCosmology(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, H0_KM_S_MPC: number, OMEGA_M: number, OMEGA_LAMBDA: number, OMEGA_K: number, OMEGA_R: number): flatbuffers.Offset;
    unpack(): ssyCosmologyT;
    unpackTo(_o: ssyCosmologyT): void;
}
export declare class ssyCosmologyT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    H0_KM_S_MPC: number;
    OMEGA_M: number;
    OMEGA_LAMBDA: number;
    OMEGA_K: number;
    OMEGA_R: number;
    constructor(NAME?: string | Uint8Array | null, H0_KM_S_MPC?: number, OMEGA_M?: number, OMEGA_LAMBDA?: number, OMEGA_K?: number, OMEGA_R?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ssyCosmology.d.ts.map