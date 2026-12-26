import * as flatbuffers from 'flatbuffers';
/**
 * One engine or motor.
 */
export declare class PVSEngine implements flatbuffers.IUnpackableObject<PVSEngineT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSEngine;
    static getRootAsPVSEngine(bb: flatbuffers.ByteBuffer, obj?: PVSEngine): PVSEngine;
    static getSizePrefixedRootAsPVSEngine(bb: flatbuffers.ByteBuffer, obj?: PVSEngine): PVSEngine;
    RUNNING(): boolean;
    BOOST(): boolean;
    /**
     * The throttle it follows now, 0 to 1.
     */
    THROTTLE(): number;
    /**
     * Thrust, N; positive pushes the vehicle the way it is meant to.
     */
    THRUST_N(): number;
    /**
     * Shaft, propeller or low-pressure spool speed, rad/s.
     */
    SHAFT_RATE_RAD_S(): number;
    /**
     * The same as a fraction of its rated speed (N1 of a jet engine).
     */
    SPEED_FRACTION(): number;
    /**
     * Fuel and oxidizer used, kg/s.
     */
    FUEL_FLOW_KG_S(): number;
    static startPVSEngine(builder: flatbuffers.Builder): void;
    static addRunning(builder: flatbuffers.Builder, RUNNING: boolean): void;
    static addBoost(builder: flatbuffers.Builder, BOOST: boolean): void;
    static addThrottle(builder: flatbuffers.Builder, THROTTLE: number): void;
    static addThrustN(builder: flatbuffers.Builder, THRUST_N: number): void;
    static addShaftRateRadS(builder: flatbuffers.Builder, SHAFT_RATE_RAD_S: number): void;
    static addSpeedFraction(builder: flatbuffers.Builder, SPEED_FRACTION: number): void;
    static addFuelFlowKgS(builder: flatbuffers.Builder, FUEL_FLOW_KG_S: number): void;
    static endPVSEngine(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVSEngine(builder: flatbuffers.Builder, RUNNING: boolean, BOOST: boolean, THROTTLE: number, THRUST_N: number, SHAFT_RATE_RAD_S: number, SPEED_FRACTION: number, FUEL_FLOW_KG_S: number): flatbuffers.Offset;
    unpack(): PVSEngineT;
    unpackTo(_o: PVSEngineT): void;
}
export declare class PVSEngineT implements flatbuffers.IGeneratedObject {
    RUNNING: boolean;
    BOOST: boolean;
    THROTTLE: number;
    THRUST_N: number;
    SHAFT_RATE_RAD_S: number;
    SPEED_FRACTION: number;
    FUEL_FLOW_KG_S: number;
    constructor(RUNNING?: boolean, BOOST?: boolean, THROTTLE?: number, THRUST_N?: number, SHAFT_RATE_RAD_S?: number, SPEED_FRACTION?: number, FUEL_FLOW_KG_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSEngine.d.ts.map