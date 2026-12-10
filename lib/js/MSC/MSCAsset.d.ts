import * as flatbuffers from 'flatbuffers';
/**
 * Asset resource and slew limits.
 */
export declare class MSCAsset implements flatbuffers.IUnpackableObject<MSCAssetT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSCAsset;
    static getRootAsMSCAsset(bb: flatbuffers.ByteBuffer, obj?: MSCAsset): MSCAsset;
    static getSizePrefixedRootAsMSCAsset(bb: flatbuffers.ByteBuffer, obj?: MSCAsset): MSCAsset;
    ASSET_ID(): string | null;
    ASSET_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    MAX_SLEW_RATE_DEG_S(): number;
    SETTLING_TIME_S(): number;
    ENERGY_BUDGET_WH(): number;
    INITIAL_STORAGE_GB(): number;
    STORAGE_CAPACITY_GB(): number;
    MAX_DUTY_CYCLE(): number;
    static startMSCAsset(builder: flatbuffers.Builder): void;
    static addAssetId(builder: flatbuffers.Builder, ASSET_IDOffset: flatbuffers.Offset): void;
    static addMaxSlewRateDegS(builder: flatbuffers.Builder, MAX_SLEW_RATE_DEG_S: number): void;
    static addSettlingTimeS(builder: flatbuffers.Builder, SETTLING_TIME_S: number): void;
    static addEnergyBudgetWh(builder: flatbuffers.Builder, ENERGY_BUDGET_WH: number): void;
    static addInitialStorageGb(builder: flatbuffers.Builder, INITIAL_STORAGE_GB: number): void;
    static addStorageCapacityGb(builder: flatbuffers.Builder, STORAGE_CAPACITY_GB: number): void;
    static addMaxDutyCycle(builder: flatbuffers.Builder, MAX_DUTY_CYCLE: number): void;
    static endMSCAsset(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMSCAsset(builder: flatbuffers.Builder, ASSET_IDOffset: flatbuffers.Offset, MAX_SLEW_RATE_DEG_S: number, SETTLING_TIME_S: number, ENERGY_BUDGET_WH: number, INITIAL_STORAGE_GB: number, STORAGE_CAPACITY_GB: number, MAX_DUTY_CYCLE: number): flatbuffers.Offset;
    unpack(): MSCAssetT;
    unpackTo(_o: MSCAssetT): void;
}
export declare class MSCAssetT implements flatbuffers.IGeneratedObject {
    ASSET_ID: string | Uint8Array | null;
    MAX_SLEW_RATE_DEG_S: number;
    SETTLING_TIME_S: number;
    ENERGY_BUDGET_WH: number;
    INITIAL_STORAGE_GB: number;
    STORAGE_CAPACITY_GB: number;
    MAX_DUTY_CYCLE: number;
    constructor(ASSET_ID?: string | Uint8Array | null, MAX_SLEW_RATE_DEG_S?: number, SETTLING_TIME_S?: number, ENERGY_BUDGET_WH?: number, INITIAL_STORAGE_GB?: number, STORAGE_CAPACITY_GB?: number, MAX_DUTY_CYCLE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSCAsset.d.ts.map