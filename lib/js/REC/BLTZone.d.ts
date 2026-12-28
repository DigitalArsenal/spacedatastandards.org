import * as flatbuffers from 'flatbuffers';
import { GJN, GJNT } from './GJN.js';
import { bltZoneKind } from './bltZoneKind.js';
/**
 * One spatial effect contour or damage ring produced by the detonation.
 */
export declare class BLTZone implements flatbuffers.IUnpackableObject<BLTZoneT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): BLTZone;
    static getRootAsBLTZone(bb: flatbuffers.ByteBuffer, obj?: BLTZone): BLTZone;
    static getSizePrefixedRootAsBLTZone(bb: flatbuffers.ByteBuffer, obj?: BLTZone): BLTZone;
    /**
     * Physical effect category of this contour.
     */
    ZONE_KIND(): bltZoneKind;
    /**
     * Human-readable contour label (e.g. "5 psi overpressure", "3rd-degree thermal").
     */
    LABEL(): string | null;
    LABEL(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Equivalent circular radius from ground zero, m. NaN when non-circular or not stated.
     */
    RADIUS_M(): number;
    /**
     * Threshold physical quantity defining this contour (e.g. 34.47 for 5 psi in kPa). NaN when not stated.
     */
    THRESHOLD_VALUE(): number;
    /**
     * Units for THRESHOLD_VALUE (e.g. "kPa", "psi", "J/cm^2", "Sv", "Gy/h").
     */
    THRESHOLD_UNITS(): string | null;
    THRESHOLD_UNITS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional GeoJSON polygon or multipolygon footprint (e.g. terrain-masked or wind-sheared fallout plume).
     */
    FOOTPRINT(obj?: GJN): GJN | null;
    static startBLTZone(builder: flatbuffers.Builder): void;
    static addZoneKind(builder: flatbuffers.Builder, ZONE_KIND: bltZoneKind): void;
    static addLabel(builder: flatbuffers.Builder, LABELOffset: flatbuffers.Offset): void;
    static addRadiusM(builder: flatbuffers.Builder, RADIUS_M: number): void;
    static addThresholdValue(builder: flatbuffers.Builder, THRESHOLD_VALUE: number): void;
    static addThresholdUnits(builder: flatbuffers.Builder, THRESHOLD_UNITSOffset: flatbuffers.Offset): void;
    static addFootprint(builder: flatbuffers.Builder, FOOTPRINTOffset: flatbuffers.Offset): void;
    static endBLTZone(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): BLTZoneT;
    unpackTo(_o: BLTZoneT): void;
}
export declare class BLTZoneT implements flatbuffers.IGeneratedObject {
    ZONE_KIND: bltZoneKind;
    LABEL: string | Uint8Array | null;
    RADIUS_M: number;
    THRESHOLD_VALUE: number;
    THRESHOLD_UNITS: string | Uint8Array | null;
    FOOTPRINT: GJNT | null;
    constructor(ZONE_KIND?: bltZoneKind, LABEL?: string | Uint8Array | null, RADIUS_M?: number, THRESHOLD_VALUE?: number, THRESHOLD_UNITS?: string | Uint8Array | null, FOOTPRINT?: GJNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=BLTZone.d.ts.map