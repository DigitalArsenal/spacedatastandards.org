import * as flatbuffers from 'flatbuffers';
import { NAVElevatorState, NAVElevatorStateT } from './NAVElevatorState.js';
import { navDeckCutawayMode } from './navDeckCutawayMode.js';
import { navLaunchRecoveryCycle } from './navLaunchRecoveryCycle.js';
/**
 * Flight deck, hangar and elevators of a ship that carries aircraft. NaN, and -1 in a count, mean not stated.
 */
export declare class NAVFlightDeckState implements flatbuffers.IUnpackableObject<NAVFlightDeckStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): NAVFlightDeckState;
    static getRootAsNAVFlightDeckState(bb: flatbuffers.ByteBuffer, obj?: NAVFlightDeckState): NAVFlightDeckState;
    static getSizePrefixedRootAsNAVFlightDeckState(bb: flatbuffers.ByteBuffer, obj?: NAVFlightDeckState): NAVFlightDeckState;
    /**
     * Length of the flight deck, m.
     */
    DECK_LENGTH_M(): number;
    /**
     * Greatest width of the flight deck, m.
     */
    DECK_BEAM_M(): number;
    /**
     * Number of catapults. 0 is a ship without any.
     */
    CATAPULT_COUNT(): number;
    /**
     * Number of arresting wires. 0 is a ship without any.
     */
    ARRESTING_WIRE_COUNT(): number;
    /**
     * True when the deck ends in a ski jump.
     */
    HAS_SKI_JUMP(): boolean;
    /**
     * What the flight deck is doing.
     */
    CYCLE_STATE(): navLaunchRecoveryCycle;
    /**
     * The aircraft elevators.
     */
    ELEVATORS(index: number, obj?: NAVElevatorState): NAVElevatorState | null;
    elevatorsLength(): number;
    /**
     * Number of aircraft on the flight deck.
     */
    AIR_WING_ON_DECK(): number;
    /**
     * Number of aircraft in the hangar.
     */
    AIR_WING_IN_HANGAR(): number;
    /**
     * Which part of the hull a view leaves out.
     */
    CUTAWAY_MODE(): navDeckCutawayMode;
    static startNAVFlightDeckState(builder: flatbuffers.Builder): void;
    static addDeckLengthM(builder: flatbuffers.Builder, DECK_LENGTH_M: number): void;
    static addDeckBeamM(builder: flatbuffers.Builder, DECK_BEAM_M: number): void;
    static addCatapultCount(builder: flatbuffers.Builder, CATAPULT_COUNT: number): void;
    static addArrestingWireCount(builder: flatbuffers.Builder, ARRESTING_WIRE_COUNT: number): void;
    static addHasSkiJump(builder: flatbuffers.Builder, HAS_SKI_JUMP: boolean): void;
    static addCycleState(builder: flatbuffers.Builder, CYCLE_STATE: navLaunchRecoveryCycle): void;
    static addElevators(builder: flatbuffers.Builder, ELEVATORSOffset: flatbuffers.Offset): void;
    static createElevatorsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startElevatorsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAirWingOnDeck(builder: flatbuffers.Builder, AIR_WING_ON_DECK: number): void;
    static addAirWingInHangar(builder: flatbuffers.Builder, AIR_WING_IN_HANGAR: number): void;
    static addCutawayMode(builder: flatbuffers.Builder, CUTAWAY_MODE: navDeckCutawayMode): void;
    static endNAVFlightDeckState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createNAVFlightDeckState(builder: flatbuffers.Builder, DECK_LENGTH_M: number, DECK_BEAM_M: number, CATAPULT_COUNT: number, ARRESTING_WIRE_COUNT: number, HAS_SKI_JUMP: boolean, CYCLE_STATE: navLaunchRecoveryCycle, ELEVATORSOffset: flatbuffers.Offset, AIR_WING_ON_DECK: number, AIR_WING_IN_HANGAR: number, CUTAWAY_MODE: navDeckCutawayMode): flatbuffers.Offset;
    unpack(): NAVFlightDeckStateT;
    unpackTo(_o: NAVFlightDeckStateT): void;
}
export declare class NAVFlightDeckStateT implements flatbuffers.IGeneratedObject {
    DECK_LENGTH_M: number;
    DECK_BEAM_M: number;
    CATAPULT_COUNT: number;
    ARRESTING_WIRE_COUNT: number;
    HAS_SKI_JUMP: boolean;
    CYCLE_STATE: navLaunchRecoveryCycle;
    ELEVATORS: (NAVElevatorStateT)[];
    AIR_WING_ON_DECK: number;
    AIR_WING_IN_HANGAR: number;
    CUTAWAY_MODE: navDeckCutawayMode;
    constructor(DECK_LENGTH_M?: number, DECK_BEAM_M?: number, CATAPULT_COUNT?: number, ARRESTING_WIRE_COUNT?: number, HAS_SKI_JUMP?: boolean, CYCLE_STATE?: navLaunchRecoveryCycle, ELEVATORS?: (NAVElevatorStateT)[], AIR_WING_ON_DECK?: number, AIR_WING_IN_HANGAR?: number, CUTAWAY_MODE?: navDeckCutawayMode);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=NAVFlightDeckState.d.ts.map