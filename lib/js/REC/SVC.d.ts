import * as flatbuffers from 'flatbuffers';
import { svcFuelInterfaceType } from './svcFuelInterfaceType.js';
import { svcOperationPhase } from './svcOperationPhase.js';
import { svcOperationType } from './svcOperationType.js';
import { svcTransferStatus } from './svcTransferStatus.js';
/**
 * In-Space Servicing
 */
export declare class SVC implements flatbuffers.IUnpackableObject<SVCT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SVC;
    static getRootAsSVC(bb: flatbuffers.ByteBuffer, obj?: SVC): SVC;
    static getSizePrefixedRootAsSVC(bb: flatbuffers.ByteBuffer, obj?: SVC): SVC;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier of the operation
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What the servicer does
     */
    OPERATION_TYPE(): svcOperationType;
    /**
     * How far it has come
     */
    PHASE(): svcOperationPhase;
    /**
     * The spacecraft that serves
     */
    SERVICER_OBJECT_ID(): string | null;
    SERVICER_OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The spacecraft that is served. For BERTHED_LOGISTICS, the station
     */
    CLIENT_OBJECT_ID(): string | null;
    CLIENT_OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The module that stays on the client, such as a Mission Extension Pod
     */
    ATTACHED_MODULE_ID(): string | null;
    ATTACHED_MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $DCK.CASE_ID of the docking's contact mechanics
     */
    DCK_REF_ID(): string | null;
    DCK_REF_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When it begins or began, by PHASE (ISO 8601 UTC, or the day)
     */
    START_EPOCH(): string | null;
    START_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When it ends or ended, by PHASE (ISO 8601 UTC, or the day)
     */
    END_EPOCH(): string | null;
    END_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Years it is to add to the client's life
     */
    EXPECTED_LIFE_EXTENSION_YR(): number;
    /**
     * $EPM of the company that serves
     */
    SERVICER_EPM_ID(): string | null;
    SERVICER_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $EPM of the client's operator
     */
    CLIENT_EPM_ID(): string | null;
    CLIENT_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Propellant, as the source names it, e.g. "HYDRAZINE"
     */
    PROPELLANT_TYPE(): string | null;
    PROPELLANT_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Interface the propellant goes through
     */
    FUEL_INTERFACE_TYPE(): svcFuelInterfaceType;
    /**
     * Vendor and name of that interface, as the source writes them
     */
    FUEL_INTERFACE_VENDOR(): string | null;
    FUEL_INTERFACE_VENDOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Propellant transferred so far, kg
     */
    PROPELLANT_MASS_TRANSFERRED_KG(): number;
    /**
     * How far the transfer has come. Only of a REFUEL
     */
    TRANSFER_STATUS(): svcTransferStatus;
    /**
     * The station the servicer is berthed to
     */
    HOST_STATION_ID(): string | null;
    HOST_STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Port of that station
     */
    BERTH_PORT_ID(): string | null;
    BERTH_PORT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Volume under pressure that the berthed spacecraft adds, m^3
     */
    PRESSURIZED_VOLUME_M3(): number;
    /**
     * Cargo it brings, kg
     */
    CARGO_MASS_KG(): number;
    /**
     * True when the station's crew can go into it
     */
    CREW_ACCESSIBLE(): boolean;
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSVC(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addOperationType(builder: flatbuffers.Builder, OPERATION_TYPE: svcOperationType): void;
    static addPhase(builder: flatbuffers.Builder, PHASE: svcOperationPhase): void;
    static addServicerObjectId(builder: flatbuffers.Builder, SERVICER_OBJECT_IDOffset: flatbuffers.Offset): void;
    static addClientObjectId(builder: flatbuffers.Builder, CLIENT_OBJECT_IDOffset: flatbuffers.Offset): void;
    static addAttachedModuleId(builder: flatbuffers.Builder, ATTACHED_MODULE_IDOffset: flatbuffers.Offset): void;
    static addDckRefId(builder: flatbuffers.Builder, DCK_REF_IDOffset: flatbuffers.Offset): void;
    static addStartEpoch(builder: flatbuffers.Builder, START_EPOCHOffset: flatbuffers.Offset): void;
    static addEndEpoch(builder: flatbuffers.Builder, END_EPOCHOffset: flatbuffers.Offset): void;
    static addExpectedLifeExtensionYr(builder: flatbuffers.Builder, EXPECTED_LIFE_EXTENSION_YR: number): void;
    static addServicerEpmId(builder: flatbuffers.Builder, SERVICER_EPM_IDOffset: flatbuffers.Offset): void;
    static addClientEpmId(builder: flatbuffers.Builder, CLIENT_EPM_IDOffset: flatbuffers.Offset): void;
    static addPropellantType(builder: flatbuffers.Builder, PROPELLANT_TYPEOffset: flatbuffers.Offset): void;
    static addFuelInterfaceType(builder: flatbuffers.Builder, FUEL_INTERFACE_TYPE: svcFuelInterfaceType): void;
    static addFuelInterfaceVendor(builder: flatbuffers.Builder, FUEL_INTERFACE_VENDOROffset: flatbuffers.Offset): void;
    static addPropellantMassTransferredKg(builder: flatbuffers.Builder, PROPELLANT_MASS_TRANSFERRED_KG: number): void;
    static addTransferStatus(builder: flatbuffers.Builder, TRANSFER_STATUS: svcTransferStatus): void;
    static addHostStationId(builder: flatbuffers.Builder, HOST_STATION_IDOffset: flatbuffers.Offset): void;
    static addBerthPortId(builder: flatbuffers.Builder, BERTH_PORT_IDOffset: flatbuffers.Offset): void;
    static addPressurizedVolumeM3(builder: flatbuffers.Builder, PRESSURIZED_VOLUME_M3: number): void;
    static addCargoMassKg(builder: flatbuffers.Builder, CARGO_MASS_KG: number): void;
    static addCrewAccessible(builder: flatbuffers.Builder, CREW_ACCESSIBLE: boolean): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static endSVC(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSVCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSVCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createSVC(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, OPERATION_TYPE: svcOperationType, PHASE: svcOperationPhase, SERVICER_OBJECT_IDOffset: flatbuffers.Offset, CLIENT_OBJECT_IDOffset: flatbuffers.Offset, ATTACHED_MODULE_IDOffset: flatbuffers.Offset, DCK_REF_IDOffset: flatbuffers.Offset, START_EPOCHOffset: flatbuffers.Offset, END_EPOCHOffset: flatbuffers.Offset, EXPECTED_LIFE_EXTENSION_YR: number, SERVICER_EPM_IDOffset: flatbuffers.Offset, CLIENT_EPM_IDOffset: flatbuffers.Offset, PROPELLANT_TYPEOffset: flatbuffers.Offset, FUEL_INTERFACE_TYPE: svcFuelInterfaceType, FUEL_INTERFACE_VENDOROffset: flatbuffers.Offset, PROPELLANT_MASS_TRANSFERRED_KG: number, TRANSFER_STATUS: svcTransferStatus, HOST_STATION_IDOffset: flatbuffers.Offset, BERTH_PORT_IDOffset: flatbuffers.Offset, PRESSURIZED_VOLUME_M3: number, CARGO_MASS_KG: number, CREW_ACCESSIBLE: boolean, NOTESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SVCT;
    unpackTo(_o: SVCT): void;
}
export declare class SVCT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    OPERATION_TYPE: svcOperationType;
    PHASE: svcOperationPhase;
    SERVICER_OBJECT_ID: string | Uint8Array | null;
    CLIENT_OBJECT_ID: string | Uint8Array | null;
    ATTACHED_MODULE_ID: string | Uint8Array | null;
    DCK_REF_ID: string | Uint8Array | null;
    START_EPOCH: string | Uint8Array | null;
    END_EPOCH: string | Uint8Array | null;
    EXPECTED_LIFE_EXTENSION_YR: number;
    SERVICER_EPM_ID: string | Uint8Array | null;
    CLIENT_EPM_ID: string | Uint8Array | null;
    PROPELLANT_TYPE: string | Uint8Array | null;
    FUEL_INTERFACE_TYPE: svcFuelInterfaceType;
    FUEL_INTERFACE_VENDOR: string | Uint8Array | null;
    PROPELLANT_MASS_TRANSFERRED_KG: number;
    TRANSFER_STATUS: svcTransferStatus;
    HOST_STATION_ID: string | Uint8Array | null;
    BERTH_PORT_ID: string | Uint8Array | null;
    PRESSURIZED_VOLUME_M3: number;
    CARGO_MASS_KG: number;
    CREW_ACCESSIBLE: boolean;
    NOTES: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, OPERATION_TYPE?: svcOperationType, PHASE?: svcOperationPhase, SERVICER_OBJECT_ID?: string | Uint8Array | null, CLIENT_OBJECT_ID?: string | Uint8Array | null, ATTACHED_MODULE_ID?: string | Uint8Array | null, DCK_REF_ID?: string | Uint8Array | null, START_EPOCH?: string | Uint8Array | null, END_EPOCH?: string | Uint8Array | null, EXPECTED_LIFE_EXTENSION_YR?: number, SERVICER_EPM_ID?: string | Uint8Array | null, CLIENT_EPM_ID?: string | Uint8Array | null, PROPELLANT_TYPE?: string | Uint8Array | null, FUEL_INTERFACE_TYPE?: svcFuelInterfaceType, FUEL_INTERFACE_VENDOR?: string | Uint8Array | null, PROPELLANT_MASS_TRANSFERRED_KG?: number, TRANSFER_STATUS?: svcTransferStatus, HOST_STATION_ID?: string | Uint8Array | null, BERTH_PORT_ID?: string | Uint8Array | null, PRESSURIZED_VOLUME_M3?: number, CARGO_MASS_KG?: number, CREW_ACCESSIBLE?: boolean, NOTES?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SVC.d.ts.map