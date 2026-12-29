import * as flatbuffers from 'flatbuffers';
import { SPCActuation, SPCActuationT } from './SPCActuation.js';
import { SPCGeometry, SPCGeometryT } from './SPCGeometry.js';
import { SPCInterface, SPCInterfaceT } from './SPCInterface.js';
import { SPCMass, SPCMassT } from './SPCMass.js';
import { SPCModel3D, SPCModel3DT } from './SPCModel3D.js';
import { SPCPhoto, SPCPhotoT } from './SPCPhoto.js';
import { SPCPower, SPCPowerT } from './SPCPower.js';
import { SPCRadio, SPCRadioT } from './SPCRadio.js';
import { SPCRecovery, SPCRecoveryT } from './SPCRecovery.js';
import { SPCSensing, SPCSensingT } from './SPCSensing.js';
import { SPCSolar, SPCSolarT } from './SPCSolar.js';
import { SPCSource, SPCSourceT } from './SPCSource.js';
import { SPCStructural, SPCStructuralT } from './SPCStructural.js';
import { SPCThermal, SPCThermalT } from './SPCThermal.js';
import { spcProductKind } from './spcProductKind.js';
import { spcProductRole } from './spcProductRole.js';
export declare class SPC implements flatbuffers.IUnpackableObject<SPCT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPC;
    static getRootAsSPC(bb: flatbuffers.ByteBuffer, obj?: SPC): SPC;
    static getSizePrefixedRootAsSPC(bb: flatbuffers.ByteBuffer, obj?: SPC): SPC;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Product identifier, lowercase letters, digits and hyphens. Joins $OPP.ID and, for a bus, $BUS.ID.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    KIND(): spcProductKind;
    ROLE(): spcProductRole;
    /**
     * platform, camera, radio, computer, eps, battery, solar_array, reaction_wheel, thermal ...
     */
    CATEGORY(): string | null;
    CATEGORY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MAKER(): string | null;
    MAKER(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MODEL(): string | null;
    MODEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    VARIANT(): string | null;
    VARIANT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Qualifications the ratings depend on. Read with every rating.
     */
    CONDITIONS(): string | null;
    CONDITIONS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Primary source of the product and when it was read.
     */
    URL(): string | null;
    URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    RETRIEVED_UTC(): string | null;
    RETRIEVED_UTC(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Every other source, each with its own link and date, and the fields it supports.
     */
    SOURCES(index: number, obj?: SPCSource): SPCSource | null;
    sourcesLength(): number;
    MASS(obj?: SPCMass): SPCMass | null;
    GEOMETRY(obj?: SPCGeometry): SPCGeometry | null;
    POWER(obj?: SPCPower): SPCPower | null;
    INTERFACE(obj?: SPCInterface): SPCInterface | null;
    THERMAL(obj?: SPCThermal): SPCThermal | null;
    RADIO(obj?: SPCRadio): SPCRadio | null;
    SOLAR(obj?: SPCSolar): SPCSolar | null;
    SENSING(obj?: SPCSensing): SPCSensing | null;
    ACTUATION(obj?: SPCActuation): SPCActuation | null;
    /**
     * $EPM.ORGANIZATION_ID of MAKER's organization record. MAKER stays the display name. Absent means
     * unresolved (show MAKER), never filled by a guess.
     */
    MAKER_ORGANIZATION_ID(): string | null;
    MAKER_ORGANIZATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Photos of the product in the maker's presentation order; the first WHOLE one is the card picture.
     */
    PHOTOS(index: number, obj?: SPCPhoto): SPCPhoto | null;
    photosLength(): number;
    /**
     * Our 3D model of the product. Absent: none made.
     */
    MODEL_3D(obj?: SPCModel3D): SPCModel3D | null;
    /**
     * Optional reference to a canonical $ROC record ID for propulsion/stage exhaust data (never duplicated here).
     */
    ROC_REF_ID(): string | null;
    ROC_REF_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    STRUCTURAL(obj?: SPCStructural): SPCStructural | null;
    RECOVERY(obj?: SPCRecovery): SPCRecovery | null;
    /**
     * Published unit cost, USD. NaN: not stated.
     */
    UNIT_COST_USD(): number;
    /**
     * Calendar year of UNIT_COST_USD. -1: not stated.
     */
    COST_YEAR(): number;
    static startSPC(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: spcProductKind): void;
    static addRole(builder: flatbuffers.Builder, ROLE: spcProductRole): void;
    static addCategory(builder: flatbuffers.Builder, CATEGORYOffset: flatbuffers.Offset): void;
    static addMaker(builder: flatbuffers.Builder, MAKEROffset: flatbuffers.Offset): void;
    static addModel(builder: flatbuffers.Builder, MODELOffset: flatbuffers.Offset): void;
    static addVariant(builder: flatbuffers.Builder, VARIANTOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addConditions(builder: flatbuffers.Builder, CONDITIONSOffset: flatbuffers.Offset): void;
    static addUrl(builder: flatbuffers.Builder, URLOffset: flatbuffers.Offset): void;
    static addRetrievedUtc(builder: flatbuffers.Builder, RETRIEVED_UTCOffset: flatbuffers.Offset): void;
    static addSources(builder: flatbuffers.Builder, SOURCESOffset: flatbuffers.Offset): void;
    static createSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMass(builder: flatbuffers.Builder, MASSOffset: flatbuffers.Offset): void;
    static addGeometry(builder: flatbuffers.Builder, GEOMETRYOffset: flatbuffers.Offset): void;
    static addPower(builder: flatbuffers.Builder, POWEROffset: flatbuffers.Offset): void;
    static addInterface(builder: flatbuffers.Builder, INTERFACEOffset: flatbuffers.Offset): void;
    static addThermal(builder: flatbuffers.Builder, THERMALOffset: flatbuffers.Offset): void;
    static addRadio(builder: flatbuffers.Builder, RADIOOffset: flatbuffers.Offset): void;
    static addSolar(builder: flatbuffers.Builder, SOLAROffset: flatbuffers.Offset): void;
    static addSensing(builder: flatbuffers.Builder, SENSINGOffset: flatbuffers.Offset): void;
    static addActuation(builder: flatbuffers.Builder, ACTUATIONOffset: flatbuffers.Offset): void;
    static addMakerOrganizationId(builder: flatbuffers.Builder, MAKER_ORGANIZATION_IDOffset: flatbuffers.Offset): void;
    static addPhotos(builder: flatbuffers.Builder, PHOTOSOffset: flatbuffers.Offset): void;
    static createPhotosVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPhotosVector(builder: flatbuffers.Builder, numElems: number): void;
    static addModel3D(builder: flatbuffers.Builder, MODEL_3DOffset: flatbuffers.Offset): void;
    static addRocRefId(builder: flatbuffers.Builder, ROC_REF_IDOffset: flatbuffers.Offset): void;
    static addStructural(builder: flatbuffers.Builder, STRUCTURALOffset: flatbuffers.Offset): void;
    static addRecovery(builder: flatbuffers.Builder, RECOVERYOffset: flatbuffers.Offset): void;
    static addUnitCostUsd(builder: flatbuffers.Builder, UNIT_COST_USD: number): void;
    static addCostYear(builder: flatbuffers.Builder, COST_YEAR: number): void;
    static endSPC(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSPCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSPCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SPCT;
    unpackTo(_o: SPCT): void;
}
export declare class SPCT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    KIND: spcProductKind;
    ROLE: spcProductRole;
    CATEGORY: string | Uint8Array | null;
    MAKER: string | Uint8Array | null;
    MODEL: string | Uint8Array | null;
    VARIANT: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    CONDITIONS: string | Uint8Array | null;
    URL: string | Uint8Array | null;
    RETRIEVED_UTC: string | Uint8Array | null;
    SOURCES: (SPCSourceT)[];
    MASS: SPCMassT | null;
    GEOMETRY: SPCGeometryT | null;
    POWER: SPCPowerT | null;
    INTERFACE: SPCInterfaceT | null;
    THERMAL: SPCThermalT | null;
    RADIO: SPCRadioT | null;
    SOLAR: SPCSolarT | null;
    SENSING: SPCSensingT | null;
    ACTUATION: SPCActuationT | null;
    MAKER_ORGANIZATION_ID: string | Uint8Array | null;
    PHOTOS: (SPCPhotoT)[];
    MODEL_3D: SPCModel3DT | null;
    ROC_REF_ID: string | Uint8Array | null;
    STRUCTURAL: SPCStructuralT | null;
    RECOVERY: SPCRecoveryT | null;
    UNIT_COST_USD: number;
    COST_YEAR: number;
    constructor(ID?: string | Uint8Array | null, KIND?: spcProductKind, ROLE?: spcProductRole, CATEGORY?: string | Uint8Array | null, MAKER?: string | Uint8Array | null, MODEL?: string | Uint8Array | null, VARIANT?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, CONDITIONS?: string | Uint8Array | null, URL?: string | Uint8Array | null, RETRIEVED_UTC?: string | Uint8Array | null, SOURCES?: (SPCSourceT)[], MASS?: SPCMassT | null, GEOMETRY?: SPCGeometryT | null, POWER?: SPCPowerT | null, INTERFACE?: SPCInterfaceT | null, THERMAL?: SPCThermalT | null, RADIO?: SPCRadioT | null, SOLAR?: SPCSolarT | null, SENSING?: SPCSensingT | null, ACTUATION?: SPCActuationT | null, MAKER_ORGANIZATION_ID?: string | Uint8Array | null, PHOTOS?: (SPCPhotoT)[], MODEL_3D?: SPCModel3DT | null, ROC_REF_ID?: string | Uint8Array | null, STRUCTURAL?: SPCStructuralT | null, RECOVERY?: SPCRecoveryT | null, UNIT_COST_USD?: number, COST_YEAR?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPC.d.ts.map