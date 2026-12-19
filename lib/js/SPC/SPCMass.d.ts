import * as flatbuffers from 'flatbuffers';
/**
 * Mass ratings, kg. Article mass, bounds, dry and wet spacecraft mass and capacities are distinct.
 */
export declare class SPCMass implements flatbuffers.IUnpackableObject<SPCMassT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCMass;
    static getRootAsSPCMass(bb: flatbuffers.ByteBuffer, obj?: SPCMass): SPCMass;
    static getSizePrefixedRootAsSPCMass(bb: flatbuffers.ByteBuffer, obj?: SPCMass): SPCMass;
    /**
     * Published nominal article mass.
     */
    MASS_KG(): number;
    MASS_MIN_KG(): number;
    MASS_MAX_KG(): number;
    /**
     * Declared tolerance of MASS_KG, percent.
     */
    MASS_TOLERANCE_PCT(): number;
    /**
     * Dry spacecraft mass.
     */
    DRY_KG(): number;
    /**
     * Reported wet spacecraft mass.
     */
    WET_KG(): number;
    /**
     * Payload capacity of a bus or deployer. Never an installed mass.
     */
    CAPACITY_KG(): number;
    /**
     * Lower bound where the capacity is a range.
     */
    CAPACITY_MIN_KG(): number;
    /**
     * Total spacecraft mass limit.
     */
    SPACECRAFT_MAX_KG(): number;
    static startSPCMass(builder: flatbuffers.Builder): void;
    static addMassKg(builder: flatbuffers.Builder, MASS_KG: number): void;
    static addMassMinKg(builder: flatbuffers.Builder, MASS_MIN_KG: number): void;
    static addMassMaxKg(builder: flatbuffers.Builder, MASS_MAX_KG: number): void;
    static addMassTolerancePct(builder: flatbuffers.Builder, MASS_TOLERANCE_PCT: number): void;
    static addDryKg(builder: flatbuffers.Builder, DRY_KG: number): void;
    static addWetKg(builder: flatbuffers.Builder, WET_KG: number): void;
    static addCapacityKg(builder: flatbuffers.Builder, CAPACITY_KG: number): void;
    static addCapacityMinKg(builder: flatbuffers.Builder, CAPACITY_MIN_KG: number): void;
    static addSpacecraftMaxKg(builder: flatbuffers.Builder, SPACECRAFT_MAX_KG: number): void;
    static endSPCMass(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCMass(builder: flatbuffers.Builder, MASS_KG: number, MASS_MIN_KG: number, MASS_MAX_KG: number, MASS_TOLERANCE_PCT: number, DRY_KG: number, WET_KG: number, CAPACITY_KG: number, CAPACITY_MIN_KG: number, SPACECRAFT_MAX_KG: number): flatbuffers.Offset;
    unpack(): SPCMassT;
    unpackTo(_o: SPCMassT): void;
}
export declare class SPCMassT implements flatbuffers.IGeneratedObject {
    MASS_KG: number;
    MASS_MIN_KG: number;
    MASS_MAX_KG: number;
    MASS_TOLERANCE_PCT: number;
    DRY_KG: number;
    WET_KG: number;
    CAPACITY_KG: number;
    CAPACITY_MIN_KG: number;
    SPACECRAFT_MAX_KG: number;
    constructor(MASS_KG?: number, MASS_MIN_KG?: number, MASS_MAX_KG?: number, MASS_TOLERANCE_PCT?: number, DRY_KG?: number, WET_KG?: number, CAPACITY_KG?: number, CAPACITY_MIN_KG?: number, SPACECRAFT_MAX_KG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCMass.d.ts.map