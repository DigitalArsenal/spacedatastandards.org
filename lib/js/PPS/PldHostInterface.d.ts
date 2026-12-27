import * as flatbuffers from 'flatbuffers';
/**
 * What a rover or another payload needs of the lander that carries it. $BUS.SURFACE_INTERFACES has
 * the same fields for what a lander offers. NaN means not stated.
 */
export declare class PldHostInterface implements flatbuffers.IUnpackableObject<PldHostInterfaceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PldHostInterface;
    static getRootAsPldHostInterface(bb: flatbuffers.ByteBuffer, obj?: PldHostInterface): PldHostInterface;
    static getSizePrefixedRootAsPldHostInterface(bb: flatbuffers.ByteBuffer, obj?: PldHostInterface): PldHostInterface;
    /**
     * Interface standard and its version, as its publisher writes them
     */
    INTERFACE_STANDARD(): string | null;
    INTERFACE_STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Bolt pattern or class of deployment ramp, as the source names it
     */
    MOUNTING_CLASS(): string | null;
    MOUNTING_CLASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Nominal voltage of the direct-current supply, V
     */
    POWER_BUS_VOLTAGE_V(): number;
    /**
     * Highest power it draws, W
     */
    MAX_POWER_W(): number;
    /**
     * Data bus, e.g. "SpaceWire", "CAN", "RS-422" or "Ethernet"
     */
    DATA_BUS_PROTOCOL(): string | null;
    DATA_BUS_PROTOCOL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Largest mass it puts on the interface, kg
     */
    MAX_MASS_KG(): number;
    /**
     * Space it takes along the lander's X, Y and Z axes, m
     */
    ENVELOPE_X_M(): number;
    ENVELOPE_Y_M(): number;
    ENVELOPE_Z_M(): number;
    /**
     * True when it needs a ramp to reach the ground. False means it does not, or not stated
     */
    DEPLOYMENT_RAMP_REQUIRED(): boolean;
    static startPldHostInterface(builder: flatbuffers.Builder): void;
    static addInterfaceStandard(builder: flatbuffers.Builder, INTERFACE_STANDARDOffset: flatbuffers.Offset): void;
    static addMountingClass(builder: flatbuffers.Builder, MOUNTING_CLASSOffset: flatbuffers.Offset): void;
    static addPowerBusVoltageV(builder: flatbuffers.Builder, POWER_BUS_VOLTAGE_V: number): void;
    static addMaxPowerW(builder: flatbuffers.Builder, MAX_POWER_W: number): void;
    static addDataBusProtocol(builder: flatbuffers.Builder, DATA_BUS_PROTOCOLOffset: flatbuffers.Offset): void;
    static addMaxMassKg(builder: flatbuffers.Builder, MAX_MASS_KG: number): void;
    static addEnvelopeXM(builder: flatbuffers.Builder, ENVELOPE_X_M: number): void;
    static addEnvelopeYM(builder: flatbuffers.Builder, ENVELOPE_Y_M: number): void;
    static addEnvelopeZM(builder: flatbuffers.Builder, ENVELOPE_Z_M: number): void;
    static addDeploymentRampRequired(builder: flatbuffers.Builder, DEPLOYMENT_RAMP_REQUIRED: boolean): void;
    static endPldHostInterface(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPldHostInterface(builder: flatbuffers.Builder, INTERFACE_STANDARDOffset: flatbuffers.Offset, MOUNTING_CLASSOffset: flatbuffers.Offset, POWER_BUS_VOLTAGE_V: number, MAX_POWER_W: number, DATA_BUS_PROTOCOLOffset: flatbuffers.Offset, MAX_MASS_KG: number, ENVELOPE_X_M: number, ENVELOPE_Y_M: number, ENVELOPE_Z_M: number, DEPLOYMENT_RAMP_REQUIRED: boolean): flatbuffers.Offset;
    unpack(): PldHostInterfaceT;
    unpackTo(_o: PldHostInterfaceT): void;
}
export declare class PldHostInterfaceT implements flatbuffers.IGeneratedObject {
    INTERFACE_STANDARD: string | Uint8Array | null;
    MOUNTING_CLASS: string | Uint8Array | null;
    POWER_BUS_VOLTAGE_V: number;
    MAX_POWER_W: number;
    DATA_BUS_PROTOCOL: string | Uint8Array | null;
    MAX_MASS_KG: number;
    ENVELOPE_X_M: number;
    ENVELOPE_Y_M: number;
    ENVELOPE_Z_M: number;
    DEPLOYMENT_RAMP_REQUIRED: boolean;
    constructor(INTERFACE_STANDARD?: string | Uint8Array | null, MOUNTING_CLASS?: string | Uint8Array | null, POWER_BUS_VOLTAGE_V?: number, MAX_POWER_W?: number, DATA_BUS_PROTOCOL?: string | Uint8Array | null, MAX_MASS_KG?: number, ENVELOPE_X_M?: number, ENVELOPE_Y_M?: number, ENVELOPE_Z_M?: number, DEPLOYMENT_RAMP_REQUIRED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PldHostInterface.d.ts.map