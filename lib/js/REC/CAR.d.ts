import * as flatbuffers from 'flatbuffers';
import { CAREvidence, CAREvidenceT } from './CAREvidence.js';
import { carKind } from './carKind.js';
export declare class CAR implements flatbuffers.IUnpackableObject<CART> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CAR;
    static getRootAsCAR(bb: flatbuffers.ByteBuffer, obj?: CAR): CAR;
    static getSizePrefixedRootAsCAR(bb: flatbuffers.ByteBuffer, obj?: CAR): CAR;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Identifier, lowercase letters, digits and hyphens. It belongs to this standard only and never
     * equals a $SPC.ID.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    KIND(): carKind;
    /**
     * Activity (Atmospheric research, Commercial launch ...).
     */
    CATEGORY(): string | null;
    CATEGORY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Manufacturer or developer.
     */
    PROVIDER(): string | null;
    PROVIDER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Operator of a configuration (DLR, NOAA, NASA ...).
     */
    OPERATOR(): string | null;
    OPERATOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    COUNTRY(): string | null;
    COUNTRY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MODEL(): string | null;
    MODEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VARIANT(): string | null;
    VARIANT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Record type: Operator configuration, Manufacturer specification, Research instrument, Kit ...
     */
    STATUS(): string | null;
    STATUS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Civil use.
     */
    APPLICATION(): string | null;
    APPLICATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What an instrument measures.
     */
    MEASUREMENT(): string | null;
    MEASUREMENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Dimensions as reported, with units.
     */
    DIMENSIONS(): string | null;
    DIMENSIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Axis order, dimension basis and flight condition.
     */
    DIMENSION_BASIS(): string | null;
    DIMENSION_BASIS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    LENGTH_M(): number;
    WINGSPAN_M(): number;
    HEIGHT_M(): number;
    DIAMETER_M(): number;
    DIAMETER_MIN_M(): number;
    DIAMETER_MAX_M(): number;
    /**
     * Equipment mass as reported, with units and qualifications.
     */
    MASS(): string | null;
    MASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Payload as reported.
     */
    PAYLOAD(): string | null;
    PAYLOAD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * A stated limit.
     */
    PAYLOAD_LIMIT_KG(): number;
    /**
     * A separate typical, approximate or conditional quantity.
     */
    PAYLOAD_REFERENCE_KG(): number;
    PAYLOAD_BASIS(): string | null;
    PAYLOAD_BASIS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Occupancy.
     */
    CREW(): string | null;
    CREW(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ELECTRICAL(): string | null;
    ELECTRICAL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Operating conditions.
     */
    ENVIRONMENT(): string | null;
    ENVIRONMENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Installation.
     */
    MOUNTING(): string | null;
    MOUNTING(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Qualifications the values depend on.
     */
    CONDITIONS(): string | null;
    CONDITIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Original notice time of an UPDATE, ISO 8601 UTC.
     */
    PUBLISHED_UTC(): string | null;
    PUBLISHED_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sources, the primary first.
     */
    EVIDENCE(index: number, obj?: CAREvidence): CAREvidence | null;
    evidenceLength(): number;
    /**
     * $EPM.ORGANIZATION_ID of PROVIDER's (the manufacturer's or developer's) organization record.
     * PROVIDER stays the display name. Absent means unresolved (show PROVIDER), never filled by a guess.
     */
    PROVIDER_ORGANIZATION_ID(): string | null;
    PROVIDER_ORGANIZATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startCAR(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: carKind): void;
    static addCategory(builder: flatbuffers.Builder, CATEGORYOffset: flatbuffers.Offset): void;
    static addProvider(builder: flatbuffers.Builder, PROVIDEROffset: flatbuffers.Offset): void;
    static addOperator(builder: flatbuffers.Builder, OPERATOROffset: flatbuffers.Offset): void;
    static addCountry(builder: flatbuffers.Builder, COUNTRYOffset: flatbuffers.Offset): void;
    static addModel(builder: flatbuffers.Builder, MODELOffset: flatbuffers.Offset): void;
    static addVariant(builder: flatbuffers.Builder, VARIANTOffset: flatbuffers.Offset): void;
    static addStatus(builder: flatbuffers.Builder, STATUSOffset: flatbuffers.Offset): void;
    static addApplication(builder: flatbuffers.Builder, APPLICATIONOffset: flatbuffers.Offset): void;
    static addMeasurement(builder: flatbuffers.Builder, MEASUREMENTOffset: flatbuffers.Offset): void;
    static addDimensions(builder: flatbuffers.Builder, DIMENSIONSOffset: flatbuffers.Offset): void;
    static addDimensionBasis(builder: flatbuffers.Builder, DIMENSION_BASISOffset: flatbuffers.Offset): void;
    static addLengthM(builder: flatbuffers.Builder, LENGTH_M: number): void;
    static addWingspanM(builder: flatbuffers.Builder, WINGSPAN_M: number): void;
    static addHeightM(builder: flatbuffers.Builder, HEIGHT_M: number): void;
    static addDiameterM(builder: flatbuffers.Builder, DIAMETER_M: number): void;
    static addDiameterMinM(builder: flatbuffers.Builder, DIAMETER_MIN_M: number): void;
    static addDiameterMaxM(builder: flatbuffers.Builder, DIAMETER_MAX_M: number): void;
    static addMass(builder: flatbuffers.Builder, MASSOffset: flatbuffers.Offset): void;
    static addPayload(builder: flatbuffers.Builder, PAYLOADOffset: flatbuffers.Offset): void;
    static addPayloadLimitKg(builder: flatbuffers.Builder, PAYLOAD_LIMIT_KG: number): void;
    static addPayloadReferenceKg(builder: flatbuffers.Builder, PAYLOAD_REFERENCE_KG: number): void;
    static addPayloadBasis(builder: flatbuffers.Builder, PAYLOAD_BASISOffset: flatbuffers.Offset): void;
    static addCrew(builder: flatbuffers.Builder, CREWOffset: flatbuffers.Offset): void;
    static addElectrical(builder: flatbuffers.Builder, ELECTRICALOffset: flatbuffers.Offset): void;
    static addEnvironment(builder: flatbuffers.Builder, ENVIRONMENTOffset: flatbuffers.Offset): void;
    static addMounting(builder: flatbuffers.Builder, MOUNTINGOffset: flatbuffers.Offset): void;
    static addConditions(builder: flatbuffers.Builder, CONDITIONSOffset: flatbuffers.Offset): void;
    static addPublishedUtc(builder: flatbuffers.Builder, PUBLISHED_UTCOffset: flatbuffers.Offset): void;
    static addEvidence(builder: flatbuffers.Builder, EVIDENCEOffset: flatbuffers.Offset): void;
    static createEvidenceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startEvidenceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProviderOrganizationId(builder: flatbuffers.Builder, PROVIDER_ORGANIZATION_IDOffset: flatbuffers.Offset): void;
    static endCAR(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCARBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCARBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createCAR(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, KIND: carKind, CATEGORYOffset: flatbuffers.Offset, PROVIDEROffset: flatbuffers.Offset, OPERATOROffset: flatbuffers.Offset, COUNTRYOffset: flatbuffers.Offset, MODELOffset: flatbuffers.Offset, VARIANTOffset: flatbuffers.Offset, STATUSOffset: flatbuffers.Offset, APPLICATIONOffset: flatbuffers.Offset, MEASUREMENTOffset: flatbuffers.Offset, DIMENSIONSOffset: flatbuffers.Offset, DIMENSION_BASISOffset: flatbuffers.Offset, LENGTH_M: number, WINGSPAN_M: number, HEIGHT_M: number, DIAMETER_M: number, DIAMETER_MIN_M: number, DIAMETER_MAX_M: number, MASSOffset: flatbuffers.Offset, PAYLOADOffset: flatbuffers.Offset, PAYLOAD_LIMIT_KG: number, PAYLOAD_REFERENCE_KG: number, PAYLOAD_BASISOffset: flatbuffers.Offset, CREWOffset: flatbuffers.Offset, ELECTRICALOffset: flatbuffers.Offset, ENVIRONMENTOffset: flatbuffers.Offset, MOUNTINGOffset: flatbuffers.Offset, CONDITIONSOffset: flatbuffers.Offset, PUBLISHED_UTCOffset: flatbuffers.Offset, EVIDENCEOffset: flatbuffers.Offset, PROVIDER_ORGANIZATION_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CART;
    unpackTo(_o: CART): void;
}
export declare class CART implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    KIND: carKind;
    CATEGORY: string | Uint8Array | null;
    PROVIDER: string | Uint8Array | null;
    OPERATOR: string | Uint8Array | null;
    COUNTRY: string | Uint8Array | null;
    MODEL: string | Uint8Array | null;
    VARIANT: string | Uint8Array | null;
    STATUS: string | Uint8Array | null;
    APPLICATION: string | Uint8Array | null;
    MEASUREMENT: string | Uint8Array | null;
    DIMENSIONS: string | Uint8Array | null;
    DIMENSION_BASIS: string | Uint8Array | null;
    LENGTH_M: number;
    WINGSPAN_M: number;
    HEIGHT_M: number;
    DIAMETER_M: number;
    DIAMETER_MIN_M: number;
    DIAMETER_MAX_M: number;
    MASS: string | Uint8Array | null;
    PAYLOAD: string | Uint8Array | null;
    PAYLOAD_LIMIT_KG: number;
    PAYLOAD_REFERENCE_KG: number;
    PAYLOAD_BASIS: string | Uint8Array | null;
    CREW: string | Uint8Array | null;
    ELECTRICAL: string | Uint8Array | null;
    ENVIRONMENT: string | Uint8Array | null;
    MOUNTING: string | Uint8Array | null;
    CONDITIONS: string | Uint8Array | null;
    PUBLISHED_UTC: string | Uint8Array | null;
    EVIDENCE: (CAREvidenceT)[];
    PROVIDER_ORGANIZATION_ID: string | Uint8Array | null;
    constructor(ID?: string | Uint8Array | null, KIND?: carKind, CATEGORY?: string | Uint8Array | null, PROVIDER?: string | Uint8Array | null, OPERATOR?: string | Uint8Array | null, COUNTRY?: string | Uint8Array | null, MODEL?: string | Uint8Array | null, VARIANT?: string | Uint8Array | null, STATUS?: string | Uint8Array | null, APPLICATION?: string | Uint8Array | null, MEASUREMENT?: string | Uint8Array | null, DIMENSIONS?: string | Uint8Array | null, DIMENSION_BASIS?: string | Uint8Array | null, LENGTH_M?: number, WINGSPAN_M?: number, HEIGHT_M?: number, DIAMETER_M?: number, DIAMETER_MIN_M?: number, DIAMETER_MAX_M?: number, MASS?: string | Uint8Array | null, PAYLOAD?: string | Uint8Array | null, PAYLOAD_LIMIT_KG?: number, PAYLOAD_REFERENCE_KG?: number, PAYLOAD_BASIS?: string | Uint8Array | null, CREW?: string | Uint8Array | null, ELECTRICAL?: string | Uint8Array | null, ENVIRONMENT?: string | Uint8Array | null, MOUNTING?: string | Uint8Array | null, CONDITIONS?: string | Uint8Array | null, PUBLISHED_UTC?: string | Uint8Array | null, EVIDENCE?: (CAREvidenceT)[], PROVIDER_ORGANIZATION_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CAR.d.ts.map