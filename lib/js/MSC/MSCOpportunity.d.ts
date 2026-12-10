import * as flatbuffers from 'flatbuffers';
import { mscOpportunityKind } from './mscOpportunityKind.js';
/**
 * One candidate observation or downlink opportunity.
 */
export declare class MSCOpportunity implements flatbuffers.IUnpackableObject<MSCOpportunityT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSCOpportunity;
    static getRootAsMSCOpportunity(bb: flatbuffers.ByteBuffer, obj?: MSCOpportunity): MSCOpportunity;
    static getSizePrefixedRootAsMSCOpportunity(bb: flatbuffers.ByteBuffer, obj?: MSCOpportunity): MSCOpportunity;
    OPPORTUNITY_ID(): string | null;
    OPPORTUNITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ASSET_ID(): string | null;
    ASSET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    OPP_KIND(): mscOpportunityKind;
    TARGET_OR_STATION_ID(): string | null;
    TARGET_OR_STATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    START_S(): number;
    END_S(): number;
    VALUE(): number;
    ENERGY_WH(): number;
    STORAGE_DELTA_GB(): number;
    POINTING_UNIT_X(): number;
    POINTING_UNIT_Y(): number;
    POINTING_UNIT_Z(): number;
    REQUIRES_DELIVERY(): boolean;
    SELECTED(): boolean;
    REJECTION_REASON(): string | null;
    REJECTION_REASON(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMSCOpportunity(builder: flatbuffers.Builder): void;
    static addOpportunityId(builder: flatbuffers.Builder, OPPORTUNITY_IDOffset: flatbuffers.Offset): void;
    static addAssetId(builder: flatbuffers.Builder, ASSET_IDOffset: flatbuffers.Offset): void;
    static addOppKind(builder: flatbuffers.Builder, OPP_KIND: mscOpportunityKind): void;
    static addTargetOrStationId(builder: flatbuffers.Builder, TARGET_OR_STATION_IDOffset: flatbuffers.Offset): void;
    static addStartS(builder: flatbuffers.Builder, START_S: number): void;
    static addEndS(builder: flatbuffers.Builder, END_S: number): void;
    static addValue(builder: flatbuffers.Builder, VALUE: number): void;
    static addEnergyWh(builder: flatbuffers.Builder, ENERGY_WH: number): void;
    static addStorageDeltaGb(builder: flatbuffers.Builder, STORAGE_DELTA_GB: number): void;
    static addPointingUnitX(builder: flatbuffers.Builder, POINTING_UNIT_X: number): void;
    static addPointingUnitY(builder: flatbuffers.Builder, POINTING_UNIT_Y: number): void;
    static addPointingUnitZ(builder: flatbuffers.Builder, POINTING_UNIT_Z: number): void;
    static addRequiresDelivery(builder: flatbuffers.Builder, REQUIRES_DELIVERY: boolean): void;
    static addSelected(builder: flatbuffers.Builder, SELECTED: boolean): void;
    static addRejectionReason(builder: flatbuffers.Builder, REJECTION_REASONOffset: flatbuffers.Offset): void;
    static endMSCOpportunity(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMSCOpportunity(builder: flatbuffers.Builder, OPPORTUNITY_IDOffset: flatbuffers.Offset, ASSET_IDOffset: flatbuffers.Offset, OPP_KIND: mscOpportunityKind, TARGET_OR_STATION_IDOffset: flatbuffers.Offset, START_S: number, END_S: number, VALUE: number, ENERGY_WH: number, STORAGE_DELTA_GB: number, POINTING_UNIT_X: number, POINTING_UNIT_Y: number, POINTING_UNIT_Z: number, REQUIRES_DELIVERY: boolean, SELECTED: boolean, REJECTION_REASONOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MSCOpportunityT;
    unpackTo(_o: MSCOpportunityT): void;
}
export declare class MSCOpportunityT implements flatbuffers.IGeneratedObject {
    OPPORTUNITY_ID: string | Uint8Array | null;
    ASSET_ID: string | Uint8Array | null;
    OPP_KIND: mscOpportunityKind;
    TARGET_OR_STATION_ID: string | Uint8Array | null;
    START_S: number;
    END_S: number;
    VALUE: number;
    ENERGY_WH: number;
    STORAGE_DELTA_GB: number;
    POINTING_UNIT_X: number;
    POINTING_UNIT_Y: number;
    POINTING_UNIT_Z: number;
    REQUIRES_DELIVERY: boolean;
    SELECTED: boolean;
    REJECTION_REASON: string | Uint8Array | null;
    constructor(OPPORTUNITY_ID?: string | Uint8Array | null, ASSET_ID?: string | Uint8Array | null, OPP_KIND?: mscOpportunityKind, TARGET_OR_STATION_ID?: string | Uint8Array | null, START_S?: number, END_S?: number, VALUE?: number, ENERGY_WH?: number, STORAGE_DELTA_GB?: number, POINTING_UNIT_X?: number, POINTING_UNIT_Y?: number, POINTING_UNIT_Z?: number, REQUIRES_DELIVERY?: boolean, SELECTED?: boolean, REJECTION_REASON?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSCOpportunity.d.ts.map