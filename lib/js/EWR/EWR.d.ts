import * as flatbuffers from 'flatbuffers';
import { EWRActiveJamming, EWRActiveJammingT } from './EWRActiveJamming.js';
import { EWRContact, EWRContactT } from './EWRContact.js';
import { EWRPassiveSensorSpec, EWRPassiveSensorSpecT } from './EWRPassiveSensorSpec.js';
/**
 * Electronic Warfare
 */
export declare class EWR implements flatbuffers.IUnpackableObject<EWRT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EWR;
    static getRootAsEWR(bb: flatbuffers.ByteBuffer, obj?: EWR): EWR;
    static getSizePrefixedRootAsEWR(bb: flatbuffers.ByteBuffer, obj?: EWR): EWR;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    SYSTEM_ID(): number;
    ENTITY_ID(): number;
    ESM_ACTIVE(): boolean;
    ECM_ACTIVE(): boolean;
    RWR_ACTIVE(): boolean;
    ESM_CONTACTS(index: number): string;
    ESM_CONTACTS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    esmContactsLength(): number;
    ACTIVE_JAMMING(index: number): string;
    ACTIVE_JAMMING(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    activeJammingLength(): number;
    COUNTERMEASURES(): string | null;
    COUNTERMEASURES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    THREAT_WARNINGS(index: number): string;
    THREAT_WARNINGS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    threatWarningsLength(): number;
    EMCON_LEVEL(): number;
    LAST_UPDATE_MS(): bigint;
    /**
     * Canonical string entity identifier owning this EW suite.
     */
    HOST_ENTITY_ID(): string | null;
    HOST_ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Epoch as an ISO-8601 UTC timestamp.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Reference frame code (e.g. "ECEF", "ECI_J2000", "BODY").
     */
    REFERENCE_FRAME(): string | null;
    REFERENCE_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Faction identifier ($OPS.FACTIONS[].FACTION_ID).
     */
    FACTION_ID(): string | null;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Typed active jamming assignments (superseding untyped ACTIVE_JAMMING strings).
     */
    TYPED_JAMMING(index: number, obj?: EWRActiveJamming): EWRActiveJamming | null;
    typedJammingLength(): number;
    /**
     * Typed ESM contacts (superseding untyped ESM_CONTACTS strings).
     */
    TYPED_CONTACTS(index: number, obj?: EWRContact): EWRContact | null;
    typedContactsLength(): number;
    /**
     * What the suite's passive ESM sensor can do. Absent when not stated.
     */
    PASSIVE_SENSOR_SPEC(obj?: EWRPassiveSensorSpec): EWRPassiveSensorSpec | null;
    /**
     * $SEN.ID of the sensor that made TYPED_CONTACTS. Absent when not stated.
     */
    SENSOR_ID(): string | null;
    SENSOR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEWR(builder: flatbuffers.Builder): void;
    static addSystemId(builder: flatbuffers.Builder, SYSTEM_ID: number): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_ID: number): void;
    static addEsmActive(builder: flatbuffers.Builder, ESM_ACTIVE: boolean): void;
    static addEcmActive(builder: flatbuffers.Builder, ECM_ACTIVE: boolean): void;
    static addRwrActive(builder: flatbuffers.Builder, RWR_ACTIVE: boolean): void;
    static addEsmContacts(builder: flatbuffers.Builder, ESM_CONTACTSOffset: flatbuffers.Offset): void;
    static createEsmContactsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEsmContactsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addActiveJamming(builder: flatbuffers.Builder, ACTIVE_JAMMINGOffset: flatbuffers.Offset): void;
    static createActiveJammingVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startActiveJammingVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCountermeasures(builder: flatbuffers.Builder, COUNTERMEASURESOffset: flatbuffers.Offset): void;
    static addThreatWarnings(builder: flatbuffers.Builder, THREAT_WARNINGSOffset: flatbuffers.Offset): void;
    static createThreatWarningsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startThreatWarningsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEmconLevel(builder: flatbuffers.Builder, EMCON_LEVEL: number): void;
    static addLastUpdateMs(builder: flatbuffers.Builder, LAST_UPDATE_MS: bigint): void;
    static addHostEntityId(builder: flatbuffers.Builder, HOST_ENTITY_IDOffset: flatbuffers.Offset): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addTypedJamming(builder: flatbuffers.Builder, TYPED_JAMMINGOffset: flatbuffers.Offset): void;
    static createTypedJammingVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTypedJammingVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTypedContacts(builder: flatbuffers.Builder, TYPED_CONTACTSOffset: flatbuffers.Offset): void;
    static createTypedContactsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startTypedContactsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPassiveSensorSpec(builder: flatbuffers.Builder, PASSIVE_SENSOR_SPECOffset: flatbuffers.Offset): void;
    static addSensorId(builder: flatbuffers.Builder, SENSOR_IDOffset: flatbuffers.Offset): void;
    static endEWR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishEWRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedEWRBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): EWRT;
    unpackTo(_o: EWRT): void;
}
export declare class EWRT implements flatbuffers.IGeneratedObject {
    SYSTEM_ID: number;
    ENTITY_ID: number;
    ESM_ACTIVE: boolean;
    ECM_ACTIVE: boolean;
    RWR_ACTIVE: boolean;
    ESM_CONTACTS: (string)[];
    ACTIVE_JAMMING: (string)[];
    COUNTERMEASURES: string | Uint8Array | null;
    THREAT_WARNINGS: (string)[];
    EMCON_LEVEL: number;
    LAST_UPDATE_MS: bigint;
    HOST_ENTITY_ID: string | Uint8Array | null;
    EPOCH: string | Uint8Array | null;
    REFERENCE_FRAME: string | Uint8Array | null;
    FACTION_ID: string | Uint8Array | null;
    TYPED_JAMMING: (EWRActiveJammingT)[];
    TYPED_CONTACTS: (EWRContactT)[];
    PASSIVE_SENSOR_SPEC: EWRPassiveSensorSpecT | null;
    SENSOR_ID: string | Uint8Array | null;
    constructor(SYSTEM_ID?: number, ENTITY_ID?: number, ESM_ACTIVE?: boolean, ECM_ACTIVE?: boolean, RWR_ACTIVE?: boolean, ESM_CONTACTS?: (string)[], ACTIVE_JAMMING?: (string)[], COUNTERMEASURES?: string | Uint8Array | null, THREAT_WARNINGS?: (string)[], EMCON_LEVEL?: number, LAST_UPDATE_MS?: bigint, HOST_ENTITY_ID?: string | Uint8Array | null, EPOCH?: string | Uint8Array | null, REFERENCE_FRAME?: string | Uint8Array | null, FACTION_ID?: string | Uint8Array | null, TYPED_JAMMING?: (EWRActiveJammingT)[], TYPED_CONTACTS?: (EWRContactT)[], PASSIVE_SENSOR_SPEC?: EWRPassiveSensorSpecT | null, SENSOR_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EWR.d.ts.map