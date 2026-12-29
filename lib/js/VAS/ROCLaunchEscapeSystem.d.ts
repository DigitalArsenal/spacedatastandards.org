import * as flatbuffers from 'flatbuffers';
import { rocEscapeType } from './rocEscapeType.js';
/**
 * Launch Escape System
 */
export declare class ROCLaunchEscapeSystem implements flatbuffers.IUnpackableObject<ROCLaunchEscapeSystemT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ROCLaunchEscapeSystem;
    static getRootAsROCLaunchEscapeSystem(bb: flatbuffers.ByteBuffer, obj?: ROCLaunchEscapeSystem): ROCLaunchEscapeSystem;
    static getSizePrefixedRootAsROCLaunchEscapeSystem(bb: flatbuffers.ByteBuffer, obj?: ROCLaunchEscapeSystem): ROCLaunchEscapeSystem;
    /**
     * How the system pulls or pushes the crew clear.
     */
    ESCAPE_TYPE(): rocEscapeType;
    /**
     * Propellant, such as "SOLID" or "NTO/MMH", as the source names it.
     */
    PROPELLANT_TYPE(): string | null;
    PROPELLANT_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Total thrust of the abort motors, kN. NaN: not stated.
     */
    THRUST_KN(): number;
    /**
     * True when it can save the crew from the pad, before liftoff.
     */
    PAD_ABORT_CAPABLE(): boolean;
    /**
     * True when it can save the crew at maximum dynamic pressure.
     */
    MAX_Q_ABORT_CAPABLE(): boolean;
    /**
     * Altitude at which it is jettisoned on a normal ascent, km. NaN: not
     * stated, or never jettisoned.
     */
    JETTISON_ALTITUDE_KM(): number;
    /**
     * Time after liftoff at which it is jettisoned on a normal ascent, s. NaN:
     * not stated, or never jettisoned.
     */
    JETTISON_TIME_S(): number;
    static startROCLaunchEscapeSystem(builder: flatbuffers.Builder): void;
    static addEscapeType(builder: flatbuffers.Builder, ESCAPE_TYPE: rocEscapeType): void;
    static addPropellantType(builder: flatbuffers.Builder, PROPELLANT_TYPEOffset: flatbuffers.Offset): void;
    static addThrustKn(builder: flatbuffers.Builder, THRUST_KN: number): void;
    static addPadAbortCapable(builder: flatbuffers.Builder, PAD_ABORT_CAPABLE: boolean): void;
    static addMaxQAbortCapable(builder: flatbuffers.Builder, MAX_Q_ABORT_CAPABLE: boolean): void;
    static addJettisonAltitudeKm(builder: flatbuffers.Builder, JETTISON_ALTITUDE_KM: number): void;
    static addJettisonTimeS(builder: flatbuffers.Builder, JETTISON_TIME_S: number): void;
    static endROCLaunchEscapeSystem(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createROCLaunchEscapeSystem(builder: flatbuffers.Builder, ESCAPE_TYPE: rocEscapeType, PROPELLANT_TYPEOffset: flatbuffers.Offset, THRUST_KN: number, PAD_ABORT_CAPABLE: boolean, MAX_Q_ABORT_CAPABLE: boolean, JETTISON_ALTITUDE_KM: number, JETTISON_TIME_S: number): flatbuffers.Offset;
    unpack(): ROCLaunchEscapeSystemT;
    unpackTo(_o: ROCLaunchEscapeSystemT): void;
}
export declare class ROCLaunchEscapeSystemT implements flatbuffers.IGeneratedObject {
    ESCAPE_TYPE: rocEscapeType;
    PROPELLANT_TYPE: string | Uint8Array | null;
    THRUST_KN: number;
    PAD_ABORT_CAPABLE: boolean;
    MAX_Q_ABORT_CAPABLE: boolean;
    JETTISON_ALTITUDE_KM: number;
    JETTISON_TIME_S: number;
    constructor(ESCAPE_TYPE?: rocEscapeType, PROPELLANT_TYPE?: string | Uint8Array | null, THRUST_KN?: number, PAD_ABORT_CAPABLE?: boolean, MAX_Q_ABORT_CAPABLE?: boolean, JETTISON_ALTITUDE_KM?: number, JETTISON_TIME_S?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ROCLaunchEscapeSystem.d.ts.map