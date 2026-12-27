import * as flatbuffers from 'flatbuffers';
/**
 * One place on a lander where a rover or another payload is mounted: what the lander offers there.
 * $PLD.HOST_INTERFACE has the same fields for what a payload needs. NaN means not stated.
 */
export declare class BusSurfaceInterface implements flatbuffers.IUnpackableObject<BusSurfaceInterfaceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BusSurfaceInterface;
    static getRootAsBusSurfaceInterface(bb: flatbuffers.ByteBuffer, obj?: BusSurfaceInterface): BusSurfaceInterface;
    static getSizePrefixedRootAsBusSurfaceInterface(bb: flatbuffers.ByteBuffer, obj?: BusSurfaceInterface): BusSurfaceInterface;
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
     * Highest power it supplies, W
     */
    MAX_POWER_W(): number;
    /**
     * Data bus, e.g. "SpaceWire", "CAN", "RS-422" or "Ethernet"
     */
    DATA_BUS_PROTOCOL(): string | null;
    DATA_BUS_PROTOCOL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Largest mass it carries, kg
     */
    MAX_MASS_KG(): number;
    /**
     * Space for the payload along the lander's X, Y and Z axes, m
     */
    ENVELOPE_X_M(): number;
    ENVELOPE_Y_M(): number;
    ENVELOPE_Z_M(): number;
    /**
     * True when a payload leaves this place down a ramp. False means it does not, or not stated
     */
    DEPLOYMENT_RAMP_REQUIRED(): boolean;
    static startBusSurfaceInterface(builder: flatbuffers.Builder): void;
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
    static endBusSurfaceInterface(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createBusSurfaceInterface(builder: flatbuffers.Builder, INTERFACE_STANDARDOffset: flatbuffers.Offset, MOUNTING_CLASSOffset: flatbuffers.Offset, POWER_BUS_VOLTAGE_V: number, MAX_POWER_W: number, DATA_BUS_PROTOCOLOffset: flatbuffers.Offset, MAX_MASS_KG: number, ENVELOPE_X_M: number, ENVELOPE_Y_M: number, ENVELOPE_Z_M: number, DEPLOYMENT_RAMP_REQUIRED: boolean): flatbuffers.Offset;
    unpack(): BusSurfaceInterfaceT;
    unpackTo(_o: BusSurfaceInterfaceT): void;
}
export declare class BusSurfaceInterfaceT implements flatbuffers.IGeneratedObject {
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
//# sourceMappingURL=BusSurfaceInterface.d.ts.map