import * as flatbuffers from 'flatbuffers';
import { acuPropulsionMode } from './acuPropulsionMode.js';
/**
 * Electric or dual-mode propulsion stage specification.
 */
export declare class ACUPropulsionBank implements flatbuffers.IUnpackableObject<ACUPropulsionBankT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACUPropulsionBank;
    static getRootAsACUPropulsionBank(bb: flatbuffers.ByteBuffer, obj?: ACUPropulsionBank): ACUPropulsionBank;
    static getSizePrefixedRootAsACUPropulsionBank(bb: flatbuffers.ByteBuffer, obj?: ACUPropulsionBank): ACUPropulsionBank;
    PROP_MODE(): acuPropulsionMode;
    DRY_MASS_KG(): number;
    PROPELLANT_MASS_KG(): number;
    CHEM_MAX_THRUST_N(): number;
    CHEM_ISP_S(): number;
    EP_MAX_THRUST_N(): number;
    EP_ISP_S(): number;
    EP_DUTY_CYCLE(): number;
    EP_MAX_POWER_W(): number;
    EP_POWER_PER_NEWTON_W(): number;
    THROTTLE_TIME_CONSTANT_S(): number;
    DELTA_MASS_KG(): number;
    static startACUPropulsionBank(builder: flatbuffers.Builder): void;
    static addPropMode(builder: flatbuffers.Builder, PROP_MODE: acuPropulsionMode): void;
    static addDryMassKg(builder: flatbuffers.Builder, DRY_MASS_KG: number): void;
    static addPropellantMassKg(builder: flatbuffers.Builder, PROPELLANT_MASS_KG: number): void;
    static addChemMaxThrustN(builder: flatbuffers.Builder, CHEM_MAX_THRUST_N: number): void;
    static addChemIspS(builder: flatbuffers.Builder, CHEM_ISP_S: number): void;
    static addEpMaxThrustN(builder: flatbuffers.Builder, EP_MAX_THRUST_N: number): void;
    static addEpIspS(builder: flatbuffers.Builder, EP_ISP_S: number): void;
    static addEpDutyCycle(builder: flatbuffers.Builder, EP_DUTY_CYCLE: number): void;
    static addEpMaxPowerW(builder: flatbuffers.Builder, EP_MAX_POWER_W: number): void;
    static addEpPowerPerNewtonW(builder: flatbuffers.Builder, EP_POWER_PER_NEWTON_W: number): void;
    static addThrottleTimeConstantS(builder: flatbuffers.Builder, THROTTLE_TIME_CONSTANT_S: number): void;
    static addDeltaMassKg(builder: flatbuffers.Builder, DELTA_MASS_KG: number): void;
    static endACUPropulsionBank(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACUPropulsionBank(builder: flatbuffers.Builder, PROP_MODE: acuPropulsionMode, DRY_MASS_KG: number, PROPELLANT_MASS_KG: number, CHEM_MAX_THRUST_N: number, CHEM_ISP_S: number, EP_MAX_THRUST_N: number, EP_ISP_S: number, EP_DUTY_CYCLE: number, EP_MAX_POWER_W: number, EP_POWER_PER_NEWTON_W: number, THROTTLE_TIME_CONSTANT_S: number, DELTA_MASS_KG: number): flatbuffers.Offset;
    unpack(): ACUPropulsionBankT;
    unpackTo(_o: ACUPropulsionBankT): void;
}
export declare class ACUPropulsionBankT implements flatbuffers.IGeneratedObject {
    PROP_MODE: acuPropulsionMode;
    DRY_MASS_KG: number;
    PROPELLANT_MASS_KG: number;
    CHEM_MAX_THRUST_N: number;
    CHEM_ISP_S: number;
    EP_MAX_THRUST_N: number;
    EP_ISP_S: number;
    EP_DUTY_CYCLE: number;
    EP_MAX_POWER_W: number;
    EP_POWER_PER_NEWTON_W: number;
    THROTTLE_TIME_CONSTANT_S: number;
    DELTA_MASS_KG: number;
    constructor(PROP_MODE?: acuPropulsionMode, DRY_MASS_KG?: number, PROPELLANT_MASS_KG?: number, CHEM_MAX_THRUST_N?: number, CHEM_ISP_S?: number, EP_MAX_THRUST_N?: number, EP_ISP_S?: number, EP_DUTY_CYCLE?: number, EP_MAX_POWER_W?: number, EP_POWER_PER_NEWTON_W?: number, THROTTLE_TIME_CONSTANT_S?: number, DELTA_MASS_KG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACUPropulsionBank.d.ts.map