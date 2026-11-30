import * as flatbuffers from 'flatbuffers';
import { mplReefStage, mplReefStageT } from './mplReefStage.js';
/**
 * One parachute stage of a descent (a drogue, the mains): COUNT identical
 * canopies deployed together. Every number is stated (none has a default
 * but RELEASED_AT_NEXT); the request's PARACHUTE_SOURCE says where they
 * come from.
 */
export declare class mplParachute implements flatbuffers.IUnpackableObject<mplParachuteT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplParachute;
    static getRootAsmplParachute(bb: flatbuffers.ByteBuffer, obj?: mplParachute): mplParachute;
    static getSizePrefixedRootAsmplParachute(bb: flatbuffers.ByteBuffer, obj?: mplParachute): mplParachute;
    /**
     * The stage's name (drogue, main).
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canopies in the stage.
     */
    COUNT(): number;
    /**
     * One canopy's nominal diameter D0, m: its nominal area is pi D0^2 / 4.
     */
    NOMINAL_DIAMETER_M(): number;
    /**
     * One fully open canopy's drag coefficient on its nominal area (CD0).
     */
    DRAG_COEFFICIENT(): number;
    /**
     * The stage deploys as the vehicle descends through this height above
     * the landing ground (the request's END_ALTITUDE_KM), m.
     */
    DEPLOY_HEIGHT_M(): number;
    /**
     * From deploy to the canopy open (to its first reefed step, or fully),
     * and from one reefed step to the next, s: the drag area grows linearly
     * over it. 0 opens at once.
     */
    INFLATION_S(): number;
    /**
     * The reefed steps after deploy, in order; empty: the canopy opens fully.
     */
    REEFING(index: number, obj?: mplReefStage): mplReefStage | null;
    reefingLength(): number;
    /**
     * Cut away when the next stage deploys (a drogue released as the mains
     * deploy); false: it stays on to the ground.
     */
    RELEASED_AT_NEXT(): boolean;
    static startmplParachute(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addCount(builder: flatbuffers.Builder, COUNT: number): void;
    static addNominalDiameterM(builder: flatbuffers.Builder, NOMINAL_DIAMETER_M: number): void;
    static addDragCoefficient(builder: flatbuffers.Builder, DRAG_COEFFICIENT: number): void;
    static addDeployHeightM(builder: flatbuffers.Builder, DEPLOY_HEIGHT_M: number): void;
    static addInflationS(builder: flatbuffers.Builder, INFLATION_S: number): void;
    static addReefing(builder: flatbuffers.Builder, REEFINGOffset: flatbuffers.Offset): void;
    static createReefingVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReefingVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReleasedAtNext(builder: flatbuffers.Builder, RELEASED_AT_NEXT: boolean): void;
    static endmplParachute(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createmplParachute(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset, COUNT: number, NOMINAL_DIAMETER_M: number, DRAG_COEFFICIENT: number, DEPLOY_HEIGHT_M: number, INFLATION_S: number, REEFINGOffset: flatbuffers.Offset, RELEASED_AT_NEXT: boolean): flatbuffers.Offset;
    unpack(): mplParachuteT;
    unpackTo(_o: mplParachuteT): void;
}
export declare class mplParachuteT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    COUNT: number;
    NOMINAL_DIAMETER_M: number;
    DRAG_COEFFICIENT: number;
    DEPLOY_HEIGHT_M: number;
    INFLATION_S: number;
    REEFING: (mplReefStageT)[];
    RELEASED_AT_NEXT: boolean;
    constructor(NAME?: string | Uint8Array | null, COUNT?: number, NOMINAL_DIAMETER_M?: number, DRAG_COEFFICIENT?: number, DEPLOY_HEIGHT_M?: number, INFLATION_S?: number, REEFING?: (mplReefStageT)[], RELEASED_AT_NEXT?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplParachute.d.ts.map