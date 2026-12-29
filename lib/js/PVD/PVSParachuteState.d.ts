import * as flatbuffers from 'flatbuffers';
import { PVSQuaternion, PVSQuaternionT } from './PVSQuaternion.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsParachutePhase } from './pvsParachutePhase.js';
/**
 * Live physical state of one parachute canopy for single-draw instanced ParachuteBatch rendering.
 */
export declare class PVSParachuteState implements flatbuffers.IUnpackableObject<PVSParachuteStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSParachuteState;
    static getRootAsPVSParachuteState(bb: flatbuffers.ByteBuffer, obj?: PVSParachuteState): PVSParachuteState;
    static getSizePrefixedRootAsPVSParachuteState(bb: flatbuffers.ByteBuffer, obj?: PVSParachuteState): PVSParachuteState;
    CHUTE_INDEX(): number;
    PHASE(): pvsParachutePhase;
    /**
     * Canopy inflation fraction [0, 1].
     */
    INFLATION_FRACTION(): number;
    /**
     * Riser attachment point in body axes, m.
     */
    ANCHOR_BODY_M(obj?: PVSVector): PVSVector | null;
    /**
     * Canopy axis orientation in body axes (from anchor toward canopy apex).
     */
    CANOPY_TO_BODY(obj?: PVSQuaternion): PVSQuaternion | null;
    /**
     * Effective inflated canopy radius and riser length, m.
     */
    CANOPY_RADIUS_M(): number;
    RISER_LENGTH_M(): number;
    /**
     * Current aerodynamic tension on risers, N.
     */
    TENSION_N(): number;
    static startPVSParachuteState(builder: flatbuffers.Builder): void;
    static addChuteIndex(builder: flatbuffers.Builder, CHUTE_INDEX: number): void;
    static addPhase(builder: flatbuffers.Builder, PHASE: pvsParachutePhase): void;
    static addInflationFraction(builder: flatbuffers.Builder, INFLATION_FRACTION: number): void;
    static addAnchorBodyM(builder: flatbuffers.Builder, ANCHOR_BODY_MOffset: flatbuffers.Offset): void;
    static addCanopyToBody(builder: flatbuffers.Builder, CANOPY_TO_BODYOffset: flatbuffers.Offset): void;
    static addCanopyRadiusM(builder: flatbuffers.Builder, CANOPY_RADIUS_M: number): void;
    static addRiserLengthM(builder: flatbuffers.Builder, RISER_LENGTH_M: number): void;
    static addTensionN(builder: flatbuffers.Builder, TENSION_N: number): void;
    static endPVSParachuteState(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSParachuteStateT;
    unpackTo(_o: PVSParachuteStateT): void;
}
export declare class PVSParachuteStateT implements flatbuffers.IGeneratedObject {
    CHUTE_INDEX: number;
    PHASE: pvsParachutePhase;
    INFLATION_FRACTION: number;
    ANCHOR_BODY_M: PVSVectorT | null;
    CANOPY_TO_BODY: PVSQuaternionT | null;
    CANOPY_RADIUS_M: number;
    RISER_LENGTH_M: number;
    TENSION_N: number;
    constructor(CHUTE_INDEX?: number, PHASE?: pvsParachutePhase, INFLATION_FRACTION?: number, ANCHOR_BODY_M?: PVSVectorT | null, CANOPY_TO_BODY?: PVSQuaternionT | null, CANOPY_RADIUS_M?: number, RISER_LENGTH_M?: number, TENSION_N?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSParachuteState.d.ts.map