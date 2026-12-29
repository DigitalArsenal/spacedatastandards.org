import * as flatbuffers from 'flatbuffers';
/**
 * One aerodynamic polar point (Mach, angle of attack, Cd, Cl, L/D) for full-force atmospheric flight.
 * NaN means not stated.
 */
export declare class ROCAeroPolarPoint implements flatbuffers.IUnpackableObject<ROCAeroPolarPointT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ROCAeroPolarPoint;
    static getRootAsROCAeroPolarPoint(bb: flatbuffers.ByteBuffer, obj?: ROCAeroPolarPoint): ROCAeroPolarPoint;
    static getSizePrefixedRootAsROCAeroPolarPoint(bb: flatbuffers.ByteBuffer, obj?: ROCAeroPolarPoint): ROCAeroPolarPoint;
    /**
     * Freestream Mach number.
     */
    MACH(): number;
    /**
     * Angle of attack, degrees.
     */
    ALPHA_DEG(): number;
    /**
     * Drag coefficient referenced to REFERENCE_AREA_M2.
     */
    CD(): number;
    /**
     * Lift coefficient referenced to REFERENCE_AREA_M2.
     */
    CL(): number;
    /**
     * Lift-to-drag ratio at this flight condition.
     */
    L_OVER_D(): number;
    static startROCAeroPolarPoint(builder: flatbuffers.Builder): void;
    static addMach(builder: flatbuffers.Builder, MACH: number): void;
    static addAlphaDeg(builder: flatbuffers.Builder, ALPHA_DEG: number): void;
    static addCd(builder: flatbuffers.Builder, CD: number): void;
    static addCl(builder: flatbuffers.Builder, CL: number): void;
    static addLOverD(builder: flatbuffers.Builder, L_OVER_D: number): void;
    static endROCAeroPolarPoint(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createROCAeroPolarPoint(builder: flatbuffers.Builder, MACH: number, ALPHA_DEG: number, CD: number, CL: number, L_OVER_D: number): flatbuffers.Offset;
    unpack(): ROCAeroPolarPointT;
    unpackTo(_o: ROCAeroPolarPointT): void;
}
export declare class ROCAeroPolarPointT implements flatbuffers.IGeneratedObject {
    MACH: number;
    ALPHA_DEG: number;
    CD: number;
    CL: number;
    L_OVER_D: number;
    constructor(MACH?: number, ALPHA_DEG?: number, CD?: number, CL?: number, L_OVER_D?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ROCAeroPolarPoint.d.ts.map