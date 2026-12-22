import * as flatbuffers from 'flatbuffers';
import { oxcAxis } from './oxcAxis.js';
/**
 * The parameters of one candidate. Only those of its mechanism are set.
 */
export declare class OXCParameters implements flatbuffers.IUnpackableObject<OXCParametersT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OXCParameters;
    static getRootAsOXCParameters(bb: flatbuffers.ByteBuffer, obj?: OXCParameters): OXCParameters;
    static getSizePrefixedRootAsOXCParameters(bb: flatbuffers.ByteBuffer, obj?: OXCParameters): OXCParameters;
    /**
     * Factor on the atmospheric density, dimensionless; of a pulse, at its
     * peak.
     */
    DENSITY_MULTIPLIER(): number;
    /**
     * Factor on the effective drag area, dimensionless.
     */
    AREA_MULTIPLIER(): number;
    /**
     * End of the ramp from factor 1 at the first observation; the factor holds
     * after it.
     */
    CHANGE_TIME(): string | null;
    CHANGE_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Direction of DELTA_V_M_S or ACCELERATION_M_S2.
     */
    THRUST_AXIS(): oxcAxis;
    /**
     * Signed velocity change, m/s.
     */
    DELTA_V_M_S(): number;
    /**
     * Time of the velocity change.
     */
    EVENT_TIME(): string | null;
    EVENT_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Signed acceleration, m/s**2.
     */
    ACCELERATION_M_S2(): number;
    /**
     * Start and end of the thrust window.
     */
    THRUST_START(): string | null;
    THRUST_START(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    THRUST_STOP(): string | null;
    THRUST_STOP(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Time of a density pulse's peak.
     */
    PEAK_TIME(): string | null;
    PEAK_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Length of a density pulse, s: from its onset until a quarter of the
     * peak's change is left. NaN for a pulse without end, a constant factor.
     */
    PULSE_LENGTH_S(): number;
    static startOXCParameters(builder: flatbuffers.Builder): void;
    static addDensityMultiplier(builder: flatbuffers.Builder, DENSITY_MULTIPLIER: number): void;
    static addAreaMultiplier(builder: flatbuffers.Builder, AREA_MULTIPLIER: number): void;
    static addChangeTime(builder: flatbuffers.Builder, CHANGE_TIMEOffset: flatbuffers.Offset): void;
    static addThrustAxis(builder: flatbuffers.Builder, THRUST_AXIS: oxcAxis): void;
    static addDeltaVMS(builder: flatbuffers.Builder, DELTA_V_M_S: number): void;
    static addEventTime(builder: flatbuffers.Builder, EVENT_TIMEOffset: flatbuffers.Offset): void;
    static addAccelerationMS2(builder: flatbuffers.Builder, ACCELERATION_M_S2: number): void;
    static addThrustStart(builder: flatbuffers.Builder, THRUST_STARTOffset: flatbuffers.Offset): void;
    static addThrustStop(builder: flatbuffers.Builder, THRUST_STOPOffset: flatbuffers.Offset): void;
    static addPeakTime(builder: flatbuffers.Builder, PEAK_TIMEOffset: flatbuffers.Offset): void;
    static addPulseLengthS(builder: flatbuffers.Builder, PULSE_LENGTH_S: number): void;
    static endOXCParameters(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOXCParameters(builder: flatbuffers.Builder, DENSITY_MULTIPLIER: number, AREA_MULTIPLIER: number, CHANGE_TIMEOffset: flatbuffers.Offset, THRUST_AXIS: oxcAxis, DELTA_V_M_S: number, EVENT_TIMEOffset: flatbuffers.Offset, ACCELERATION_M_S2: number, THRUST_STARTOffset: flatbuffers.Offset, THRUST_STOPOffset: flatbuffers.Offset, PEAK_TIMEOffset: flatbuffers.Offset, PULSE_LENGTH_S: number): flatbuffers.Offset;
    unpack(): OXCParametersT;
    unpackTo(_o: OXCParametersT): void;
}
export declare class OXCParametersT implements flatbuffers.IGeneratedObject {
    DENSITY_MULTIPLIER: number;
    AREA_MULTIPLIER: number;
    CHANGE_TIME: string | Uint8Array | null;
    THRUST_AXIS: oxcAxis;
    DELTA_V_M_S: number;
    EVENT_TIME: string | Uint8Array | null;
    ACCELERATION_M_S2: number;
    THRUST_START: string | Uint8Array | null;
    THRUST_STOP: string | Uint8Array | null;
    PEAK_TIME: string | Uint8Array | null;
    PULSE_LENGTH_S: number;
    constructor(DENSITY_MULTIPLIER?: number, AREA_MULTIPLIER?: number, CHANGE_TIME?: string | Uint8Array | null, THRUST_AXIS?: oxcAxis, DELTA_V_M_S?: number, EVENT_TIME?: string | Uint8Array | null, ACCELERATION_M_S2?: number, THRUST_START?: string | Uint8Array | null, THRUST_STOP?: string | Uint8Array | null, PEAK_TIME?: string | Uint8Array | null, PULSE_LENGTH_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OXCParameters.d.ts.map