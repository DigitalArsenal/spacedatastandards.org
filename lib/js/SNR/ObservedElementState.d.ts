import * as flatbuffers from 'flatbuffers';
import { oppElementDeployState } from './oppElementDeployState.js';
/**
 * One part of the object as it was seen. ANGLE_DEG and DIMENSION_M are read off
 * the observation that the snapshot cites. They are not the object's sourced
 * size: that is an OPPQuantity in DIMENSIONS or SURFACES.
 */
export declare class ObservedElementState implements flatbuffers.IUnpackableObject<ObservedElementStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ObservedElementState;
    static getRootAsObservedElementState(bb: flatbuffers.ByteBuffer, obj?: ObservedElementState): ObservedElementState;
    static getSizePrefixedRootAsObservedElementState(bb: flatbuffers.ByteBuffer, obj?: ObservedElementState): ObservedElementState;
    /**
     * Name of the part, such as "PAYLOAD_BAY_DOORS"
     */
    ELEMENT_NAME(): string | null;
    ELEMENT_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Kind of part, such as "DOOR" or "SOLAR_ARRAY"
     */
    ELEMENT_KIND(): string | null;
    ELEMENT_KIND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The state it was seen in
     */
    STATE(): oppElementDeployState;
    /**
     * Angle from its closed or stowed position, degrees. NaN means not stated
     */
    ANGLE_DEG(): number;
    /**
     * Its largest dimension as seen, m. NaN means not stated
     */
    DIMENSION_M(): number;
    /**
     * How many of it were seen. 0 means not stated
     */
    COUNT(): number;
    /**
     * Name of the node of the $VAM model that shows it
     */
    VAM_NODE_NAME(): string | null;
    VAM_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startObservedElementState(builder: flatbuffers.Builder): void;
    static addElementName(builder: flatbuffers.Builder, ELEMENT_NAMEOffset: flatbuffers.Offset): void;
    static addElementKind(builder: flatbuffers.Builder, ELEMENT_KINDOffset: flatbuffers.Offset): void;
    static addState(builder: flatbuffers.Builder, STATE: oppElementDeployState): void;
    static addAngleDeg(builder: flatbuffers.Builder, ANGLE_DEG: number): void;
    static addDimensionM(builder: flatbuffers.Builder, DIMENSION_M: number): void;
    static addCount(builder: flatbuffers.Builder, COUNT: number): void;
    static addVamNodeName(builder: flatbuffers.Builder, VAM_NODE_NAMEOffset: flatbuffers.Offset): void;
    static endObservedElementState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createObservedElementState(builder: flatbuffers.Builder, ELEMENT_NAMEOffset: flatbuffers.Offset, ELEMENT_KINDOffset: flatbuffers.Offset, STATE: oppElementDeployState, ANGLE_DEG: number, DIMENSION_M: number, COUNT: number, VAM_NODE_NAMEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ObservedElementStateT;
    unpackTo(_o: ObservedElementStateT): void;
}
export declare class ObservedElementStateT implements flatbuffers.IGeneratedObject {
    ELEMENT_NAME: string | Uint8Array | null;
    ELEMENT_KIND: string | Uint8Array | null;
    STATE: oppElementDeployState;
    ANGLE_DEG: number;
    DIMENSION_M: number;
    COUNT: number;
    VAM_NODE_NAME: string | Uint8Array | null;
    constructor(ELEMENT_NAME?: string | Uint8Array | null, ELEMENT_KIND?: string | Uint8Array | null, STATE?: oppElementDeployState, ANGLE_DEG?: number, DIMENSION_M?: number, COUNT?: number, VAM_NODE_NAME?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ObservedElementState.d.ts.map