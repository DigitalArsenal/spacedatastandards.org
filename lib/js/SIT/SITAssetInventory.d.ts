import * as flatbuffers from 'flatbuffers';
import { SITCitation, SITCitationT } from './SITCitation.js';
/**
 * One hosted armament, launch vehicle, or materiel inventory slot at a site.
 */
export declare class SITAssetInventory implements flatbuffers.IUnpackableObject<SITAssetInventoryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SITAssetInventory;
    static getRootAsSITAssetInventory(bb: flatbuffers.ByteBuffer, obj?: SITAssetInventory): SITAssetInventory;
    static getSizePrefixedRootAsSITAssetInventory(bb: flatbuffers.ByteBuffer, obj?: SITAssetInventory): SITAssetInventory;
    /**
     * Stable slot identifier within this site record.
     */
    SLOT_ID(): string;
    SLOT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Four-character SDS standard code of the hosted asset record (e.g. "$MSL", "$ROC", "$WPN", "$VAM").
     */
    ASSET_STANDARD(): string;
    ASSET_STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Identifier of the hosted asset record in ASSET_STANDARD.
     */
    ASSET_RECORD_ID(): string;
    ASSET_RECORD_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional CIDv1 pinning the exact hosted asset record bytes.
     */
    ASSET_CID(): string | null;
    ASSET_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Display name of the hosted armament, vehicle, or system.
     */
    ASSET_NAME(): string | null;
    ASSET_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Baseline / initial quantity hosted at this site at BASELINE_EPOCH (0 means unspecified or empty).
     */
    INITIAL_COUNT(): number;
    /**
     * Remaining quantity currently available at AS_OF_EPOCH (used for Mod/Sim expenditure and reset).
     */
    REMAINING_COUNT(): number;
    /**
     * Ready-to-launch or operationally available quantity at AS_OF_EPOCH.
     */
    READY_COUNT(): number;
    /**
     * ISO 8601 UTC epoch when INITIAL_COUNT was established.
     */
    BASELINE_EPOCH(): string | null;
    BASELINE_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ISO 8601 UTC epoch of the current REMAINING_COUNT / READY_COUNT state.
     */
    AS_OF_EPOCH(): string | null;
    AS_OF_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Provenance citation for the inventory count.
     */
    CITATION(obj?: SITCitation): SITCitation | null;
    static startSITAssetInventory(builder: flatbuffers.Builder): void;
    static addSlotId(builder: flatbuffers.Builder, SLOT_IDOffset: flatbuffers.Offset): void;
    static addAssetStandard(builder: flatbuffers.Builder, ASSET_STANDARDOffset: flatbuffers.Offset): void;
    static addAssetRecordId(builder: flatbuffers.Builder, ASSET_RECORD_IDOffset: flatbuffers.Offset): void;
    static addAssetCid(builder: flatbuffers.Builder, ASSET_CIDOffset: flatbuffers.Offset): void;
    static addAssetName(builder: flatbuffers.Builder, ASSET_NAMEOffset: flatbuffers.Offset): void;
    static addInitialCount(builder: flatbuffers.Builder, INITIAL_COUNT: number): void;
    static addRemainingCount(builder: flatbuffers.Builder, REMAINING_COUNT: number): void;
    static addReadyCount(builder: flatbuffers.Builder, READY_COUNT: number): void;
    static addBaselineEpoch(builder: flatbuffers.Builder, BASELINE_EPOCHOffset: flatbuffers.Offset): void;
    static addAsOfEpoch(builder: flatbuffers.Builder, AS_OF_EPOCHOffset: flatbuffers.Offset): void;
    static addCitation(builder: flatbuffers.Builder, CITATIONOffset: flatbuffers.Offset): void;
    static endSITAssetInventory(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): SITAssetInventoryT;
    unpackTo(_o: SITAssetInventoryT): void;
}
export declare class SITAssetInventoryT implements flatbuffers.IGeneratedObject {
    SLOT_ID: string | Uint8Array | null;
    ASSET_STANDARD: string | Uint8Array | null;
    ASSET_RECORD_ID: string | Uint8Array | null;
    ASSET_CID: string | Uint8Array | null;
    ASSET_NAME: string | Uint8Array | null;
    INITIAL_COUNT: number;
    REMAINING_COUNT: number;
    READY_COUNT: number;
    BASELINE_EPOCH: string | Uint8Array | null;
    AS_OF_EPOCH: string | Uint8Array | null;
    CITATION: SITCitationT | null;
    constructor(SLOT_ID?: string | Uint8Array | null, ASSET_STANDARD?: string | Uint8Array | null, ASSET_RECORD_ID?: string | Uint8Array | null, ASSET_CID?: string | Uint8Array | null, ASSET_NAME?: string | Uint8Array | null, INITIAL_COUNT?: number, REMAINING_COUNT?: number, READY_COUNT?: number, BASELINE_EPOCH?: string | Uint8Array | null, AS_OF_EPOCH?: string | Uint8Array | null, CITATION?: SITCitationT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SITAssetInventory.d.ts.map