import * as flatbuffers from 'flatbuffers';
import { BeamformerMode } from './BeamformerMode.js';
/**
 * The array's signal processor at STATUS_TIME. NaN, and 0 in a count, mean not stated.
 */
export declare class BeamformerState implements flatbuffers.IUnpackableObject<BeamformerStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BeamformerState;
    static getRootAsBeamformerState(bb: flatbuffers.ByteBuffer, obj?: BeamformerState): BeamformerState;
    static getSizePrefixedRootAsBeamformerState(bb: flatbuffers.ByteBuffer, obj?: BeamformerState): BeamformerState;
    MODE(): BeamformerMode;
    /**
     * Number of beams formed
     */
    ACTIVE_BEAM_COUNT(): number;
    /**
     * Share of the computing capacity in use, percent
     */
    COMPUTE_LOAD_PCT(): number;
    /**
     * Electrical power it draws, kW
     */
    POWER_LOAD_KW(): number;
    /**
     * Number of GPU nodes
     */
    GPU_NODE_COUNT(): number;
    static startBeamformerState(builder: flatbuffers.Builder): void;
    static addMode(builder: flatbuffers.Builder, MODE: BeamformerMode): void;
    static addActiveBeamCount(builder: flatbuffers.Builder, ACTIVE_BEAM_COUNT: number): void;
    static addComputeLoadPct(builder: flatbuffers.Builder, COMPUTE_LOAD_PCT: number): void;
    static addPowerLoadKw(builder: flatbuffers.Builder, POWER_LOAD_KW: number): void;
    static addGpuNodeCount(builder: flatbuffers.Builder, GPU_NODE_COUNT: number): void;
    static endBeamformerState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createBeamformerState(builder: flatbuffers.Builder, MODE: BeamformerMode, ACTIVE_BEAM_COUNT: number, COMPUTE_LOAD_PCT: number, POWER_LOAD_KW: number, GPU_NODE_COUNT: number): flatbuffers.Offset;
    unpack(): BeamformerStateT;
    unpackTo(_o: BeamformerStateT): void;
}
export declare class BeamformerStateT implements flatbuffers.IGeneratedObject {
    MODE: BeamformerMode;
    ACTIVE_BEAM_COUNT: number;
    COMPUTE_LOAD_PCT: number;
    POWER_LOAD_KW: number;
    GPU_NODE_COUNT: number;
    constructor(MODE?: BeamformerMode, ACTIVE_BEAM_COUNT?: number, COMPUTE_LOAD_PCT?: number, POWER_LOAD_KW?: number, GPU_NODE_COUNT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=BeamformerState.d.ts.map