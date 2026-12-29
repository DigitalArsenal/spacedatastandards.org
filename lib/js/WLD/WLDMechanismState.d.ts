import * as flatbuffers from 'flatbuffers';
/**
 * State of one articulated mechanism or hatch on a world entity.
 */
export declare class WLDMechanismState implements flatbuffers.IUnpackableObject<WLDMechanismStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WLDMechanismState;
    static getRootAsWLDMechanismState(bb: flatbuffers.ByteBuffer, obj?: WLDMechanismState): WLDMechanismState;
    static getSizePrefixedRootAsWLDMechanismState(bb: flatbuffers.ByteBuffer, obj?: WLDMechanismState): WLDMechanismState;
    /**
     * Mechanism identifier matching VAM/PVS node or station name.
     */
    MECHANISM_ID(): string;
    MECHANISM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Current normalized position or angle (0 stowed to 1 deployed, or rad).
     */
    VALUE(): number;
    /**
     * Target value for an in-progress motion.
     */
    TARGET_VALUE(): number;
    /**
     * Motion start and end epochs in TAI seconds since J2000.
     */
    START_EPOCH_TAI_S(): number;
    END_EPOCH_TAI_S(): number;
    /**
     * True when safety interlocks prevent motion.
     */
    LOCKED(): boolean;
    static startWLDMechanismState(builder: flatbuffers.Builder): void;
    static addMechanismId(builder: flatbuffers.Builder, MECHANISM_IDOffset: flatbuffers.Offset): void;
    static addValue(builder: flatbuffers.Builder, VALUE: number): void;
    static addTargetValue(builder: flatbuffers.Builder, TARGET_VALUE: number): void;
    static addStartEpochTaiS(builder: flatbuffers.Builder, START_EPOCH_TAI_S: number): void;
    static addEndEpochTaiS(builder: flatbuffers.Builder, END_EPOCH_TAI_S: number): void;
    static addLocked(builder: flatbuffers.Builder, LOCKED: boolean): void;
    static endWLDMechanismState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWLDMechanismState(builder: flatbuffers.Builder, MECHANISM_IDOffset: flatbuffers.Offset, VALUE: number, TARGET_VALUE: number, START_EPOCH_TAI_S: number, END_EPOCH_TAI_S: number, LOCKED: boolean): flatbuffers.Offset;
    unpack(): WLDMechanismStateT;
    unpackTo(_o: WLDMechanismStateT): void;
}
export declare class WLDMechanismStateT implements flatbuffers.IGeneratedObject {
    MECHANISM_ID: string | Uint8Array | null;
    VALUE: number;
    TARGET_VALUE: number;
    START_EPOCH_TAI_S: number;
    END_EPOCH_TAI_S: number;
    LOCKED: boolean;
    constructor(MECHANISM_ID?: string | Uint8Array | null, VALUE?: number, TARGET_VALUE?: number, START_EPOCH_TAI_S?: number, END_EPOCH_TAI_S?: number, LOCKED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WLDMechanismState.d.ts.map