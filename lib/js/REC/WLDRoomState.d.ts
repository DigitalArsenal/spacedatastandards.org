import * as flatbuffers from 'flatbuffers';
/**
 * Pressurized room or airlock state inside a cabin, station, or habitat.
 */
export declare class WLDRoomState implements flatbuffers.IUnpackableObject<WLDRoomStateT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): WLDRoomState;
    static getRootAsWLDRoomState(bb: flatbuffers.ByteBuffer, obj?: WLDRoomState): WLDRoomState;
    static getSizePrefixedRootAsWLDRoomState(bb: flatbuffers.ByteBuffer, obj?: WLDRoomState): WLDRoomState;
    ROOM_ID(): string;
    ROOM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    PRESSURE_PA(): number;
    TEMPERATURE_K(): number;
    OXYGEN_FRACTION(): number;
    CO2_PA(): number;
    POWERED(): boolean;
    static startWLDRoomState(builder: flatbuffers.Builder): void;
    static addRoomId(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset): void;
    static addPressurePa(builder: flatbuffers.Builder, PRESSURE_PA: number): void;
    static addTemperatureK(builder: flatbuffers.Builder, TEMPERATURE_K: number): void;
    static addOxygenFraction(builder: flatbuffers.Builder, OXYGEN_FRACTION: number): void;
    static addCo2Pa(builder: flatbuffers.Builder, CO2_PA: number): void;
    static addPowered(builder: flatbuffers.Builder, POWERED: boolean): void;
    static endWLDRoomState(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createWLDRoomState(builder: flatbuffers.Builder, ROOM_IDOffset: flatbuffers.Offset, PRESSURE_PA: number, TEMPERATURE_K: number, OXYGEN_FRACTION: number, CO2_PA: number, POWERED: boolean): flatbuffers.Offset;
    unpack(): WLDRoomStateT;
    unpackTo(_o: WLDRoomStateT): void;
}
export declare class WLDRoomStateT implements flatbuffers.IGeneratedObject {
    ROOM_ID: string | Uint8Array | null;
    PRESSURE_PA: number;
    TEMPERATURE_K: number;
    OXYGEN_FRACTION: number;
    CO2_PA: number;
    POWERED: boolean;
    constructor(ROOM_ID?: string | Uint8Array | null, PRESSURE_PA?: number, TEMPERATURE_K?: number, OXYGEN_FRACTION?: number, CO2_PA?: number, POWERED?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=WLDRoomState.d.ts.map