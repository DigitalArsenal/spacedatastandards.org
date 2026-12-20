import * as flatbuffers from 'flatbuffers';
import { csaAffectedKind } from './csaAffectedKind.js';
import { csaOwnerScheme } from './csaOwnerScheme.js';
/**
 * One third party the event affects.
 */
export declare class CSAAffected implements flatbuffers.IUnpackableObject<CSAAffectedT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CSAAffected;
    static getRootAsCSAAffected(bb: flatbuffers.ByteBuffer, obj?: CSAAffected): CSAAffected;
    static getSizePrefixedRootAsCSAAffected(bb: flatbuffers.ByteBuffer, obj?: CSAAffected): CSAAffected;
    KIND(): csaAffectedKind;
    /**
     * The entity ID the run used, or the $SIT ID.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * NORAD catalog number. 0: a site, or an object that has none.
     */
    NORAD_CAT_ID(): number;
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The owner code as the catalog writes it, and how it is coded.
     */
    OWNER(): string | null;
    OWNER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OWNER_SCHEME(): csaOwnerScheme;
    /**
     * Operators: for an object the $EGP group IDs of class operator, for a site the $EPM
     * ORGANIZATION_IDs of role OPERATOR.
     */
    OPERATOR_IDS(index: number): string;
    OPERATOR_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    operatorIdsLength(): number;
    /**
     * Encounters of the debris cloud with this object in the period (SPACE_OBJECT only; -1 not stated).
     */
    ENCOUNTER_COUNT(): number;
    /**
     * Distinct fragments that had an encounter with it (-1 not stated).
     */
    FRAGMENT_COUNT(): number;
    /**
     * Smallest miss distance over the encounters, in meters. NaN: none.
     */
    MIN_MISS_DISTANCE_M(): number;
    /**
     * Time of closest approach of the first encounter.
     */
    FIRST_TCA(): string | null;
    FIRST_TCA(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Largest collision probability over the encounters, by PROBABILITY_ALGORITHM. NaN: none computed.
     */
    MAX_PROBABILITY(): number;
    static startCSAAffected(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: csaAffectedKind): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addOwner(builder: flatbuffers.Builder, OWNEROffset: flatbuffers.Offset): void;
    static addOwnerScheme(builder: flatbuffers.Builder, OWNER_SCHEME: csaOwnerScheme): void;
    static addOperatorIds(builder: flatbuffers.Builder, OPERATOR_IDSOffset: flatbuffers.Offset): void;
    static createOperatorIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startOperatorIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addEncounterCount(builder: flatbuffers.Builder, ENCOUNTER_COUNT: number): void;
    static addFragmentCount(builder: flatbuffers.Builder, FRAGMENT_COUNT: number): void;
    static addMinMissDistanceM(builder: flatbuffers.Builder, MIN_MISS_DISTANCE_M: number): void;
    static addFirstTca(builder: flatbuffers.Builder, FIRST_TCAOffset: flatbuffers.Offset): void;
    static addMaxProbability(builder: flatbuffers.Builder, MAX_PROBABILITY: number): void;
    static endCSAAffected(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCSAAffected(builder: flatbuffers.Builder, KIND: csaAffectedKind, IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, NAMEOffset: flatbuffers.Offset, OWNEROffset: flatbuffers.Offset, OWNER_SCHEME: csaOwnerScheme, OPERATOR_IDSOffset: flatbuffers.Offset, ENCOUNTER_COUNT: number, FRAGMENT_COUNT: number, MIN_MISS_DISTANCE_M: number, FIRST_TCAOffset: flatbuffers.Offset, MAX_PROBABILITY: number): flatbuffers.Offset;
    unpack(): CSAAffectedT;
    unpackTo(_o: CSAAffectedT): void;
}
export declare class CSAAffectedT implements flatbuffers.IGeneratedObject {
    KIND: csaAffectedKind;
    ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    NAME: string | Uint8Array | null;
    OWNER: string | Uint8Array | null;
    OWNER_SCHEME: csaOwnerScheme;
    OPERATOR_IDS: (string)[];
    ENCOUNTER_COUNT: number;
    FRAGMENT_COUNT: number;
    MIN_MISS_DISTANCE_M: number;
    FIRST_TCA: string | Uint8Array | null;
    MAX_PROBABILITY: number;
    constructor(KIND?: csaAffectedKind, ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, NAME?: string | Uint8Array | null, OWNER?: string | Uint8Array | null, OWNER_SCHEME?: csaOwnerScheme, OPERATOR_IDS?: (string)[], ENCOUNTER_COUNT?: number, FRAGMENT_COUNT?: number, MIN_MISS_DISTANCE_M?: number, FIRST_TCA?: string | Uint8Array | null, MAX_PROBABILITY?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CSAAffected.d.ts.map