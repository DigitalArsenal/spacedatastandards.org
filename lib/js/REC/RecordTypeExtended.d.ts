/**
 * WIDE RECORD TYPES -- APPEND ONLY, FOREVER.
 * union RecordType holds at most 255 members (a FlatBuffers union tag is
 * one byte). Every later standard gets an ordinal here, from 256, and its
 * records carry it in Record.EXTENDED_TYPE with the record's own
 * FlatBuffer in Record.EXTENDED_VALUE (Record.value stays NONE).
 * Contract: schema/REC/RECORDTYPE_ORDINALS.json (extended_ordinals)
 * Guard:    node scripts/checkRecordTypeOrdinals.mjs
 */
export declare enum RecordTypeExtended {
    NONE = 0,
    ABA = 256,
    CVR = 257,
    PVN = 258,
    SBD = 259,
    APR = 260,
    ASG = 261,
    DAV = 262,
    DCL = 263,
    ERM = 264,
    FIL = 265,
    LFV = 266,
    MDE = 267,
    MPL = 268,
    NEV = 269,
    NHS = 270,
    OIL = 271,
    PNV = 272,
    PPS = 273,
    RND = 274,
    SBC = 275,
    SCR = 276,
    SRG = 277,
    TBP = 278,
    WHA = 279,
    XMT = 280,
    EXO = 281,
    GLX = 282,
    FCK = 283,
    FMB = 284,
    FSG = 285,
    PIN = 286,
    SDI = 287,
    SFE = 288,
    SRO = 289,
    SRT = 290,
    GNM = 291,
    CME = 292,
    SWA = 293,
    SWS = 294,
    SSY = 295,
    MOR = 296,
    DRB = 297,
    COA = 298,
    SLO = 299,
    UST = 300,
    THP = 301,
    TMX = 302,
    DCO = 303,
    RBF = 304,
    RDE = 305,
    AIS = 306,
    AGP = 307,
    CDS = 308,
    SCA = 309
}
//# sourceMappingURL=RecordTypeExtended.d.ts.map