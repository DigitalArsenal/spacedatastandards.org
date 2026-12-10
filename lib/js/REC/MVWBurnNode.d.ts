import * as flatbuffers from 'flatbuffers';
import { mvwFrame } from './mvwFrame.js';
/**
 * One impulsive or finite maneuver node with explicit mandatory frame.
 */
export declare class MVWBurnNode implements flatbuffers.IUnpackableObject<MVWBurnNodeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MVWBurnNode;
    static getRootAsMVWBurnNode(bb: flatbuffers.ByteBuffer, obj?: MVWBurnNode): MVWBurnNode;
    static getSizePrefixedRootAsMVWBurnNode(bb: flatbuffers.ByteBuffer, obj?: MVWBurnNode): MVWBurnNode;
    NODE_ID(): string | null;
    NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    EPOCH_S(): number;
    DURATION_S(): number;
    FRAME(): mvwFrame;
    DV_X_M_S(): number;
    DV_Y_M_S(): number;
    DV_Z_M_S(): number;
    THRUST_N(): number;
    ISP_S(): number;
    PROPELLANT_KG(): number;
    IS_FINITE(): boolean;
    static startMVWBurnNode(builder: flatbuffers.Builder): void;
    static addNodeId(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset): void;
    static addEpochS(builder: flatbuffers.Builder, EPOCH_S: number): void;
    static addDurationS(builder: flatbuffers.Builder, DURATION_S: number): void;
    static addFrame(builder: flatbuffers.Builder, FRAME: mvwFrame): void;
    static addDvXMS(builder: flatbuffers.Builder, DV_X_M_S: number): void;
    static addDvYMS(builder: flatbuffers.Builder, DV_Y_M_S: number): void;
    static addDvZMS(builder: flatbuffers.Builder, DV_Z_M_S: number): void;
    static addThrustN(builder: flatbuffers.Builder, THRUST_N: number): void;
    static addIspS(builder: flatbuffers.Builder, ISP_S: number): void;
    static addPropellantKg(builder: flatbuffers.Builder, PROPELLANT_KG: number): void;
    static addIsFinite(builder: flatbuffers.Builder, IS_FINITE: boolean): void;
    static endMVWBurnNode(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMVWBurnNode(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset, EPOCH_S: number, DURATION_S: number, FRAME: mvwFrame, DV_X_M_S: number, DV_Y_M_S: number, DV_Z_M_S: number, THRUST_N: number, ISP_S: number, PROPELLANT_KG: number, IS_FINITE: boolean): flatbuffers.Offset;
    unpack(): MVWBurnNodeT;
    unpackTo(_o: MVWBurnNodeT): void;
}
export declare class MVWBurnNodeT implements flatbuffers.IGeneratedObject {
    NODE_ID: string | Uint8Array | null;
    EPOCH_S: number;
    DURATION_S: number;
    FRAME: mvwFrame;
    DV_X_M_S: number;
    DV_Y_M_S: number;
    DV_Z_M_S: number;
    THRUST_N: number;
    ISP_S: number;
    PROPELLANT_KG: number;
    IS_FINITE: boolean;
    constructor(NODE_ID?: string | Uint8Array | null, EPOCH_S?: number, DURATION_S?: number, FRAME?: mvwFrame, DV_X_M_S?: number, DV_Y_M_S?: number, DV_Z_M_S?: number, THRUST_N?: number, ISP_S?: number, PROPELLANT_KG?: number, IS_FINITE?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MVWBurnNode.d.ts.map