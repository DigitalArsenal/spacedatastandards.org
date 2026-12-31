import * as flatbuffers from 'flatbuffers';
import { PVSAir, PVSAirT } from './PVSAir.js';
import { PVSBody, PVSBodyT } from './PVSBody.js';
import { PVSControls, PVSControlsT } from './PVSControls.js';
import { PVSGround, PVSGroundT } from './PVSGround.js';
import { PVSOceanState, PVSOceanStateT } from './PVSOceanState.js';
import { PVSStartState, PVSStartStateT } from './PVSStartState.js';
import { PVSVector, PVSVectorT } from './PVSVector.js';
/**
 * What the caller sends.
 */
export declare class PVSInput implements flatbuffers.IUnpackableObject<PVSInputT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSInput;
    static getRootAsPVSInput(bb: flatbuffers.ByteBuffer, obj?: PVSInput): PVSInput;
    static getSizePrefixedRootAsPVSInput(bb: flatbuffers.ByteBuffer, obj?: PVSInput): PVSInput;
    /**
     * Present on the first call of a session and to start over. The state is set
     * first and then stepped; with STEP_COUNT 0 it is only set.
     */
    START(obj?: PVSStartState): PVSStartState | null;
    /**
     * SIM_TIME_S of the last OUTPUT, 0 after START. A module refuses another
     * value, so a call that is lost or repeated is noticed.
     */
    SIM_TIME_S(): number;
    /**
     * Length of one step, s, above 0.
     */
    STEP_S(): number;
    /**
     * Steps in this call, all with these controls. Only the state after the last
     * one comes back.
     */
    STEP_COUNT(): number;
    CONTROLS(obj?: PVSControls): PVSControls | null;
    /**
     * NAIF ID of the center that BODIES is relative to; 0 keeps the last one. It
     * may differ from the center of the last OUTPUT.
     */
    CENTER_NAIF_ID(): number;
    /**
     * Every body whose gravity counts, the center among them. A new list replaces
     * the last one as a whole. Send it again before the straight-line motion of
     * PVSBody is too far off; near one body only, once a session will do.
     */
    BODIES(index: number, obj?: PVSBody): PVSBody | null;
    bodiesLength(): number;
    /**
     * Gravity at the vehicle in fixed axes, m/s**2, without the centrifugal part,
     * from a caller with a finer gravity field. It takes the place of the
     * attraction of BODIES until a call sends BODIES without it. The center must
     * still have been sent, for its axes and its turning.
     */
    GRAVITY_FIXED_M_S2(obj?: PVSVector): PVSVector | null;
    AIR(obj?: PVSAir): PVSAir | null;
    GROUND(obj?: PVSGround): PVSGround | null;
    /**
     * Asks for PVSOutput.CHECKPOINT.
     */
    WANT_CHECKPOINT(): boolean;
    /**
     * Deterministic ocean sea-state summary for splashdown buoyancy solvers.
     */
    OCEAN(obj?: PVSOceanState): PVSOceanState | null;
    /**
     * Live mobility authority scale from $DMG [0..1] (1.0 = nominal).
     */
    MOBILITY_SCALE(): number;
    /**
     * Live weapon slew/reload authority scale from $DMG [0..1] (1.0 = nominal).
     */
    FIREPOWER_SCALE(): number;
    /**
     * Live sensor/FCS authority scale from $DMG [0..1] (1.0 = nominal).
     */
    SENSOR_SCALE(): number;
    /**
     * Live electrical power/capacitor authority scale from $DMG [0..1] (1.0 = nominal).
     */
    POWER_SCALE(): number;
    static startPVSInput(builder: flatbuffers.Builder): void;
    static addStart(builder: flatbuffers.Builder, STARTOffset: flatbuffers.Offset): void;
    static addSimTimeS(builder: flatbuffers.Builder, SIM_TIME_S: number): void;
    static addStepS(builder: flatbuffers.Builder, STEP_S: number): void;
    static addStepCount(builder: flatbuffers.Builder, STEP_COUNT: number): void;
    static addControls(builder: flatbuffers.Builder, CONTROLSOffset: flatbuffers.Offset): void;
    static addCenterNaifId(builder: flatbuffers.Builder, CENTER_NAIF_ID: number): void;
    static addBodies(builder: flatbuffers.Builder, BODIESOffset: flatbuffers.Offset): void;
    static createBodiesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBodiesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addGravityFixedMS2(builder: flatbuffers.Builder, GRAVITY_FIXED_M_S2Offset: flatbuffers.Offset): void;
    static addAir(builder: flatbuffers.Builder, AIROffset: flatbuffers.Offset): void;
    static addGround(builder: flatbuffers.Builder, GROUNDOffset: flatbuffers.Offset): void;
    static addWantCheckpoint(builder: flatbuffers.Builder, WANT_CHECKPOINT: boolean): void;
    static addOcean(builder: flatbuffers.Builder, OCEANOffset: flatbuffers.Offset): void;
    static addMobilityScale(builder: flatbuffers.Builder, MOBILITY_SCALE: number): void;
    static addFirepowerScale(builder: flatbuffers.Builder, FIREPOWER_SCALE: number): void;
    static addSensorScale(builder: flatbuffers.Builder, SENSOR_SCALE: number): void;
    static addPowerScale(builder: flatbuffers.Builder, POWER_SCALE: number): void;
    static endPVSInput(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): PVSInputT;
    unpackTo(_o: PVSInputT): void;
}
export declare class PVSInputT implements flatbuffers.IGeneratedObject {
    START: PVSStartStateT | null;
    SIM_TIME_S: number;
    STEP_S: number;
    STEP_COUNT: number;
    CONTROLS: PVSControlsT | null;
    CENTER_NAIF_ID: number;
    BODIES: (PVSBodyT)[];
    GRAVITY_FIXED_M_S2: PVSVectorT | null;
    AIR: PVSAirT | null;
    GROUND: PVSGroundT | null;
    WANT_CHECKPOINT: boolean;
    OCEAN: PVSOceanStateT | null;
    MOBILITY_SCALE: number;
    FIREPOWER_SCALE: number;
    SENSOR_SCALE: number;
    POWER_SCALE: number;
    constructor(START?: PVSStartStateT | null, SIM_TIME_S?: number, STEP_S?: number, STEP_COUNT?: number, CONTROLS?: PVSControlsT | null, CENTER_NAIF_ID?: number, BODIES?: (PVSBodyT)[], GRAVITY_FIXED_M_S2?: PVSVectorT | null, AIR?: PVSAirT | null, GROUND?: PVSGroundT | null, WANT_CHECKPOINT?: boolean, OCEAN?: PVSOceanStateT | null, MOBILITY_SCALE?: number, FIREPOWER_SCALE?: number, SENSOR_SCALE?: number, POWER_SCALE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSInput.d.ts.map