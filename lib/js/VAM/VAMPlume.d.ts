import * as flatbuffers from 'flatbuffers';
import { VAMVector3, VAMVector3T } from './VAMVector3.js';
/**
 * A visual exhaust anchor on one part for one continuous display interval.
 * Geometry follows the prepared model. This record supplies no propulsion
 * or trajectory inputs. Both event IDs must resolve to distinct, ordered,
 * timed milestones of this flight. Draw only while the part is visible.
 */
export declare class VAMPlume implements flatbuffers.IUnpackableObject<VAMPlumeT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMPlume;
    static getRootAsVAMPlume(bb: flatbuffers.ByteBuffer, obj?: VAMPlume): VAMPlume;
    static getSizePrefixedRootAsVAMPlume(bb: flatbuffers.ByteBuffer, obj?: VAMPlume): VAMPlume;
    /**
     * Center of the outlet in canonical part-local meters, relative to the
     * prepared part model origin before its assembly rotation and translation.
     * +X points forward, +Y laterally and +Z up.
     */
    OFFSET(obj?: VAMVector3): VAMVector3 | null;
    /**
     * Outward unit vector in the same local axes, before assembly rotation.
     */
    DIRECTION(obj?: VAMVector3): VAMVector3 | null;
    /**
     * Finite positive visual outlet radius in meters.
     */
    RADIUS_METERS(): number;
    /**
     * ID of the $MLS event starting the display interval, inclusive.
     */
    IGNITION_MILESTONE_ID(): string;
    IGNITION_MILESTONE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * ID of the $MLS event ending the display interval, exclusive.
     */
    CUTOFF_MILESTONE_ID(): string;
    CUTOFF_MILESTONE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    static startVAMPlume(builder: flatbuffers.Builder): void;
    static addOffset(builder: flatbuffers.Builder, OFFSETOffset: flatbuffers.Offset): void;
    static addDirection(builder: flatbuffers.Builder, DIRECTIONOffset: flatbuffers.Offset): void;
    static addRadiusMeters(builder: flatbuffers.Builder, RADIUS_METERS: number): void;
    static addIgnitionMilestoneId(builder: flatbuffers.Builder, IGNITION_MILESTONE_IDOffset: flatbuffers.Offset): void;
    static addCutoffMilestoneId(builder: flatbuffers.Builder, CUTOFF_MILESTONE_IDOffset: flatbuffers.Offset): void;
    static endVAMPlume(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VAMPlumeT;
    unpackTo(_o: VAMPlumeT): void;
}
export declare class VAMPlumeT implements flatbuffers.IGeneratedObject {
    OFFSET: VAMVector3T | null;
    DIRECTION: VAMVector3T | null;
    RADIUS_METERS: number;
    IGNITION_MILESTONE_ID: string | Uint8Array | null;
    CUTOFF_MILESTONE_ID: string | Uint8Array | null;
    constructor(OFFSET?: VAMVector3T | null, DIRECTION?: VAMVector3T | null, RADIUS_METERS?: number, IGNITION_MILESTONE_ID?: string | Uint8Array | null, CUTOFF_MILESTONE_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMPlume.d.ts.map