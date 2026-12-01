import * as flatbuffers from 'flatbuffers';
/**
 * A satellite whose coverage is the reference sensor's, shifted: it sees
 * cell (lat, lon) at time t when the reference sees (lat, lon - LONGITUDE_SHIFT_DEG)
 * at t + TIME_SHIFT_SEC. A member carries no state samples of its own.
 */
export declare class SCVPatternMember implements flatbuffers.IUnpackableObject<SCVPatternMemberT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCVPatternMember;
    static getRootAsSCVPatternMember(bb: flatbuffers.ByteBuffer, obj?: SCVPatternMember): SCVPatternMember;
    static getSizePrefixedRootAsSCVPatternMember(bb: flatbuffers.ByteBuffer, obj?: SCVPatternMember): SCVPatternMember;
    SENSOR_ID(): number;
    REFERENCE_SENSOR_ID(): number;
    TIME_SHIFT_SEC(): number;
    LONGITUDE_SHIFT_DEG(): number;
    static startSCVPatternMember(builder: flatbuffers.Builder): void;
    static addSensorId(builder: flatbuffers.Builder, SENSOR_ID: number): void;
    static addReferenceSensorId(builder: flatbuffers.Builder, REFERENCE_SENSOR_ID: number): void;
    static addTimeShiftSec(builder: flatbuffers.Builder, TIME_SHIFT_SEC: number): void;
    static addLongitudeShiftDeg(builder: flatbuffers.Builder, LONGITUDE_SHIFT_DEG: number): void;
    static endSCVPatternMember(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSCVPatternMember(builder: flatbuffers.Builder, SENSOR_ID: number, REFERENCE_SENSOR_ID: number, TIME_SHIFT_SEC: number, LONGITUDE_SHIFT_DEG: number): flatbuffers.Offset;
    unpack(): SCVPatternMemberT;
    unpackTo(_o: SCVPatternMemberT): void;
}
export declare class SCVPatternMemberT implements flatbuffers.IGeneratedObject {
    SENSOR_ID: number;
    REFERENCE_SENSOR_ID: number;
    TIME_SHIFT_SEC: number;
    LONGITUDE_SHIFT_DEG: number;
    constructor(SENSOR_ID?: number, REFERENCE_SENSOR_ID?: number, TIME_SHIFT_SEC?: number, LONGITUDE_SHIFT_DEG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCVPatternMember.d.ts.map