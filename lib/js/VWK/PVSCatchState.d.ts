import * as flatbuffers from 'flatbuffers';
import { PVSVector, PVSVectorT } from './PVSVector.js';
import { pvsCatchPhase } from './pvsCatchPhase.js';
/**
 * Live booster tower catch-arm state.
 */
export declare class PVSCatchState implements flatbuffers.IUnpackableObject<PVSCatchStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSCatchState;
    static getRootAsPVSCatchState(bb: flatbuffers.ByteBuffer, obj?: PVSCatchState): PVSCatchState;
    static getSizePrefixedRootAsPVSCatchState(bb: flatbuffers.ByteBuffer, obj?: PVSCatchState): PVSCatchState;
    PHASE(): pvsCatchPhase;
    TOWER_SITE_ID(): string | null;
    TOWER_SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Lateral and vertical offset from nominal catch point, m.
     */
    OFFSET_TOWER_M(obj?: PVSVector): PVSVector | null;
    CLOSING_SPEED_M_S(): number;
    ARM_CLOSURE_FRACTION(): number;
    static startPVSCatchState(builder: flatbuffers.Builder): void;
    static addPhase(builder: flatbuffers.Builder, PHASE: pvsCatchPhase): void;
    static addTowerSiteId(builder: flatbuffers.Builder, TOWER_SITE_IDOffset: flatbuffers.Offset): void;
    static addOffsetTowerM(builder: flatbuffers.Builder, OFFSET_TOWER_MOffset: flatbuffers.Offset): void;
    static addClosingSpeedMS(builder: flatbuffers.Builder, CLOSING_SPEED_M_S: number): void;
    static addArmClosureFraction(builder: flatbuffers.Builder, ARM_CLOSURE_FRACTION: number): void;
    static endPVSCatchState(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSCatchStateT;
    unpackTo(_o: PVSCatchStateT): void;
}
export declare class PVSCatchStateT implements flatbuffers.IGeneratedObject {
    PHASE: pvsCatchPhase;
    TOWER_SITE_ID: string | Uint8Array | null;
    OFFSET_TOWER_M: PVSVectorT | null;
    CLOSING_SPEED_M_S: number;
    ARM_CLOSURE_FRACTION: number;
    constructor(PHASE?: pvsCatchPhase, TOWER_SITE_ID?: string | Uint8Array | null, OFFSET_TOWER_M?: PVSVectorT | null, CLOSING_SPEED_M_S?: number, ARM_CLOSURE_FRACTION?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSCatchState.d.ts.map