import * as flatbuffers from 'flatbuffers';
import { oxcSearchKind } from './oxcSearchKind.js';
/**
 * The settings of a search over the explanations' quantities.
 */
export declare class OXCSearch implements flatbuffers.IUnpackableObject<OXCSearchT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCSearch;
    static getRootAsOXCSearch(bb: flatbuffers.ByteBuffer, obj?: OXCSearch): OXCSearch;
    static getSizePrefixedRootAsOXCSearch(bb: flatbuffers.ByteBuffer, obj?: OXCSearch): OXCSearch;
    KIND(): oxcSearchKind;
    /**
     * Most rounds per explanation, the first included.
     */
    ROUND_LIMIT(): number;
    /**
     * Values of each quantity in a round after the first, the best one so far
     * in their middle.
     */
    VALUES_PER_QUANTITY(): number;
    /**
     * Width of a round over that of the round before it.
     */
    SHRINK(): number;
    /**
     * An explanation's search has converged when a round lowers its chi-square
     * by less than this and no candidate one step from the round's middle is
     * worse than the best by this or more.
     */
    STOP_CHI2(): number;
    /**
     * Largest density factor a pulse may have at its peak; NaN when no pulse
     * was compared. Without a limit a short enough pulse flies nearly the orbit
     * of any velocity change against the motion.
     */
    DENSITY_PULSE_MULTIPLIER_LIMIT(): number;
    static startOXCSearch(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: oxcSearchKind): void;
    static addRoundLimit(builder: flatbuffers.Builder, ROUND_LIMIT: number): void;
    static addValuesPerQuantity(builder: flatbuffers.Builder, VALUES_PER_QUANTITY: number): void;
    static addShrink(builder: flatbuffers.Builder, SHRINK: number): void;
    static addStopChi2(builder: flatbuffers.Builder, STOP_CHI2: number): void;
    static addDensityPulseMultiplierLimit(builder: flatbuffers.Builder, DENSITY_PULSE_MULTIPLIER_LIMIT: number): void;
    static endOXCSearch(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCSearch(builder: flatbuffers.Builder, KIND: oxcSearchKind, ROUND_LIMIT: number, VALUES_PER_QUANTITY: number, SHRINK: number, STOP_CHI2: number, DENSITY_PULSE_MULTIPLIER_LIMIT: number): flatbuffers.Offset;
    unpack(): OXCSearchT;
    unpackTo(_o: OXCSearchT): void;
}
export declare class OXCSearchT implements flatbuffers.IGeneratedObject {
    KIND: oxcSearchKind;
    ROUND_LIMIT: number;
    VALUES_PER_QUANTITY: number;
    SHRINK: number;
    STOP_CHI2: number;
    DENSITY_PULSE_MULTIPLIER_LIMIT: number;
    constructor(KIND?: oxcSearchKind, ROUND_LIMIT?: number, VALUES_PER_QUANTITY?: number, SHRINK?: number, STOP_CHI2?: number, DENSITY_PULSE_MULTIPLIER_LIMIT?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCSearch.d.ts.map