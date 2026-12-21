import * as flatbuffers from 'flatbuffers';
import { ACIT } from './ACI.js';
import { ACLT } from './ACL.js';
import { ACMT } from './ACM.js';
import { ACRT } from './ACR.js';
import { ACTT } from './ACT.js';
import { ACWT } from './ACW.js';
import { AEMT } from './AEM.js';
import { AGRT } from './AGR.js';
import { ANIT } from './ANI.js';
import { AOFT } from './AOF.js';
import { APLT } from './APL.js';
import { APMT } from './APM.js';
import { APPT } from './APP.js';
import { ARMT } from './ARM.js';
import { ASTT } from './AST.js';
import { ATDT } from './ATD.js';
import { ATMT } from './ATM.js';
import { AVLT } from './AVL.js';
import { BALT } from './BAL.js';
import { BEMT } from './BEM.js';
import { BMCT } from './BMC.js';
import { BOVT } from './BOV.js';
import { BPFT } from './BPF.js';
import { BSPT } from './BSP.js';
import { BUST } from './BUS.js';
import { CAQT } from './CAQ.js';
import { CATT } from './CAT.js';
import { CCTT } from './CCT.js';
import { CDMT } from './CDM.js';
import { CEST } from './CES.js';
import { CFPT } from './CFP.js';
import { CHNT } from './CHN.js';
import { CLMT } from './CLM.js';
import { CLTT } from './CLT.js';
import { CMRT } from './CMR.js';
import { CMST } from './CMS.js';
import { CMTT } from './CMT.js';
import { CNPT } from './CNP.js';
import { COMT } from './COM.js';
import { COTT } from './COT.js';
import { CPST } from './CPS.js';
import { CQRT } from './CQR.js';
import { CRDT } from './CRD.js';
import { CRMT } from './CRM.js';
import { CSMT } from './CSM.js';
import { CSOT } from './CSO.js';
import { CTRT } from './CTR.js';
import { CVGT } from './CVG.js';
import { CVPT } from './CVP.js';
import { CZMT } from './CZM.js';
import { DFHT } from './DFH.js';
import { DMGT } from './DMG.js';
import { DOAT } from './DOA.js';
import { DPMT } from './DPM.js';
import { DSST } from './DSS.js';
import { DTTT } from './DTT.js';
import { EGPT } from './EGP.js';
import { EMCT } from './EMC.js';
import { EMET } from './EME.js';
import { ENCT } from './ENC.js';
import { ENTT } from './ENT.js';
import { ENVT } from './ENV.js';
import { EOOT } from './EOO.js';
import { EOPT } from './EOP.js';
import { EPFT } from './EPF.js';
import { EPMT } from './EPM.js';
import { ESLT } from './ESL.js';
import { ETMT } from './ETM.js';
import { ETST } from './ETS.js';
import { EVLT } from './EVL.js';
import { EWRT } from './EWR.js';
import { FCST } from './FCS.js';
import { FPCT } from './FPC.js';
import { FRMT } from './FRM.js';
import { FSBT } from './FSB.js';
import { FSMT } from './FSM.js';
import { FSOT } from './FSO.js';
import { FSPT } from './FSP.js';
import { GCTT } from './GCT.js';
import { GDIT } from './GDI.js';
import { GELT } from './GEL.js';
import { GEOT } from './GEO.js';
import { GJNT } from './GJN.js';
import { GNOT } from './GNO.js';
import { GNPT } from './GNP.js';
import { GPXT } from './GPX.js';
import { GRVT } from './GRV.js';
import { GSTT } from './GST.js';
import { GVHT } from './GVH.js';
import { HELT } from './HEL.js';
import { HFCT } from './HFC.js';
import { HYPT } from './HYP.js';
import { ICNT } from './ICN.js';
import { IDMT } from './IDM.js';
import { IONT } from './ION.js';
import { IQCT } from './IQC.js';
import { IRMT } from './IRM.js';
import { IROT } from './IRO.js';
import { KMFT } from './KMF.js';
import { KMLT } from './KML.js';
import { KRFT } from './KRF.js';
import { LAMT } from './LAM.js';
import { LCCT } from './LCC.js';
import { LCFT } from './LCF.js';
import { LCHT } from './LCH.js';
import { LDMT } from './LDM.js';
import { LGRT } from './LGR.js';
import { LKST } from './LKS.js';
import { LMOT } from './LMO.js';
import { LMRT } from './LMR.js';
import { LMST } from './LMS.js';
import { LNDT } from './LND.js';
import { LNET } from './LNE.js';
import { LPFT } from './LPF.js';
import { LWKT } from './LWK.js';
import { MBLT } from './MBL.js';
import { MDPT } from './MDP.js';
import { MDST } from './MDS.js';
import { MEMT } from './MEM.js';
import { METT } from './MET.js';
import { MFET } from './MFE.js';
import { MNFT } from './MNF.js';
import { MNVT } from './MNV.js';
import { MPET } from './MPE.js';
import { MSLT } from './MSL.js';
import { MSTT } from './MST.js';
import { MTIT } from './MTI.js';
import { NAVT } from './NAV.js';
import { NCDT } from './NCD.js';
import { NDST } from './NDS.js';
import { NSTT } from './NST.js';
import { NUMT } from './NUM.js';
import { OBDT } from './OBD.js';
import { OBTT } from './OBT.js';
import { OCMT } from './OCM.js';
import { ODRT } from './ODR.js';
import { OEMT } from './OEM.js';
import { OMMT } from './OMM.js';
import { OOAT } from './OOA.js';
import { OOBT } from './OOB.js';
import { OODT } from './OOD.js';
import { OOET } from './OOE.js';
import { OOIT } from './OOI.js';
import { OOLT } from './OOL.js';
import { OONT } from './OON.js';
import { OOST } from './OOS.js';
import { OOTT } from './OOT.js';
import { OPMT } from './OPM.js';
import { OPPT } from './OPP.js';
import { OSMT } from './OSM.js';
import { PAPT } from './PAP.js';
import { PCET } from './PCE.js';
import { PCFT } from './PCF.js';
import { PGMT } from './PGM.js';
import { PHBT } from './PHB.js';
import { PHYT } from './PHY.js';
import { PIVT } from './PIV.js';
import { PKBT } from './PKB.js';
import { PLDT } from './PLD.js';
import { PLGT } from './PLG.js';
import { PLKT } from './PLK.js';
import { PMMT } from './PMM.js';
import { PNLT } from './PNL.js';
import { PNMT } from './PNM.js';
import { PPET } from './PPE.js';
import { PRGT } from './PRG.js';
import { PRRT } from './PRR.js';
import { PRWT } from './PRW.js';
import { PSST } from './PSS.js';
import { PURT } from './PUR.js';
import { QEMT } from './QEM.js';
import { QRPT } from './QRP.js';
import { RAFT } from './RAF.js';
import { RBKT } from './RBK.js';
import { RCFT } from './RCF.js';
import { RDMT } from './RDM.js';
import { RDOT } from './RDO.js';
import { REMT } from './REM.js';
import { REVT } from './REV.js';
import { RFBT } from './RFB.js';
import { RFET } from './RFE.js';
import { RFLT } from './RFL.js';
import { RFMT } from './RFM.js';
import { RFOT } from './RFO.js';
import { RFST } from './RFS.js';
import { ROCT } from './ROC.js';
import { RPCT } from './RPC.js';
import { RPTT } from './RPT.js';
import { RSDT } from './RSD.js';
import { RecordType } from './RecordType.js';
import { RecordTypeExtended } from './RecordTypeExtended.js';
import { SART } from './SAR.js';
import { SBMT } from './SBM.js';
import { SCCT } from './SCC.js';
import { SCMT } from './SCM.js';
import { SCNT } from './SCN.js';
import { SCVT } from './SCV.js';
import { SCXT } from './SCX.js';
import { SDFT } from './SDF.js';
import { SDLT } from './SDL.js';
import { SDRT } from './SDR.js';
import { SENT } from './SEN.js';
import { SEOT } from './SEO.js';
import { SEVT } from './SEV.js';
import { SHCT } from './SHC.js';
import { SHWT } from './SHW.js';
import { SITT } from './SIT.js';
import { SKIT } from './SKI.js';
import { SKQT } from './SKQ.js';
import { SKRT } from './SKR.js';
import { SKTT } from './SKT.js';
import { SLPT } from './SLP.js';
import { SNRT } from './SNR.js';
import { SNWT } from './SNW.js';
import { SOIT } from './SOI.js';
import { SONT } from './SON.js';
import { SPPT } from './SPP.js';
import { SPWT } from './SPW.js';
import { SRIT } from './SRI.js';
import { STFT } from './STF.js';
import { STOT } from './STO.js';
import { STRT } from './STR.js';
import { STVT } from './STV.js';
import { STXT } from './STX.js';
import { SUBT } from './SUB.js';
import { SWRT } from './SWR.js';
import { TABT } from './TAB.js';
import { TBST } from './TBS.js';
import { TCFT } from './TCF.js';
import { TCTT } from './TCT.js';
import { TDMT } from './TDM.js';
import { TFNT } from './TFN.js';
import { TIMT } from './TIM.js';
import { TKGT } from './TKG.js';
import { TMET } from './TME.js';
import { TMFT } from './TMF.js';
import { TMST } from './TMS.js';
import { TNRT } from './TNR.js';
import { TPNT } from './TPN.js';
import { TRET } from './TRE.js';
import { TRHT } from './TRH.js';
import { TRKT } from './TRK.js';
import { TRNT } from './TRN.js';
import { TRPT } from './TRP.js';
import { TRST } from './TRS.js';
import { TRVT } from './TRV.js';
import { TXST } from './TXS.js';
import { VAMT } from './VAM.js';
import { VCFT } from './VCF.js';
import { VCMT } from './VCM.js';
import { VEPT } from './VEP.js';
import { VSTT } from './VST.js';
import { WKST } from './WKS.js';
import { WPNT } from './WPN.js';
import { WTHT } from './WTH.js';
import { WXFT } from './WXF.js';
import { XTCT } from './XTC.js';
/**
 * Individual record wrapper for any standard type.
 * A record is carried in one of two forms, never both:
 * - BY ITS OWN BYTES, for any standard, narrow or wide: EXTENDED_VALUE holds
 *   the record's root FlatBuffer exactly as written (file identifier at
 *   bytes 4-7, no size prefix, never re-encoded), standard holds its code,
 *   EXTENDED_TYPE is its RecordTypeExtended ordinal when the standard is wide
 *   and NONE when it is a union RecordType member, and value is NONE. A wide
 *   standard has only this form. A record that any record cites by CID
 *   (XRCArtifact) is carried only in this form.
 * - IN THE UNION, for a union RecordType member that nothing cites by CID:
 *   value holds it as a table of this buffer; EXTENDED_VALUE is absent.
 * A reader checks a record with a non-empty EXTENDED_VALUE as follows, and
 * refuses it if any check fails: value is NONE; bytes 4-7 are "$" + standard;
 * EXTENDED_TYPE is RecordTypeExtended[standard] for a wide standard and NONE
 * for any other. Its CID is CIDv1, raw codec (0x55), sha2-256, over the
 * EXTENDED_VALUE bytes as stored. It matches an XRCArtifact whose CID and
 * STANDARD are equal. A reader never hashes or re-encodes a union value to
 * match a CID. A cited CID with no matching record is unchecked.
 */
export declare class Record implements flatbuffers.IUnpackableObject<RecordT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): Record;
    static getRootAsRecord(bb: flatbuffers.ByteBuffer, obj?: Record): Record;
    static getSizePrefixedRootAsRecord(bb: flatbuffers.ByteBuffer, obj?: Record): Record;
    value_type(): RecordType;
    /**
     * The record as a union table, for a union RecordType member that nothing
     * cites by CID; NONE when EXTENDED_VALUE is set
     */
    value<T extends flatbuffers.Table>(obj: any): any | null;
    /**
     * Standard identifier (e.g., "OMM", "CDM", "CAT"), set in both forms
     */
    standard(): string | null;
    standard(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Wide record type, for a standard numbered in RecordTypeExtended
     * (ordinals 256 and up) because union RecordType has no room for it.
     * NONE for a union RecordType member carried by its own bytes.
     * Readers dispatch on standard.
     */
    EXTENDED_TYPE(): RecordTypeExtended;
    /**
     * The record's own root FlatBuffer, with its file identifier, exactly as
     * written: always for a wide standard, and for a union RecordType member
     * carried by its own bytes. A CID that cites the record is of these bytes.
     */
    EXTENDED_VALUE(index: number): number | null;
    extendedValueLength(): number;
    extendedValueArray(): Uint8Array | null;
    static startRecord(builder: flatbuffers.Builder): void;
    static addValueType(builder: flatbuffers.Builder, value_type: RecordType): void;
    static addValue(builder: flatbuffers.Builder, valueOffset: flatbuffers.Offset): void;
    static addStandard(builder: flatbuffers.Builder, standardOffset: flatbuffers.Offset): void;
    static addExtendedType(builder: flatbuffers.Builder, EXTENDED_TYPE: RecordTypeExtended): void;
    static addExtendedValue(builder: flatbuffers.Builder, EXTENDED_VALUEOffset: flatbuffers.Offset): void;
    static createExtendedValueVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startExtendedValueVector(builder: flatbuffers.Builder, numElems: number): void;
    static endRecord(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createRecord(builder: flatbuffers.Builder, value_type: RecordType, valueOffset: flatbuffers.Offset, standardOffset: flatbuffers.Offset, EXTENDED_TYPE: RecordTypeExtended, EXTENDED_VALUEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): RecordT;
    unpackTo(_o: RecordT): void;
}
export declare class RecordT implements flatbuffers.IGeneratedObject {
    value_type: RecordType;
    value: ACIT | ACLT | ACMT | ACRT | ACTT | ACWT | AEMT | AGRT | ANIT | AOFT | APLT | APMT | APPT | ARMT | ASTT | ATDT | ATMT | AVLT | BALT | BEMT | BMCT | BOVT | BPFT | BSPT | BUST | CAQT | CATT | CCTT | CDMT | CEST | CFPT | CHNT | CLMT | CLTT | CMRT | CMST | CMTT | CNPT | COMT | COTT | CPST | CQRT | CRDT | CRMT | CSMT | CSOT | CTRT | CVGT | CVPT | CZMT | DFHT | DMGT | DOAT | DPMT | DSST | DTTT | EGPT | EMCT | EMET | ENCT | ENTT | ENVT | EOOT | EOPT | EPFT | EPMT | ESLT | ETMT | ETST | EVLT | EWRT | FCST | FPCT | FRMT | FSBT | FSMT | FSOT | FSPT | GCTT | GDIT | GELT | GEOT | GJNT | GNOT | GNPT | GPXT | GRVT | GSTT | GVHT | HELT | HFCT | HYPT | ICNT | IDMT | IONT | IQCT | IRMT | IROT | KMFT | KMLT | KRFT | LAMT | LCCT | LCFT | LCHT | LDMT | LGRT | LKST | LMOT | LMRT | LMST | LNDT | LNET | LPFT | LWKT | MBLT | MDPT | MDST | MEMT | METT | MFET | MNFT | MNVT | MPET | MSLT | MSTT | MTIT | NAVT | NCDT | NDST | NSTT | NUMT | OBDT | OBTT | OCMT | ODRT | OEMT | OMMT | OOAT | OOBT | OODT | OOET | OOIT | OOLT | OONT | OOST | OOTT | OPMT | OPPT | OSMT | PAPT | PCET | PCFT | PGMT | PHBT | PHYT | PIVT | PKBT | PLDT | PLGT | PLKT | PMMT | PNLT | PNMT | PPET | PRGT | PRRT | PRWT | PSST | PURT | QEMT | QRPT | RAFT | RBKT | RCFT | RDMT | RDOT | REMT | REVT | RFBT | RFET | RFLT | RFMT | RFOT | RFST | ROCT | RPCT | RPTT | RSDT | SART | SBMT | SCCT | SCMT | SCNT | SCVT | SCXT | SDFT | SDLT | SDRT | SENT | SEOT | SEVT | SHCT | SHWT | SITT | SKIT | SKQT | SKRT | SKTT | SLPT | SNRT | SNWT | SOIT | SONT | SPPT | SPWT | SRIT | STFT | STOT | STRT | STVT | STXT | SUBT | SWRT | TABT | TBST | TCFT | TCTT | TDMT | TFNT | TIMT | TKGT | TMET | TMFT | TMST | TNRT | TPNT | TRET | TRHT | TRKT | TRNT | TRPT | TRST | TRVT | TXST | VAMT | VCFT | VCMT | VEPT | VSTT | WKST | WPNT | WTHT | WXFT | XTCT | null;
    standard: string | Uint8Array | null;
    EXTENDED_TYPE: RecordTypeExtended;
    EXTENDED_VALUE: (number)[];
    constructor(value_type?: RecordType, value?: ACIT | ACLT | ACMT | ACRT | ACTT | ACWT | AEMT | AGRT | ANIT | AOFT | APLT | APMT | APPT | ARMT | ASTT | ATDT | ATMT | AVLT | BALT | BEMT | BMCT | BOVT | BPFT | BSPT | BUST | CAQT | CATT | CCTT | CDMT | CEST | CFPT | CHNT | CLMT | CLTT | CMRT | CMST | CMTT | CNPT | COMT | COTT | CPST | CQRT | CRDT | CRMT | CSMT | CSOT | CTRT | CVGT | CVPT | CZMT | DFHT | DMGT | DOAT | DPMT | DSST | DTTT | EGPT | EMCT | EMET | ENCT | ENTT | ENVT | EOOT | EOPT | EPFT | EPMT | ESLT | ETMT | ETST | EVLT | EWRT | FCST | FPCT | FRMT | FSBT | FSMT | FSOT | FSPT | GCTT | GDIT | GELT | GEOT | GJNT | GNOT | GNPT | GPXT | GRVT | GSTT | GVHT | HELT | HFCT | HYPT | ICNT | IDMT | IONT | IQCT | IRMT | IROT | KMFT | KMLT | KRFT | LAMT | LCCT | LCFT | LCHT | LDMT | LGRT | LKST | LMOT | LMRT | LMST | LNDT | LNET | LPFT | LWKT | MBLT | MDPT | MDST | MEMT | METT | MFET | MNFT | MNVT | MPET | MSLT | MSTT | MTIT | NAVT | NCDT | NDST | NSTT | NUMT | OBDT | OBTT | OCMT | ODRT | OEMT | OMMT | OOAT | OOBT | OODT | OOET | OOIT | OOLT | OONT | OOST | OOTT | OPMT | OPPT | OSMT | PAPT | PCET | PCFT | PGMT | PHBT | PHYT | PIVT | PKBT | PLDT | PLGT | PLKT | PMMT | PNLT | PNMT | PPET | PRGT | PRRT | PRWT | PSST | PURT | QEMT | QRPT | RAFT | RBKT | RCFT | RDMT | RDOT | REMT | REVT | RFBT | RFET | RFLT | RFMT | RFOT | RFST | ROCT | RPCT | RPTT | RSDT | SART | SBMT | SCCT | SCMT | SCNT | SCVT | SCXT | SDFT | SDLT | SDRT | SENT | SEOT | SEVT | SHCT | SHWT | SITT | SKIT | SKQT | SKRT | SKTT | SLPT | SNRT | SNWT | SOIT | SONT | SPPT | SPWT | SRIT | STFT | STOT | STRT | STVT | STXT | SUBT | SWRT | TABT | TBST | TCFT | TCTT | TDMT | TFNT | TIMT | TKGT | TMET | TMFT | TMST | TNRT | TPNT | TRET | TRHT | TRKT | TRNT | TRPT | TRST | TRVT | TXST | VAMT | VCFT | VCMT | VEPT | VSTT | WKST | WPNT | WTHT | WXFT | XTCT | null, standard?: string | Uint8Array | null, EXTENDED_TYPE?: RecordTypeExtended, EXTENDED_VALUE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=Record.d.ts.map