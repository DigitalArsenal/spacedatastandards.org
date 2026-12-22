import * as flatbuffers from 'flatbuffers';
import { pftMatter } from './pftMatter.js';
/**
 * One kind of matter of the trail and how it meets light.
 */
export declare class PFTConstituent implements flatbuffers.IUnpackableObject<PFTConstituentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PFTConstituent;
    static getRootAsPFTConstituent(bb: flatbuffers.ByteBuffer, obj?: PFTConstituent): PFTConstituent;
    static getSizePrefixedRootAsPFTConstituent(bb: flatbuffers.ByteBuffer, obj?: PFTConstituent): PFTConstituent;
    /**
     * Kind of matter. One entry for each kind in the record.
     */
    MATTER(): pftMatter;
    /**
     * Effective radius of the particles, m. NaN: not stated.
     */
    EFFECTIVE_RADIUS_M(): number;
    /**
     * Density of a particle, kg/m^3. NaN: not stated.
     */
    PARTICLE_DENSITY_KG_PER_M3(): number;
    /**
     * Wavelength of the figures below, um. NaN: not stated.
     */
    WAVELENGTH_UM(): number;
    /**
     * Extinction cross-section per mass, m^2/kg. NaN: not stated.
     */
    MASS_EXTINCTION_M2_PER_KG(): number;
    /**
     * Share of the extinction that is scattering, 0 to 1. NaN: not stated.
     */
    SINGLE_SCATTERING_ALBEDO(): number;
    /**
     * Mean cosine of the scattering angle, -1 to 1. NaN: not stated.
     */
    ASYMMETRY(): number;
    /**
     * Source of the figures.
     */
    SOURCE(): string | null;
    SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startPFTConstituent(builder: flatbuffers.Builder): void;
    static addMatter(builder: flatbuffers.Builder, MATTER: pftMatter): void;
    static addEffectiveRadiusM(builder: flatbuffers.Builder, EFFECTIVE_RADIUS_M: number): void;
    static addParticleDensityKgPerM3(builder: flatbuffers.Builder, PARTICLE_DENSITY_KG_PER_M3: number): void;
    static addWavelengthUm(builder: flatbuffers.Builder, WAVELENGTH_UM: number): void;
    static addMassExtinctionM2PerKg(builder: flatbuffers.Builder, MASS_EXTINCTION_M2_PER_KG: number): void;
    static addSingleScatteringAlbedo(builder: flatbuffers.Builder, SINGLE_SCATTERING_ALBEDO: number): void;
    static addAsymmetry(builder: flatbuffers.Builder, ASYMMETRY: number): void;
    static addSource(builder: flatbuffers.Builder, SOURCEOffset: flatbuffers.Offset): void;
    static endPFTConstituent(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPFTConstituent(builder: flatbuffers.Builder, MATTER: pftMatter, EFFECTIVE_RADIUS_M: number, PARTICLE_DENSITY_KG_PER_M3: number, WAVELENGTH_UM: number, MASS_EXTINCTION_M2_PER_KG: number, SINGLE_SCATTERING_ALBEDO: number, ASYMMETRY: number, SOURCEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PFTConstituentT;
    unpackTo(_o: PFTConstituentT): void;
}
export declare class PFTConstituentT implements flatbuffers.IGeneratedObject {
    MATTER: pftMatter;
    EFFECTIVE_RADIUS_M: number;
    PARTICLE_DENSITY_KG_PER_M3: number;
    WAVELENGTH_UM: number;
    MASS_EXTINCTION_M2_PER_KG: number;
    SINGLE_SCATTERING_ALBEDO: number;
    ASYMMETRY: number;
    SOURCE: string | Uint8Array | null;
    constructor(MATTER?: pftMatter, EFFECTIVE_RADIUS_M?: number, PARTICLE_DENSITY_KG_PER_M3?: number, WAVELENGTH_UM?: number, MASS_EXTINCTION_M2_PER_KG?: number, SINGLE_SCATTERING_ALBEDO?: number, ASYMMETRY?: number, SOURCE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PFTConstituent.d.ts.map