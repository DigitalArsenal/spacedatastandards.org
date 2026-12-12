import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
import { mlsMilestoneKind } from './mlsMilestoneKind.js';
/**
 * One timed milestone of a flight: an instant, or a span when END_EPOCH is
 * set.
 */
export declare class MLSMilestone implements flatbuffers.IUnpackableObject<MLSMilestoneT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MLSMilestone;
    static getRootAsMLSMilestone(bb: flatbuffers.ByteBuffer, obj?: MLSMilestone): MLSMilestone;
    static getSizePrefixedRootAsMLSMilestone(bb: flatbuffers.ByteBuffer, obj?: MLSMilestone): MLSMilestone;
    /**
     * Identifier of the milestone, unique within its $MLS. PARENT_ID and
     * $VAM VAMPart.SEPARATION_MILESTONE_ID name a milestone by it.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Name as the source states it, such as "Orion/ICPS separation".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    KIND(): mlsMilestoneKind;
    /**
     * The instant, or the start of a span, as an ISO-8601 UTC timestamp at the
     * precision the source states.
     */
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * End of a span, such as the cutoff of a burn, as an ISO-8601 UTC
     * timestamp. Absent for an instant.
     */
    END_EPOCH(): string | null;
    END_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Seconds from the flight's T0_EPOCH to EPOCH as the source states them
     * (mission elapsed time). NaN when the source states none.
     */
    ELAPSED_S(): number;
    /**
     * NAIF integer code of the body the milestone happens at: the body flown
     * by, entered, landed on or splashed down on (301 the Moon, 399 the
     * Earth). 0, the solar-system barycenter and never a milestone's body,
     * when none is stated.
     */
    BODY_NAIF_ID(): number;
    /**
     * ID of the $SIT where the milestone happens: the launch pad of a
     * liftoff, the LANDING_SITE of a landing or splashdown. Empty when none
     * is stated.
     */
    SITE_ID(): string | null;
    SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ID of the milestone this one is part of, such as the phase that holds
     * it. Empty for a top-level milestone.
     */
    PARENT_ID(): string | null;
    PARENT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the exact bytes of the record that details this milestone: the
     * $LNE of a liftoff, the $LAM of an ascent, the $MNV of a burn.
     */
    RECORD_CID(): string | null;
    RECORD_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Free text about the milestone, such as the source's own note.
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source and lineage specific to this event, including a modeled time
     * derived from observations. When absent, use the flight record's
     * PROVENANCE. Describe timing precision and assumptions in DESCRIPTION.
     */
    PROVENANCE(obj?: PVN): PVN | null;
    static startMLSMilestone(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: mlsMilestoneKind): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addEndEpoch(builder: flatbuffers.Builder, END_EPOCHOffset: flatbuffers.Offset): void;
    static addElapsedS(builder: flatbuffers.Builder, ELAPSED_S: number): void;
    static addBodyNaifId(builder: flatbuffers.Builder, BODY_NAIF_ID: number): void;
    static addSiteId(builder: flatbuffers.Builder, SITE_IDOffset: flatbuffers.Offset): void;
    static addParentId(builder: flatbuffers.Builder, PARENT_IDOffset: flatbuffers.Offset): void;
    static addRecordCid(builder: flatbuffers.Builder, RECORD_CIDOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endMLSMilestone(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): MLSMilestoneT;
    unpackTo(_o: MLSMilestoneT): void;
}
export declare class MLSMilestoneT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    KIND: mlsMilestoneKind;
    EPOCH: string | Uint8Array | null;
    END_EPOCH: string | Uint8Array | null;
    ELAPSED_S: number;
    BODY_NAIF_ID: number;
    SITE_ID: string | Uint8Array | null;
    PARENT_ID: string | Uint8Array | null;
    RECORD_CID: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    PROVENANCE: PVNT | null;
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, KIND?: mlsMilestoneKind, EPOCH?: string | Uint8Array | null, END_EPOCH?: string | Uint8Array | null, ELAPSED_S?: number, BODY_NAIF_ID?: number, SITE_ID?: string | Uint8Array | null, PARENT_ID?: string | Uint8Array | null, RECORD_CID?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, PROVENANCE?: PVNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MLSMilestone.d.ts.map