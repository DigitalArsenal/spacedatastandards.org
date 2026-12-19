import * as flatbuffers from 'flatbuffers';
import { spcCircuitKind } from './spcCircuitKind.js';
import { spcCurrentStatus } from './spcCurrentStatus.js';
/**
 * Electrical and data interfaces.
 */
export declare class SPCInterface implements flatbuffers.IUnpackableObject<SPCInterfaceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCInterface;
    static getRootAsSPCInterface(bb: flatbuffers.ByteBuffer, obj?: SPCInterface): SPCInterface;
    static getSizePrefixedRootAsSPCInterface(bb: flatbuffers.ByteBuffer, obj?: SPCInterface): SPCInterface;
    VOLTAGE_KIND(): spcCircuitKind;
    VOLTAGE_MIN_V(): number;
    VOLTAGE_MAX_V(): number;
    CURRENT_A(): number;
    CURRENT_STATUS(): spcCurrentStatus;
    /**
     * Rail voltages, in the supplier's order.
     */
    RAILS_V(index: number): number | null;
    railsVLength(): number;
    railsVArray(): Float64Array | null;
    /**
     * Rail current limits, aligned by position with RAILS_V.
     */
    RAIL_CURRENT_A(index: number): number | null;
    railCurrentALength(): number;
    railCurrentAArray(): Float64Array | null;
    /**
     * Power and control interfaces as published (I2C, CAN FD, RS-422 ...).
     */
    INTERFACES(index: number): string;
    INTERFACES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    interfacesLength(): number;
    /**
     * Data interfaces as published (SpaceWire, 100BASE-TX ...).
     */
    DATA_INTERFACES(index: number): string;
    DATA_INTERFACES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    dataInterfacesLength(): number;
    /**
     * EPS battery terminal rating.
     */
    BATTERY_PORT_MAX_V(): number;
    /**
     * Per photovoltaic input channel.
     */
    PV_INPUT_LIMIT_W(): number;
    /**
     * Connectors. -1: not stated.
     */
    CONTACTS(): number;
    PITCH_MM(): number;
    CONTACT_CURRENT_A(): number;
    static startSPCInterface(builder: flatbuffers.Builder): void;
    static addVoltageKind(builder: flatbuffers.Builder, VOLTAGE_KIND: spcCircuitKind): void;
    static addVoltageMinV(builder: flatbuffers.Builder, VOLTAGE_MIN_V: number): void;
    static addVoltageMaxV(builder: flatbuffers.Builder, VOLTAGE_MAX_V: number): void;
    static addCurrentA(builder: flatbuffers.Builder, CURRENT_A: number): void;
    static addCurrentStatus(builder: flatbuffers.Builder, CURRENT_STATUS: spcCurrentStatus): void;
    static addRailsV(builder: flatbuffers.Builder, RAILS_VOffset: flatbuffers.Offset): void;
    static createRailsVVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRailsVVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRailsVVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRailCurrentA(builder: flatbuffers.Builder, RAIL_CURRENT_AOffset: flatbuffers.Offset): void;
    static createRailCurrentAVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createRailCurrentAVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startRailCurrentAVector(builder: flatbuffers.Builder, numElems: number): void;
    static addInterfaces(builder: flatbuffers.Builder, INTERFACESOffset: flatbuffers.Offset): void;
    static createInterfacesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startInterfacesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addDataInterfaces(builder: flatbuffers.Builder, DATA_INTERFACESOffset: flatbuffers.Offset): void;
    static createDataInterfacesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDataInterfacesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBatteryPortMaxV(builder: flatbuffers.Builder, BATTERY_PORT_MAX_V: number): void;
    static addPvInputLimitW(builder: flatbuffers.Builder, PV_INPUT_LIMIT_W: number): void;
    static addContacts(builder: flatbuffers.Builder, CONTACTS: number): void;
    static addPitchMm(builder: flatbuffers.Builder, PITCH_MM: number): void;
    static addContactCurrentA(builder: flatbuffers.Builder, CONTACT_CURRENT_A: number): void;
    static endSPCInterface(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCInterface(builder: flatbuffers.Builder, VOLTAGE_KIND: spcCircuitKind, VOLTAGE_MIN_V: number, VOLTAGE_MAX_V: number, CURRENT_A: number, CURRENT_STATUS: spcCurrentStatus, RAILS_VOffset: flatbuffers.Offset, RAIL_CURRENT_AOffset: flatbuffers.Offset, INTERFACESOffset: flatbuffers.Offset, DATA_INTERFACESOffset: flatbuffers.Offset, BATTERY_PORT_MAX_V: number, PV_INPUT_LIMIT_W: number, CONTACTS: number, PITCH_MM: number, CONTACT_CURRENT_A: number): flatbuffers.Offset;
    unpack(): SPCInterfaceT;
    unpackTo(_o: SPCInterfaceT): void;
}
export declare class SPCInterfaceT implements flatbuffers.IGeneratedObject {
    VOLTAGE_KIND: spcCircuitKind;
    VOLTAGE_MIN_V: number;
    VOLTAGE_MAX_V: number;
    CURRENT_A: number;
    CURRENT_STATUS: spcCurrentStatus;
    RAILS_V: (number)[];
    RAIL_CURRENT_A: (number)[];
    INTERFACES: (string)[];
    DATA_INTERFACES: (string)[];
    BATTERY_PORT_MAX_V: number;
    PV_INPUT_LIMIT_W: number;
    CONTACTS: number;
    PITCH_MM: number;
    CONTACT_CURRENT_A: number;
    constructor(VOLTAGE_KIND?: spcCircuitKind, VOLTAGE_MIN_V?: number, VOLTAGE_MAX_V?: number, CURRENT_A?: number, CURRENT_STATUS?: spcCurrentStatus, RAILS_V?: (number)[], RAIL_CURRENT_A?: (number)[], INTERFACES?: (string)[], DATA_INTERFACES?: (string)[], BATTERY_PORT_MAX_V?: number, PV_INPUT_LIMIT_W?: number, CONTACTS?: number, PITCH_MM?: number, CONTACT_CURRENT_A?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCInterface.d.ts.map