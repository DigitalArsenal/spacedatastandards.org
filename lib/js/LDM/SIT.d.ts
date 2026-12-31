import * as flatbuffers from 'flatbuffers';
import { Geometry, GeometryT } from './Geometry.js';
import { IDM, IDMT } from './IDM.js';
import { OffshoreConstraints, OffshoreConstraintsT } from './OffshoreConstraints.js';
import { PVN, PVNT } from './PVN.js';
import { RFM, RFMT } from './RFM.js';
import { RectennaReceiver, RectennaReceiverT } from './RectennaReceiver.js';
import { SITAssetInventory, SITAssetInventoryT } from './SITAssetInventory.js';
import { SITCitation, SITCitationT } from './SITCitation.js';
import { SITDependencyLink, SITDependencyLinkT } from './SITDependencyLink.js';
import { SITDryDockSpec, SITDryDockSpecT } from './SITDryDockSpec.js';
import { SITLaunchPadSpec, SITLaunchPadSpecT } from './SITLaunchPadSpec.js';
import { SITParty, SITPartyT } from './SITParty.js';
import { SITQuantity, SITQuantityT } from './SITQuantity.js';
import { SITReference, SITReferenceT } from './SITReference.js';
import { SITStatusEvidence, SITStatusEvidenceT } from './SITStatusEvidence.js';
import { SiteMobilityType } from './SiteMobilityType.js';
import { SiteType } from './SiteType.js';
import { siteLifecycleStatus } from './siteLifecycleStatus.js';
/**
 * Site Information Message
 */
export declare class SIT implements flatbuffers.IUnpackableObject<SITT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SIT;
    static getRootAsSIT(bb: flatbuffers.ByteBuffer, obj?: SIT): SIT;
    static getSizePrefixedRootAsSIT(bb: flatbuffers.ByteBuffer, obj?: SIT): SIT;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique identifier for the site, BE_NUMBER
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of the site
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Abbreviation
     */
    ABBREVIATION(): string | null;
    ABBREVIATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Site type as defined in SiteType enum
     */
    SITE_TYPE(): SiteType;
    /**
     * Site type CATCODE
     */
    CATCODE(): string | null;
    CATCODE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Network identifier
     */
    NETWORK(): string | null;
    NETWORK(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Latitude of the site, degrees; planetocentric on CENTER_NAME's reference
     * body when that is not EARTH
     */
    LATITUDE(): number;
    /**
     * Longitude of the site, degrees, east positive
     */
    LONGITUDE(): number;
    /**
     * Altitude of the site above CENTER_NAME's reference surface
     */
    ALTITUDE(): number;
    /**
     * Geometry of the site
     */
    GEOMETRY(obj?: Geometry): Geometry | null;
    /**
     * Center point geometry coordinates
     */
    CENTER_POINT_GEOMETRY(index: number): number | null;
    centerPointGeometryLength(): number;
    centerPointGeometryArray(): Float32Array | null;
    /**
     * Classification marking of the site
     */
    CLASSIFICATION(): string | null;
    CLASSIFICATION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CTR ISO 3166 Numeric code as string
     */
    CTR_ID(): string | null;
    CTR_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Identifier of the user who created the site data
     */
    CREATED_BY(): string | null;
    CREATED_BY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Description of the site
     */
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * URL for the 3D model of the site
     */
    MODEL_URL(): string | null;
    MODEL_URL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Source of the site data
     */
    SOURCE(): string | null;
    SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Indicates if the site is taskable
     */
    TASKABLE(): boolean;
    /**
     * Operational status of the site (e.g., active, inactive, under construction)
     */
    OPERATIONAL_STATUS(): string | null;
    OPERATIONAL_STATUS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Date of establishment
     */
    ESTABLISHMENT_DATE(): string | null;
    ESTABLISHMENT_DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Contact information for the site
     */
    CONTACT_INFO(): string | null;
    CONTACT_INFO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Environmental impact or considerations
     */
    ENVIRONMENTAL_IMPACT(): string | null;
    ENVIRONMENTAL_IMPACT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Accessibility and infrastructure details
     */
    ACCESSIBILITY_INFRA(): string | null;
    ACCESSIBILITY_INFRA(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Vector of Integrated Devices (IDM)
     */
    INTEGRATED_DEVICES(index: number, obj?: IDM): IDM | null;
    integratedDevicesLength(): number;
    /**
     * Where the site stands in its life. OPERATIONAL_STATUS keeps availability
     * words (Online, Offline, Testing); this field is the lifecycle.
     */
    LIFECYCLE_STATUS(): siteLifecycleStatus;
    /**
     * When LIFECYCLE_STATUS took effect, ISO 8601 at the source's precision
     */
    LIFECYCLE_STATUS_DATE(): string | null;
    LIFECYCLE_STATUS_DATE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the status was last checked against its sources, RFC 3339 UTC
     */
    STATUS_VERIFIED_AT(): string | null;
    STATUS_VERIFIED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Each source's assertion behind LIFECYCLE_STATUS, one per source and step
     */
    STATUS_EVIDENCE(index: number, obj?: SITStatusEvidence): SITStatusEvidence | null;
    statusEvidenceLength(): number;
    /**
     * What kind of site this is, as its source names the class ("research
     * reactor", "radioactive waste repository"); SITE_TYPE is the nearest
     * SiteType
     */
    SITE_KIND(): string | null;
    SITE_KIND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Language of DESCRIPTION, BCP 47
     */
    DESCRIPTION_LANGUAGE(): string | null;
    DESCRIPTION_LANGUAGE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Where DESCRIPTION was read; a DESCRIPTION without one is the publisher's own
     */
    DESCRIPTION_CITATION(obj?: SITCitation): SITCitation | null;
    /**
     * Where LATITUDE, LONGITUDE (and ALTITUDE) were read
     */
    POSITION_CITATION(obj?: SITCitation): SITCitation | null;
    /**
     * Records about the site in other registers; the RECORD role names the
     * site's own record
     */
    EXTERNAL_REFERENCES(index: number, obj?: SITReference): SITReference | null;
    externalReferencesLength(): number;
    /**
     * Operators, owners and regulators
     */
    PARTIES(index: number, obj?: SITParty): SITParty | null;
    partiesLength(): number;
    /**
     * Stated quantities (capacity, power, units, elevation, rain climate)
     */
    QUANTITIES(index: number, obj?: SITQuantity): SITQuantity | null;
    quantitiesLength(): number;
    /**
     * The record's provider and producer, and the terms of the content the
     * record reproduces (each citation carries its own source's terms)
     */
    PROVENANCE(obj?: PVN): PVN | null;
    /**
     * The body the site stands on, spelled as the CCSDS ODM/OMM CENTER_NAME
     * keyword (SANA celestial body registry: EARTH, MOON, MARS). Absent means
     * EARTH, so every site published before 1.2.0 reads unchanged.
     */
    CENTER_NAME(): string | null;
    CENTER_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The body-fixed frame LATITUDE and LONGITUDE are expressed in, as an
     * RFMCoordinateSystem of AXIS_TYPE EPHEMERIS_KERNEL_DEFINED whose
     * KERNEL_FRAME_NAME names the kernel frame (IAU_MOON, MOON_ME). Absent
     * means the Earth-fixed frame of EARTH, or the body's IAU body-fixed frame.
     */
    REFERENCE_FRAME(obj?: RFM): RFM | null;
    /**
     * The mission the site belongs to (Apollo 11, Chandrayaan-3), as its
     * source names it. Empty for a site of no mission.
     */
    MISSION(): string | null;
    MISSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * When the landing or impact took place, RFC 3339 UTC; for a
     * LANDING_SITE or IMPACT_SITE only. Empty when the source states none.
     */
    EVENT_EPOCH(): string | null;
    EVENT_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Size of the dock, for a DRY_DOCK. A yard with several docks has one $SIT
     * for each. Absent when not stated.
     */
    DRY_DOCK_SPEC(obj?: SITDryDockSpec): SITDryDockSpec | null;
    /**
     * Number of bays in which vehicles or spacecraft are stacked, for an
     * INTEGRATION_FACILITY. -1 means not stated. $LDM says which launch holds a
     * bay and when.
     */
    INTEGRATION_BAY_COUNT(): number;
    /**
     * The receiver of a microwave power beam at the site. Absent when it has none, or
     * not stated.
     */
    RECTENNA_RECEIVER(obj?: RectennaReceiver): RectennaReceiver | null;
    /**
     * Whether the site stays where it is.
     */
    MOBILITY_TYPE(): SiteMobilityType;
    /**
     * Vessel and launch weather limits of an OFFSHORE_PLATFORM. $LDM says where it
     * stood for one launch.
     */
    OFFSHORE_CONSTRAINTS(obj?: OffshoreConstraints): OffshoreConstraints | null;
    /**
     * Number of antennas of an array at the site. 0 means none, or not stated. $SEN
     * describes each.
     */
    ARRAY_ELEMENT_COUNT(): number;
    /**
     * Highest number of independent subarrays the antennas can be split into. 0 means
     * not stated.
     */
    MAX_SUBARRAY_COUNT(): number;
    /**
     * Hosted armaments, launch vehicles, aircraft, or materiel inventory slots at this site.
     */
    ASSET_INVENTORY(index: number, obj?: SITAssetInventory): SITAssetInventory | null;
    assetInventoryLength(): number;
    /**
     * Orbital launch pad geometry, clamp, tower, deluge, and corridor parameters.
     */
    LAUNCH_PAD_SPEC(obj?: SITLaunchPadSpec): SITLaunchPadSpec | null;
    /**
     * Rated electrical power generation capacity in kW (NaN when not a power source or not stated).
     */
    POWER_OUTPUT_KW(): number;
    /**
     * Nominal electrical power demand required for full operation in kW (NaN when not stated).
     */
    POWER_DEMAND_KW(): number;
    /**
     * Functional infrastructure dependencies linking this facility to upstream power, comms, propellant, or radar providers.
     */
    DEPENDENCY_LINKS(index: number, obj?: SITDependencyLink): SITDependencyLink | null;
    dependencyLinksLength(): number;
    /**
     * Live depot servicing/repair rate multiplier scaled by power and bay/airlock integrity (NaN when not a service depot).
     */
    REPAIR_RATE_MULTIPLIER(): number;
    static startSIT(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addAbbreviation(builder: flatbuffers.Builder, ABBREVIATIONOffset: flatbuffers.Offset): void;
    static addSiteType(builder: flatbuffers.Builder, SITE_TYPE: SiteType): void;
    static addCatcode(builder: flatbuffers.Builder, CATCODEOffset: flatbuffers.Offset): void;
    static addNetwork(builder: flatbuffers.Builder, NETWORKOffset: flatbuffers.Offset): void;
    static addLatitude(builder: flatbuffers.Builder, LATITUDE: number): void;
    static addLongitude(builder: flatbuffers.Builder, LONGITUDE: number): void;
    static addAltitude(builder: flatbuffers.Builder, ALTITUDE: number): void;
    static addGeometry(builder: flatbuffers.Builder, GEOMETRYOffset: flatbuffers.Offset): void;
    static addCenterPointGeometry(builder: flatbuffers.Builder, CENTER_POINT_GEOMETRYOffset: flatbuffers.Offset): void;
    static createCenterPointGeometryVector(builder: flatbuffers.Builder, data: number[] | Float32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createCenterPointGeometryVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startCenterPointGeometryVector(builder: flatbuffers.Builder, numElems: number): void;
    static addClassification(builder: flatbuffers.Builder, CLASSIFICATIONOffset: flatbuffers.Offset): void;
    static addCtrId(builder: flatbuffers.Builder, CTR_IDOffset: flatbuffers.Offset): void;
    static addCreatedBy(builder: flatbuffers.Builder, CREATED_BYOffset: flatbuffers.Offset): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addModelUrl(builder: flatbuffers.Builder, MODEL_URLOffset: flatbuffers.Offset): void;
    static addSource(builder: flatbuffers.Builder, SOURCEOffset: flatbuffers.Offset): void;
    static addTaskable(builder: flatbuffers.Builder, TASKABLE: boolean): void;
    static addOperationalStatus(builder: flatbuffers.Builder, OPERATIONAL_STATUSOffset: flatbuffers.Offset): void;
    static addEstablishmentDate(builder: flatbuffers.Builder, ESTABLISHMENT_DATEOffset: flatbuffers.Offset): void;
    static addContactInfo(builder: flatbuffers.Builder, CONTACT_INFOOffset: flatbuffers.Offset): void;
    static addEnvironmentalImpact(builder: flatbuffers.Builder, ENVIRONMENTAL_IMPACTOffset: flatbuffers.Offset): void;
    static addAccessibilityInfra(builder: flatbuffers.Builder, ACCESSIBILITY_INFRAOffset: flatbuffers.Offset): void;
    static addIntegratedDevices(builder: flatbuffers.Builder, INTEGRATED_DEVICESOffset: flatbuffers.Offset): void;
    static createIntegratedDevicesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startIntegratedDevicesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLifecycleStatus(builder: flatbuffers.Builder, LIFECYCLE_STATUS: siteLifecycleStatus): void;
    static addLifecycleStatusDate(builder: flatbuffers.Builder, LIFECYCLE_STATUS_DATEOffset: flatbuffers.Offset): void;
    static addStatusVerifiedAt(builder: flatbuffers.Builder, STATUS_VERIFIED_ATOffset: flatbuffers.Offset): void;
    static addStatusEvidence(builder: flatbuffers.Builder, STATUS_EVIDENCEOffset: flatbuffers.Offset): void;
    static createStatusEvidenceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStatusEvidenceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSiteKind(builder: flatbuffers.Builder, SITE_KINDOffset: flatbuffers.Offset): void;
    static addDescriptionLanguage(builder: flatbuffers.Builder, DESCRIPTION_LANGUAGEOffset: flatbuffers.Offset): void;
    static addDescriptionCitation(builder: flatbuffers.Builder, DESCRIPTION_CITATIONOffset: flatbuffers.Offset): void;
    static addPositionCitation(builder: flatbuffers.Builder, POSITION_CITATIONOffset: flatbuffers.Offset): void;
    static addExternalReferences(builder: flatbuffers.Builder, EXTERNAL_REFERENCESOffset: flatbuffers.Offset): void;
    static createExternalReferencesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startExternalReferencesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addParties(builder: flatbuffers.Builder, PARTIESOffset: flatbuffers.Offset): void;
    static createPartiesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPartiesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addQuantities(builder: flatbuffers.Builder, QUANTITIESOffset: flatbuffers.Offset): void;
    static createQuantitiesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startQuantitiesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static addCenterName(builder: flatbuffers.Builder, CENTER_NAMEOffset: flatbuffers.Offset): void;
    static addReferenceFrame(builder: flatbuffers.Builder, REFERENCE_FRAMEOffset: flatbuffers.Offset): void;
    static addMission(builder: flatbuffers.Builder, MISSIONOffset: flatbuffers.Offset): void;
    static addEventEpoch(builder: flatbuffers.Builder, EVENT_EPOCHOffset: flatbuffers.Offset): void;
    static addDryDockSpec(builder: flatbuffers.Builder, DRY_DOCK_SPECOffset: flatbuffers.Offset): void;
    static addIntegrationBayCount(builder: flatbuffers.Builder, INTEGRATION_BAY_COUNT: number): void;
    static addRectennaReceiver(builder: flatbuffers.Builder, RECTENNA_RECEIVEROffset: flatbuffers.Offset): void;
    static addMobilityType(builder: flatbuffers.Builder, MOBILITY_TYPE: SiteMobilityType): void;
    static addOffshoreConstraints(builder: flatbuffers.Builder, OFFSHORE_CONSTRAINTSOffset: flatbuffers.Offset): void;
    static addArrayElementCount(builder: flatbuffers.Builder, ARRAY_ELEMENT_COUNT: number): void;
    static addMaxSubarrayCount(builder: flatbuffers.Builder, MAX_SUBARRAY_COUNT: number): void;
    static addAssetInventory(builder: flatbuffers.Builder, ASSET_INVENTORYOffset: flatbuffers.Offset): void;
    static createAssetInventoryVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAssetInventoryVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLaunchPadSpec(builder: flatbuffers.Builder, LAUNCH_PAD_SPECOffset: flatbuffers.Offset): void;
    static addPowerOutputKw(builder: flatbuffers.Builder, POWER_OUTPUT_KW: number): void;
    static addPowerDemandKw(builder: flatbuffers.Builder, POWER_DEMAND_KW: number): void;
    static addDependencyLinks(builder: flatbuffers.Builder, DEPENDENCY_LINKSOffset: flatbuffers.Offset): void;
    static createDependencyLinksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDependencyLinksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addRepairRateMultiplier(builder: flatbuffers.Builder, REPAIR_RATE_MULTIPLIER: number): void;
    static endSIT(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSITBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSITBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SITT;
    unpackTo(_o: SITT): void;
}
export declare class SITT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    ABBREVIATION: string | Uint8Array | null;
    SITE_TYPE: SiteType;
    CATCODE: string | Uint8Array | null;
    NETWORK: string | Uint8Array | null;
    LATITUDE: number;
    LONGITUDE: number;
    ALTITUDE: number;
    GEOMETRY: GeometryT | null;
    CENTER_POINT_GEOMETRY: (number)[];
    CLASSIFICATION: string | Uint8Array | null;
    CTR_ID: string | Uint8Array | null;
    CREATED_BY: string | Uint8Array | null;
    DESCRIPTION: string | Uint8Array | null;
    MODEL_URL: string | Uint8Array | null;
    SOURCE: string | Uint8Array | null;
    TASKABLE: boolean;
    OPERATIONAL_STATUS: string | Uint8Array | null;
    ESTABLISHMENT_DATE: string | Uint8Array | null;
    CONTACT_INFO: string | Uint8Array | null;
    ENVIRONMENTAL_IMPACT: string | Uint8Array | null;
    ACCESSIBILITY_INFRA: string | Uint8Array | null;
    INTEGRATED_DEVICES: (IDMT)[];
    LIFECYCLE_STATUS: siteLifecycleStatus;
    LIFECYCLE_STATUS_DATE: string | Uint8Array | null;
    STATUS_VERIFIED_AT: string | Uint8Array | null;
    STATUS_EVIDENCE: (SITStatusEvidenceT)[];
    SITE_KIND: string | Uint8Array | null;
    DESCRIPTION_LANGUAGE: string | Uint8Array | null;
    DESCRIPTION_CITATION: SITCitationT | null;
    POSITION_CITATION: SITCitationT | null;
    EXTERNAL_REFERENCES: (SITReferenceT)[];
    PARTIES: (SITPartyT)[];
    QUANTITIES: (SITQuantityT)[];
    PROVENANCE: PVNT | null;
    CENTER_NAME: string | Uint8Array | null;
    REFERENCE_FRAME: RFMT | null;
    MISSION: string | Uint8Array | null;
    EVENT_EPOCH: string | Uint8Array | null;
    DRY_DOCK_SPEC: SITDryDockSpecT | null;
    INTEGRATION_BAY_COUNT: number;
    RECTENNA_RECEIVER: RectennaReceiverT | null;
    MOBILITY_TYPE: SiteMobilityType;
    OFFSHORE_CONSTRAINTS: OffshoreConstraintsT | null;
    ARRAY_ELEMENT_COUNT: number;
    MAX_SUBARRAY_COUNT: number;
    ASSET_INVENTORY: (SITAssetInventoryT)[];
    LAUNCH_PAD_SPEC: SITLaunchPadSpecT | null;
    POWER_OUTPUT_KW: number;
    POWER_DEMAND_KW: number;
    DEPENDENCY_LINKS: (SITDependencyLinkT)[];
    REPAIR_RATE_MULTIPLIER: number;
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, ABBREVIATION?: string | Uint8Array | null, SITE_TYPE?: SiteType, CATCODE?: string | Uint8Array | null, NETWORK?: string | Uint8Array | null, LATITUDE?: number, LONGITUDE?: number, ALTITUDE?: number, GEOMETRY?: GeometryT | null, CENTER_POINT_GEOMETRY?: (number)[], CLASSIFICATION?: string | Uint8Array | null, CTR_ID?: string | Uint8Array | null, CREATED_BY?: string | Uint8Array | null, DESCRIPTION?: string | Uint8Array | null, MODEL_URL?: string | Uint8Array | null, SOURCE?: string | Uint8Array | null, TASKABLE?: boolean, OPERATIONAL_STATUS?: string | Uint8Array | null, ESTABLISHMENT_DATE?: string | Uint8Array | null, CONTACT_INFO?: string | Uint8Array | null, ENVIRONMENTAL_IMPACT?: string | Uint8Array | null, ACCESSIBILITY_INFRA?: string | Uint8Array | null, INTEGRATED_DEVICES?: (IDMT)[], LIFECYCLE_STATUS?: siteLifecycleStatus, LIFECYCLE_STATUS_DATE?: string | Uint8Array | null, STATUS_VERIFIED_AT?: string | Uint8Array | null, STATUS_EVIDENCE?: (SITStatusEvidenceT)[], SITE_KIND?: string | Uint8Array | null, DESCRIPTION_LANGUAGE?: string | Uint8Array | null, DESCRIPTION_CITATION?: SITCitationT | null, POSITION_CITATION?: SITCitationT | null, EXTERNAL_REFERENCES?: (SITReferenceT)[], PARTIES?: (SITPartyT)[], QUANTITIES?: (SITQuantityT)[], PROVENANCE?: PVNT | null, CENTER_NAME?: string | Uint8Array | null, REFERENCE_FRAME?: RFMT | null, MISSION?: string | Uint8Array | null, EVENT_EPOCH?: string | Uint8Array | null, DRY_DOCK_SPEC?: SITDryDockSpecT | null, INTEGRATION_BAY_COUNT?: number, RECTENNA_RECEIVER?: RectennaReceiverT | null, MOBILITY_TYPE?: SiteMobilityType, OFFSHORE_CONSTRAINTS?: OffshoreConstraintsT | null, ARRAY_ELEMENT_COUNT?: number, MAX_SUBARRAY_COUNT?: number, ASSET_INVENTORY?: (SITAssetInventoryT)[], LAUNCH_PAD_SPEC?: SITLaunchPadSpecT | null, POWER_OUTPUT_KW?: number, POWER_DEMAND_KW?: number, DEPENDENCY_LINKS?: (SITDependencyLinkT)[], REPAIR_RATE_MULTIPLIER?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SIT.d.ts.map