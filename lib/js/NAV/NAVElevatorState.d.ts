import * as flatbuffers from 'flatbuffers';
/**
 * One aircraft elevator.
 */
export declare class NAVElevatorState implements flatbuffers.IUnpackableObject<NAVElevatorStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): NAVElevatorState;
    static getRootAsNAVElevatorState(bb: flatbuffers.ByteBuffer, obj?: NAVElevatorState): NAVElevatorState;
    static getSizePrefixedRootAsNAVElevatorState(bb: flatbuffers.ByteBuffer, obj?: NAVElevatorState): NAVElevatorState;
    /**
     * Name or number of the elevator.
     */
    ELEVATOR_ID(): string | null;
    ELEVATOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where it stands: 0 at the hangar deck, 1 at the flight deck. NaN means not stated.
     */
    POSITION_FRAC(): number;
    /**
     * Number of aircraft on it. -1 means not stated.
     */
    LOAD_AIRCRAFT_COUNT(): number;
    /**
     * False when it is out of service.
     */
    OPERATIONAL(): boolean;
    static startNAVElevatorState(builder: flatbuffers.Builder): void;
    static addElevatorId(builder: flatbuffers.Builder, ELEVATOR_IDOffset: flatbuffers.Offset): void;
    static addPositionFrac(builder: flatbuffers.Builder, POSITION_FRAC: number): void;
    static addLoadAircraftCount(builder: flatbuffers.Builder, LOAD_AIRCRAFT_COUNT: number): void;
    static addOperational(builder: flatbuffers.Builder, OPERATIONAL: boolean): void;
    static endNAVElevatorState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createNAVElevatorState(builder: flatbuffers.Builder, ELEVATOR_IDOffset: flatbuffers.Offset, POSITION_FRAC: number, LOAD_AIRCRAFT_COUNT: number, OPERATIONAL: boolean): flatbuffers.Offset;
    unpack(): NAVElevatorStateT;
    unpackTo(_o: NAVElevatorStateT): void;
}
export declare class NAVElevatorStateT implements flatbuffers.IGeneratedObject {
    ELEVATOR_ID: string | Uint8Array | null;
    POSITION_FRAC: number;
    LOAD_AIRCRAFT_COUNT: number;
    OPERATIONAL: boolean;
    constructor(ELEVATOR_ID?: string | Uint8Array | null, POSITION_FRAC?: number, LOAD_AIRCRAFT_COUNT?: number, OPERATIONAL?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=NAVElevatorState.d.ts.map