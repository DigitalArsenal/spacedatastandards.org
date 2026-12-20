import * as flatbuffers from 'flatbuffers';
import { csaGroupKind } from './csaGroupKind.js';
/**
 * The rollup of the affected rows by owner or by operator.
 */
export declare class CSAGroup implements flatbuffers.IUnpackableObject<CSAGroupT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CSAGroup;
    static getRootAsCSAGroup(bb: flatbuffers.ByteBuffer, obj?: CSAGroup): CSAGroup;
    static getSizePrefixedRootAsCSAGroup(bb: flatbuffers.ByteBuffer, obj?: CSAGroup): CSAGroup;
    KEY_KIND(): csaGroupKind;
    /**
     * The owner code or the operator ID.
     */
    KEY(): string;
    KEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    AFFECTED_COUNT(): number;
    ENCOUNTER_COUNT(): number;
    /**
     * Largest MAX_PROBABILITY among the group's rows. NaN: none computed.
     */
    MAX_PROBABILITY(): number;
    static startCSAGroup(builder: flatbuffers.Builder): void;
    static addKeyKind(builder: flatbuffers.Builder, KEY_KIND: csaGroupKind): void;
    static addKey(builder: flatbuffers.Builder, KEYOffset: flatbuffers.Offset): void;
    static addAffectedCount(builder: flatbuffers.Builder, AFFECTED_COUNT: number): void;
    static addEncounterCount(builder: flatbuffers.Builder, ENCOUNTER_COUNT: number): void;
    static addMaxProbability(builder: flatbuffers.Builder, MAX_PROBABILITY: number): void;
    static endCSAGroup(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCSAGroup(builder: flatbuffers.Builder, KEY_KIND: csaGroupKind, KEYOffset: flatbuffers.Offset, AFFECTED_COUNT: number, ENCOUNTER_COUNT: number, MAX_PROBABILITY: number): flatbuffers.Offset;
    unpack(): CSAGroupT;
    unpackTo(_o: CSAGroupT): void;
}
export declare class CSAGroupT implements flatbuffers.IGeneratedObject {
    KEY_KIND: csaGroupKind;
    KEY: string | Uint8Array | null;
    AFFECTED_COUNT: number;
    ENCOUNTER_COUNT: number;
    MAX_PROBABILITY: number;
    constructor(KEY_KIND?: csaGroupKind, KEY?: string | Uint8Array | null, AFFECTED_COUNT?: number, ENCOUNTER_COUNT?: number, MAX_PROBABILITY?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CSAGroup.d.ts.map