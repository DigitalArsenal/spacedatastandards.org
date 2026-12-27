import * as flatbuffers from 'flatbuffers';
import { ooeAssessmentOutcome } from './ooeAssessmentOutcome.js';
import { ooeEvidenceType } from './ooeEvidenceType.js';
/**
 * One assessment of whether the event took place. One that a later assessment
 * replaces stays in the list, with SUPERSEDED true.
 */
export declare class OOEAssessment implements flatbuffers.IUnpackableObject<OOEAssessmentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OOEAssessment;
    static getRootAsOOEAssessment(bb: flatbuffers.ByteBuffer, obj?: OOEAssessment): OOEAssessment;
    static getSizePrefixedRootAsOOEAssessment(bb: flatbuffers.ByteBuffer, obj?: OOEAssessment): OOEAssessment;
    /**
     * When it was made (ISO 8601 UTC)
     */
    ASSESSMENT_EPOCH(): string | null;
    ASSESSMENT_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Who made it
     */
    SOURCE(): string | null;
    SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What it says
     */
    OUTCOME(): ooeAssessmentOutcome;
    /**
     * What it rests on
     */
    EVIDENCE_TYPE(): ooeEvidenceType;
    /**
     * The evidence, in words
     */
    EVIDENCE_DESCRIPTION(): string | null;
    EVIDENCE_DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * True once a later assessment replaces it
     */
    SUPERSEDED(): boolean;
    static startOOEAssessment(builder: flatbuffers.Builder): void;
    static addAssessmentEpoch(builder: flatbuffers.Builder, ASSESSMENT_EPOCHOffset: flatbuffers.Offset): void;
    static addSource(builder: flatbuffers.Builder, SOURCEOffset: flatbuffers.Offset): void;
    static addOutcome(builder: flatbuffers.Builder, OUTCOME: ooeAssessmentOutcome): void;
    static addEvidenceType(builder: flatbuffers.Builder, EVIDENCE_TYPE: ooeEvidenceType): void;
    static addEvidenceDescription(builder: flatbuffers.Builder, EVIDENCE_DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addSuperseded(builder: flatbuffers.Builder, SUPERSEDED: boolean): void;
    static endOOEAssessment(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOOEAssessment(builder: flatbuffers.Builder, ASSESSMENT_EPOCHOffset: flatbuffers.Offset, SOURCEOffset: flatbuffers.Offset, OUTCOME: ooeAssessmentOutcome, EVIDENCE_TYPE: ooeEvidenceType, EVIDENCE_DESCRIPTIONOffset: flatbuffers.Offset, SUPERSEDED: boolean): flatbuffers.Offset;
    unpack(): OOEAssessmentT;
    unpackTo(_o: OOEAssessmentT): void;
}
export declare class OOEAssessmentT implements flatbuffers.IGeneratedObject {
    ASSESSMENT_EPOCH: string | Uint8Array | null;
    SOURCE: string | Uint8Array | null;
    OUTCOME: ooeAssessmentOutcome;
    EVIDENCE_TYPE: ooeEvidenceType;
    EVIDENCE_DESCRIPTION: string | Uint8Array | null;
    SUPERSEDED: boolean;
    constructor(ASSESSMENT_EPOCH?: string | Uint8Array | null, SOURCE?: string | Uint8Array | null, OUTCOME?: ooeAssessmentOutcome, EVIDENCE_TYPE?: ooeEvidenceType, EVIDENCE_DESCRIPTION?: string | Uint8Array | null, SUPERSEDED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OOEAssessment.d.ts.map