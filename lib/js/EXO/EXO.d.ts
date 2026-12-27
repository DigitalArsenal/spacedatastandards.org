import * as flatbuffers from 'flatbuffers';
import { EXOParameter, EXOParameterT } from './EXOParameter.js';
import { exoDisposition } from './exoDisposition.js';
export declare class EXO implements flatbuffers.IUnpackableObject<EXOT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): EXO;
    static getRootAsEXO(bb: flatbuffers.ByteBuffer, obj?: EXO): EXO;
    static getSizePrefixedRootAsEXO(bb: flatbuffers.ByteBuffer, obj?: EXO): EXO;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    PL_NAME(): string;
    PL_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    HOSTNAME(): string | null;
    HOSTNAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Archive identifier string, e.g. Gaia DR3 <source_id>. Never a JS number.
     */
    GAIA_DR3_ID(): string | null;
    GAIA_DR3_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SIMBAD_ID(): string | null;
    SIMBAD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Period in days; semimajor axis in AU; eccentricity dimensionless.
     */
    PL_ORBPER(obj?: EXOParameter): EXOParameter | null;
    PL_ORBSMAX(obj?: EXOParameter): EXOParameter | null;
    PL_ORBECCEN(obj?: EXOParameter): EXOParameter | null;
    /**
     * Argument of periastron and orbital inclination in degrees. The archive
     * preserves each publication's convention (planet/star omega may differ).
     */
    PL_ORBLPER(obj?: EXOParameter): EXOParameter | null;
    PL_ORBINCL(obj?: EXOParameter): EXOParameter | null;
    /**
     * Transit midpoint T0 and periastron epoch Tp, JD in their named systems.
     */
    PL_TRANMID(obj?: EXOParameter): EXOParameter | null;
    PL_TRANMID_SYSTEMREF(): string | null;
    PL_TRANMID_SYSTEMREF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    PL_ORBTPER(obj?: EXOParameter): EXOParameter | null;
    PL_ORBTPER_SYSTEMREF(): string | null;
    PL_ORBTPER_SYSTEMREF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Longitude of ascending node Omega, degrees in the stated reference frame.
     * Not a PSCompPars column; absence must never become an assumed zero.
     */
    LONG_ASC_NODE(obj?: EXOParameter): EXOParameter | null;
    LONG_ASC_NODE_UNKNOWN(): boolean;
    LONG_ASC_NODE_FRAME(): string | null;
    LONG_ASC_NODE_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sky-projected spin-orbit obliquity lambda, degrees (not true 3D obliquity).
     */
    PL_PROJOBLIQ(obj?: EXOParameter): EXOParameter | null;
    /**
     * Planet radius in Earth radii; best mass in Earth masses with its basis.
     */
    PL_RADE(obj?: EXOParameter): EXOParameter | null;
    PL_BMASSE(obj?: EXOParameter): EXOParameter | null;
    /**
     * Archive provenance token, e.g. Mass, Msini, M-R relationship. A measured
     * m*sin(i) is not silently promoted to mass; an estimate remains labeled.
     */
    PL_BMASSPROV(): string | null;
    PL_BMASSPROV(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Equilibrium temperature in kelvin, with the source's model assumptions.
     */
    PL_EQT(obj?: EXOParameter): EXOParameter | null;
    /**
     * Dimensionless geometric albedo, distinct from Bond albedo. Not currently
     * in PSCompPars; source/band are explicit when a publisher supplies it.
     */
    GEOMETRIC_ALBEDO(obj?: EXOParameter): EXOParameter | null;
    GEOMETRIC_ALBEDO_BAND(): string | null;
    GEOMETRIC_ALBEDO_BAND(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Archive discovery-method token, preserved verbatim for new techniques.
     */
    DISCOVERYMETHOD(): string | null;
    DISCOVERYMETHOD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Calendar year; -1 means absent.
     */
    DISC_YEAR(): number;
    DISC_REFNAME(): string | null;
    DISC_REFNAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ARCHIVE_STATUS(): exoDisposition;
    /**
     * Original archive flag: 0 not controversial, 1 controversial, -1 absent.
     */
    PL_CONTROV_FLAG(): number;
    /**
     * Reference explaining status, especially disputes or retractions.
     */
    STATUS_REFERENCE(): string | null;
    STATUS_REFERENCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ISO 8601 UTC retrieval time, and replayable source table/query URL.
     */
    RETRIEVED_AT(): string;
    RETRIEVED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    SOURCE_CATALOG(): string | null;
    SOURCE_CATALOG(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    SOURCE_QUERY(): string | null;
    SOURCE_QUERY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Share of the starlight blocked at mid-transit, parts per million.
     */
    TRANSIT_DEPTH_PPM(): number;
    /**
     * First to fourth contact, hours.
     */
    TRANSIT_DURATION_HR(): number;
    /**
     * First to second contact, hours.
     */
    INGRESS_DURATION_HR(): number;
    /**
     * Distance of the planet from the star's center at mid-transit, seen on the sky,
     * stellar radii.
     */
    IMPACT_PARAMETER(): number;
    /**
     * Signal-to-noise ratio of all transits together.
     */
    TRANSIT_SNR(): number;
    /**
     * Middle of one transit, full Barycentric Julian Date in TDB (days), no offset removed.
     */
    EPOCH_BJD_TDB(): number;
    /**
     * The host star as the fit took it: radius and mass in solar units, effective
     * temperature in kelvin, mean density in kg/m^3.
     */
    STELLAR_RADIUS_RSUN(): number;
    STELLAR_MASS_MSUN(): number;
    STELLAR_TEFF_K(): number;
    STELLAR_DENSITY_KG_M3(): number;
    /**
     * Flux of neighboring stars in the aperture divided by the host's, as $STR.CONTAMINATION_RATIO.
     */
    CONTAMINATION_RATIO(): number;
    /**
     * Score of the publisher's vetting, from 0 (planet-like) to 1 (false positive).
     */
    FALSE_POSITIVE_SCORE(): number;
    /**
     * Difference of the depths of odd and even transits, in standard deviations. A large
     * one points to an eclipsing binary of twice the period.
     */
    ODD_EVEN_SIGMA(): number;
    /**
     * Signal-to-noise ratio of an eclipse half an orbit from the transit, or wherever the
     * fit found the strongest one.
     */
    SECONDARY_ECLIPSE_SNR(): number;
    /**
     * Direct-imaging planet-to-star contrast limit (flux ratio or delta-mag per UNIT),
     * with provenance. Absent when no direct-imaging contrast curve was supplied.
     */
    DIRECT_IMAGING_CONTRAST_LIMIT(obj?: EXOParameter): EXOParameter | null;
    /**
     * Central wavelength of the direct-imaging filter, micrometres.
     */
    DIRECT_IMAGING_WAVELENGTH_UM(): number;
    /**
     * Angular separation from the host star at which DIRECT_IMAGING_CONTRAST_LIMIT applies, arcseconds.
     */
    DIRECT_IMAGING_SEPARATION_ARCSEC(): number;
    /**
     * Instrument and filter designation (e.g. "JWST/NIRCam-F444W").
     */
    DIRECT_IMAGING_INSTRUMENT(): string | null;
    DIRECT_IMAGING_INSTRUMENT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startEXO(builder: flatbuffers.Builder): void;
    static addPlName(builder: flatbuffers.Builder, PL_NAMEOffset: flatbuffers.Offset): void;
    static addHostname(builder: flatbuffers.Builder, HOSTNAMEOffset: flatbuffers.Offset): void;
    static addGaiaDr3Id(builder: flatbuffers.Builder, GAIA_DR3_IDOffset: flatbuffers.Offset): void;
    static addSimbadId(builder: flatbuffers.Builder, SIMBAD_IDOffset: flatbuffers.Offset): void;
    static addPlOrbper(builder: flatbuffers.Builder, PL_ORBPEROffset: flatbuffers.Offset): void;
    static addPlOrbsmax(builder: flatbuffers.Builder, PL_ORBSMAXOffset: flatbuffers.Offset): void;
    static addPlOrbeccen(builder: flatbuffers.Builder, PL_ORBECCENOffset: flatbuffers.Offset): void;
    static addPlOrblper(builder: flatbuffers.Builder, PL_ORBLPEROffset: flatbuffers.Offset): void;
    static addPlOrbincl(builder: flatbuffers.Builder, PL_ORBINCLOffset: flatbuffers.Offset): void;
    static addPlTranmid(builder: flatbuffers.Builder, PL_TRANMIDOffset: flatbuffers.Offset): void;
    static addPlTranmidSystemref(builder: flatbuffers.Builder, PL_TRANMID_SYSTEMREFOffset: flatbuffers.Offset): void;
    static addPlOrbtper(builder: flatbuffers.Builder, PL_ORBTPEROffset: flatbuffers.Offset): void;
    static addPlOrbtperSystemref(builder: flatbuffers.Builder, PL_ORBTPER_SYSTEMREFOffset: flatbuffers.Offset): void;
    static addLongAscNode(builder: flatbuffers.Builder, LONG_ASC_NODEOffset: flatbuffers.Offset): void;
    static addLongAscNodeUnknown(builder: flatbuffers.Builder, LONG_ASC_NODE_UNKNOWN: boolean): void;
    static addLongAscNodeFrame(builder: flatbuffers.Builder, LONG_ASC_NODE_FRAMEOffset: flatbuffers.Offset): void;
    static addPlProjobliq(builder: flatbuffers.Builder, PL_PROJOBLIQOffset: flatbuffers.Offset): void;
    static addPlRade(builder: flatbuffers.Builder, PL_RADEOffset: flatbuffers.Offset): void;
    static addPlBmasse(builder: flatbuffers.Builder, PL_BMASSEOffset: flatbuffers.Offset): void;
    static addPlBmassprov(builder: flatbuffers.Builder, PL_BMASSPROVOffset: flatbuffers.Offset): void;
    static addPlEqt(builder: flatbuffers.Builder, PL_EQTOffset: flatbuffers.Offset): void;
    static addGeometricAlbedo(builder: flatbuffers.Builder, GEOMETRIC_ALBEDOOffset: flatbuffers.Offset): void;
    static addGeometricAlbedoBand(builder: flatbuffers.Builder, GEOMETRIC_ALBEDO_BANDOffset: flatbuffers.Offset): void;
    static addDiscoverymethod(builder: flatbuffers.Builder, DISCOVERYMETHODOffset: flatbuffers.Offset): void;
    static addDiscYear(builder: flatbuffers.Builder, DISC_YEAR: number): void;
    static addDiscRefname(builder: flatbuffers.Builder, DISC_REFNAMEOffset: flatbuffers.Offset): void;
    static addArchiveStatus(builder: flatbuffers.Builder, ARCHIVE_STATUS: exoDisposition): void;
    static addPlControvFlag(builder: flatbuffers.Builder, PL_CONTROV_FLAG: number): void;
    static addStatusReference(builder: flatbuffers.Builder, STATUS_REFERENCEOffset: flatbuffers.Offset): void;
    static addRetrievedAt(builder: flatbuffers.Builder, RETRIEVED_ATOffset: flatbuffers.Offset): void;
    static addSourceCatalog(builder: flatbuffers.Builder, SOURCE_CATALOGOffset: flatbuffers.Offset): void;
    static addSourceQuery(builder: flatbuffers.Builder, SOURCE_QUERYOffset: flatbuffers.Offset): void;
    static addTransitDepthPpm(builder: flatbuffers.Builder, TRANSIT_DEPTH_PPM: number): void;
    static addTransitDurationHr(builder: flatbuffers.Builder, TRANSIT_DURATION_HR: number): void;
    static addIngressDurationHr(builder: flatbuffers.Builder, INGRESS_DURATION_HR: number): void;
    static addImpactParameter(builder: flatbuffers.Builder, IMPACT_PARAMETER: number): void;
    static addTransitSnr(builder: flatbuffers.Builder, TRANSIT_SNR: number): void;
    static addEpochBjdTdb(builder: flatbuffers.Builder, EPOCH_BJD_TDB: number): void;
    static addStellarRadiusRsun(builder: flatbuffers.Builder, STELLAR_RADIUS_RSUN: number): void;
    static addStellarMassMsun(builder: flatbuffers.Builder, STELLAR_MASS_MSUN: number): void;
    static addStellarTeffK(builder: flatbuffers.Builder, STELLAR_TEFF_K: number): void;
    static addStellarDensityKgM3(builder: flatbuffers.Builder, STELLAR_DENSITY_KG_M3: number): void;
    static addContaminationRatio(builder: flatbuffers.Builder, CONTAMINATION_RATIO: number): void;
    static addFalsePositiveScore(builder: flatbuffers.Builder, FALSE_POSITIVE_SCORE: number): void;
    static addOddEvenSigma(builder: flatbuffers.Builder, ODD_EVEN_SIGMA: number): void;
    static addSecondaryEclipseSnr(builder: flatbuffers.Builder, SECONDARY_ECLIPSE_SNR: number): void;
    static addDirectImagingContrastLimit(builder: flatbuffers.Builder, DIRECT_IMAGING_CONTRAST_LIMITOffset: flatbuffers.Offset): void;
    static addDirectImagingWavelengthUm(builder: flatbuffers.Builder, DIRECT_IMAGING_WAVELENGTH_UM: number): void;
    static addDirectImagingSeparationArcsec(builder: flatbuffers.Builder, DIRECT_IMAGING_SEPARATION_ARCSEC: number): void;
    static addDirectImagingInstrument(builder: flatbuffers.Builder, DIRECT_IMAGING_INSTRUMENTOffset: flatbuffers.Offset): void;
    static endEXO(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishEXOBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedEXOBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): EXOT;
    unpackTo(_o: EXOT): void;
}
export declare class EXOT implements flatbuffers.IGeneratedObject {
    PL_NAME: string | Uint8Array | null;
    HOSTNAME: string | Uint8Array | null;
    GAIA_DR3_ID: string | Uint8Array | null;
    SIMBAD_ID: string | Uint8Array | null;
    PL_ORBPER: EXOParameterT | null;
    PL_ORBSMAX: EXOParameterT | null;
    PL_ORBECCEN: EXOParameterT | null;
    PL_ORBLPER: EXOParameterT | null;
    PL_ORBINCL: EXOParameterT | null;
    PL_TRANMID: EXOParameterT | null;
    PL_TRANMID_SYSTEMREF: string | Uint8Array | null;
    PL_ORBTPER: EXOParameterT | null;
    PL_ORBTPER_SYSTEMREF: string | Uint8Array | null;
    LONG_ASC_NODE: EXOParameterT | null;
    LONG_ASC_NODE_UNKNOWN: boolean;
    LONG_ASC_NODE_FRAME: string | Uint8Array | null;
    PL_PROJOBLIQ: EXOParameterT | null;
    PL_RADE: EXOParameterT | null;
    PL_BMASSE: EXOParameterT | null;
    PL_BMASSPROV: string | Uint8Array | null;
    PL_EQT: EXOParameterT | null;
    GEOMETRIC_ALBEDO: EXOParameterT | null;
    GEOMETRIC_ALBEDO_BAND: string | Uint8Array | null;
    DISCOVERYMETHOD: string | Uint8Array | null;
    DISC_YEAR: number;
    DISC_REFNAME: string | Uint8Array | null;
    ARCHIVE_STATUS: exoDisposition;
    PL_CONTROV_FLAG: number;
    STATUS_REFERENCE: string | Uint8Array | null;
    RETRIEVED_AT: string | Uint8Array | null;
    SOURCE_CATALOG: string | Uint8Array | null;
    SOURCE_QUERY: string | Uint8Array | null;
    TRANSIT_DEPTH_PPM: number;
    TRANSIT_DURATION_HR: number;
    INGRESS_DURATION_HR: number;
    IMPACT_PARAMETER: number;
    TRANSIT_SNR: number;
    EPOCH_BJD_TDB: number;
    STELLAR_RADIUS_RSUN: number;
    STELLAR_MASS_MSUN: number;
    STELLAR_TEFF_K: number;
    STELLAR_DENSITY_KG_M3: number;
    CONTAMINATION_RATIO: number;
    FALSE_POSITIVE_SCORE: number;
    ODD_EVEN_SIGMA: number;
    SECONDARY_ECLIPSE_SNR: number;
    DIRECT_IMAGING_CONTRAST_LIMIT: EXOParameterT | null;
    DIRECT_IMAGING_WAVELENGTH_UM: number;
    DIRECT_IMAGING_SEPARATION_ARCSEC: number;
    DIRECT_IMAGING_INSTRUMENT: string | Uint8Array | null;
    constructor(PL_NAME?: string | Uint8Array | null, HOSTNAME?: string | Uint8Array | null, GAIA_DR3_ID?: string | Uint8Array | null, SIMBAD_ID?: string | Uint8Array | null, PL_ORBPER?: EXOParameterT | null, PL_ORBSMAX?: EXOParameterT | null, PL_ORBECCEN?: EXOParameterT | null, PL_ORBLPER?: EXOParameterT | null, PL_ORBINCL?: EXOParameterT | null, PL_TRANMID?: EXOParameterT | null, PL_TRANMID_SYSTEMREF?: string | Uint8Array | null, PL_ORBTPER?: EXOParameterT | null, PL_ORBTPER_SYSTEMREF?: string | Uint8Array | null, LONG_ASC_NODE?: EXOParameterT | null, LONG_ASC_NODE_UNKNOWN?: boolean, LONG_ASC_NODE_FRAME?: string | Uint8Array | null, PL_PROJOBLIQ?: EXOParameterT | null, PL_RADE?: EXOParameterT | null, PL_BMASSE?: EXOParameterT | null, PL_BMASSPROV?: string | Uint8Array | null, PL_EQT?: EXOParameterT | null, GEOMETRIC_ALBEDO?: EXOParameterT | null, GEOMETRIC_ALBEDO_BAND?: string | Uint8Array | null, DISCOVERYMETHOD?: string | Uint8Array | null, DISC_YEAR?: number, DISC_REFNAME?: string | Uint8Array | null, ARCHIVE_STATUS?: exoDisposition, PL_CONTROV_FLAG?: number, STATUS_REFERENCE?: string | Uint8Array | null, RETRIEVED_AT?: string | Uint8Array | null, SOURCE_CATALOG?: string | Uint8Array | null, SOURCE_QUERY?: string | Uint8Array | null, TRANSIT_DEPTH_PPM?: number, TRANSIT_DURATION_HR?: number, INGRESS_DURATION_HR?: number, IMPACT_PARAMETER?: number, TRANSIT_SNR?: number, EPOCH_BJD_TDB?: number, STELLAR_RADIUS_RSUN?: number, STELLAR_MASS_MSUN?: number, STELLAR_TEFF_K?: number, STELLAR_DENSITY_KG_M3?: number, CONTAMINATION_RATIO?: number, FALSE_POSITIVE_SCORE?: number, ODD_EVEN_SIGMA?: number, SECONDARY_ECLIPSE_SNR?: number, DIRECT_IMAGING_CONTRAST_LIMIT?: EXOParameterT | null, DIRECT_IMAGING_WAVELENGTH_UM?: number, DIRECT_IMAGING_SEPARATION_ARCSEC?: number, DIRECT_IMAGING_INSTRUMENT?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=EXO.d.ts.map