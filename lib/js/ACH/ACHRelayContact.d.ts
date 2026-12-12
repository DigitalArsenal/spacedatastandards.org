import * as flatbuffers from 'flatbuffers';
/**
 * A selected three-hop route for [START_S, END_S), in seconds from EPOCH.
 * Each relay indexes the corresponding ordered list in ACHRelayNetwork.
 */
export declare class ACHRelayContact implements flatbuffers.IUnpackableObject<ACHRelayContactT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHRelayContact;
    static getRootAsACHRelayContact(bb: flatbuffers.ByteBuffer, obj?: ACHRelayContact): ACHRelayContact;
    static getSizePrefixedRootAsACHRelayContact(bb: flatbuffers.ByteBuffer, obj?: ACHRelayContact): ACHRelayContact;
    START_S(): number;
    END_S(): number;
    FIRST_INDEX(): number;
    SECOND_INDEX(): number;
    static startACHRelayContact(builder: flatbuffers.Builder): void;
    static addStartS(builder: flatbuffers.Builder, START_S: number): void;
    static addEndS(builder: flatbuffers.Builder, END_S: number): void;
    static addFirstIndex(builder: flatbuffers.Builder, FIRST_INDEX: number): void;
    static addSecondIndex(builder: flatbuffers.Builder, SECOND_INDEX: number): void;
    static endACHRelayContact(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHRelayContact(builder: flatbuffers.Builder, START_S: number, END_S: number, FIRST_INDEX: number, SECOND_INDEX: number): flatbuffers.Offset;
    unpack(): ACHRelayContactT;
    unpackTo(_o: ACHRelayContactT): void;
}
export declare class ACHRelayContactT implements flatbuffers.IGeneratedObject {
    START_S: number;
    END_S: number;
    FIRST_INDEX: number;
    SECOND_INDEX: number;
    constructor(START_S?: number, END_S?: number, FIRST_INDEX?: number, SECOND_INDEX?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHRelayContact.d.ts.map