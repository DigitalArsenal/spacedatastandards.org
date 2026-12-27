import * as flatbuffers from 'flatbuffers';
/**
 * Flight-test and virtual-intercept metadata for suborbital or exo-atmospheric test flights.
 */
export declare class MSLTestFlight implements flatbuffers.IUnpackableObject<MSLTestFlightT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): MSLTestFlight;
    static getRootAsMSLTestFlight(bb: flatbuffers.ByteBuffer, obj?: MSLTestFlight): MSLTestFlight;
    static getSizePrefixedRootAsMSLTestFlight(bb: flatbuffers.ByteBuffer, obj?: MSLTestFlight): MSLTestFlight;
    /**
     * Test mission identifier.
     */
    TEST_MISSION_ID(): string | null;
    TEST_MISSION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Booster or carrier vehicle name (e.g. "Rocket Lab HASTE").
     */
    BOOSTER_VEHICLE(): string | null;
    BOOSTER_VEHICLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Launch site $SIT.ID (e.g. Mid-Atlantic Regional Spaceport LC-2).
     */
    LAUNCH_SITE_ID(): string | null;
    LAUNCH_SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Declared flight-test objectives (e.g. "SEPARATION", "DIVERT_PROPULSION", "VIRTUAL_INTERCEPT").
     */
    OBJECTIVES(index: number): string;
    OBJECTIVES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    objectivesLength(): number;
    /**
     * True when the test engagement is simulated / virtual with no kinetic target destroyed.
     */
    IS_VIRTUAL_INTERCEPT(): boolean;
    /**
     * Program maturity token (e.g. "DEVELOPING", "FLIGHT_TEST_PENDING", "OPERATIONAL").
     */
    DEVELOPMENT_STATUS(): string | null;
    DEVELOPMENT_STATUS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Reported test outcome once completed; absent before flight.
     */
    OUTCOME(): string | null;
    OUTCOME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startMSLTestFlight(builder: flatbuffers.Builder): void;
    static addTestMissionId(builder: flatbuffers.Builder, TEST_MISSION_IDOffset: flatbuffers.Offset): void;
    static addBoosterVehicle(builder: flatbuffers.Builder, BOOSTER_VEHICLEOffset: flatbuffers.Offset): void;
    static addLaunchSiteId(builder: flatbuffers.Builder, LAUNCH_SITE_IDOffset: flatbuffers.Offset): void;
    static addObjectives(builder: flatbuffers.Builder, OBJECTIVESOffset: flatbuffers.Offset): void;
    static createObjectivesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startObjectivesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addIsVirtualIntercept(builder: flatbuffers.Builder, IS_VIRTUAL_INTERCEPT: boolean): void;
    static addDevelopmentStatus(builder: flatbuffers.Builder, DEVELOPMENT_STATUSOffset: flatbuffers.Offset): void;
    static addOutcome(builder: flatbuffers.Builder, OUTCOMEOffset: flatbuffers.Offset): void;
    static endMSLTestFlight(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createMSLTestFlight(builder: flatbuffers.Builder, TEST_MISSION_IDOffset: flatbuffers.Offset, BOOSTER_VEHICLEOffset: flatbuffers.Offset, LAUNCH_SITE_IDOffset: flatbuffers.Offset, OBJECTIVESOffset: flatbuffers.Offset, IS_VIRTUAL_INTERCEPT: boolean, DEVELOPMENT_STATUSOffset: flatbuffers.Offset, OUTCOMEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): MSLTestFlightT;
    unpackTo(_o: MSLTestFlightT): void;
}
export declare class MSLTestFlightT implements flatbuffers.IGeneratedObject {
    TEST_MISSION_ID: string | Uint8Array | null;
    BOOSTER_VEHICLE: string | Uint8Array | null;
    LAUNCH_SITE_ID: string | Uint8Array | null;
    OBJECTIVES: (string)[];
    IS_VIRTUAL_INTERCEPT: boolean;
    DEVELOPMENT_STATUS: string | Uint8Array | null;
    OUTCOME: string | Uint8Array | null;
    constructor(TEST_MISSION_ID?: string | Uint8Array | null, BOOSTER_VEHICLE?: string | Uint8Array | null, LAUNCH_SITE_ID?: string | Uint8Array | null, OBJECTIVES?: (string)[], IS_VIRTUAL_INTERCEPT?: boolean, DEVELOPMENT_STATUS?: string | Uint8Array | null, OUTCOME?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=MSLTestFlight.d.ts.map