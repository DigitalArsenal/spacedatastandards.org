import * as flatbuffers from 'flatbuffers';
import { ACHRelayContact, ACHRelayContactT } from './ACHRelayContact.js';
/**
 * Geometric surface to orbit to orbit to surface optical access.
 * SOURCE_OBJECT_ID and DESTINATION_SITE_IDS[0] identify the surface endpoints.
 * The two ordered relay lists contain actual scene object references. All
 * positions are supplied by the caller's explicit propagator and ephemeris.
 * Only the request carries the dense arrays. The result binds that request
 * by SOURCE_DIGEST_SHA256 and carries the selected contacts for replay.
 */
export declare class ACHRelayNetwork implements flatbuffers.IUnpackableObject<ACHRelayNetworkT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ACHRelayNetwork;
    static getRootAsACHRelayNetwork(bb: flatbuffers.ByteBuffer, obj?: ACHRelayNetwork): ACHRelayNetwork;
    static getSizePrefixedRootAsACHRelayNetwork(bb: flatbuffers.ByteBuffer, obj?: ACHRelayNetwork): ACHRelayNetwork;
    EPOCH(): string | null;
    EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FIRST_CENTER_NAIF_ID(): number;
    SECOND_CENTER_NAIF_ID(): number;
    FIRST_RADIUS_M(): number;
    SECOND_RADIUS_M(): number;
    MIN_ELEVATION_DEG(): number;
    MIN_SEPARATION_M(): number;
    /**
     * A conservative bound on the acceleration of any supplied position
     * vector, in m/s^2. The linear interpolation error over h is at most
     * MAX_ACCELERATION_M_S2 times h squared divided by eight.
     */
    MAX_ACCELERATION_M_S2(): number;
    /**
     * The surface normal on either body rotates no faster than this.
     */
    MAX_NORMAL_RATE_RAD_S(): number;
    /**
     * Result. A lower bound over the entire window, including between samples.
     */
    SEPARATION_LOWER_M(): number;
    /**
     * Result. Total seconds of intervals which the supplied motion bounds
     * cannot resolve. These count against availability.
     */
    UNRESOLVED_S(): number;
    /**
     * Identifies the source of the states used to compute the link windows.
     */
    PROPAGATOR(): string | null;
    PROPAGATOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    FIRST_RELAY_IDS(index: number): string;
    FIRST_RELAY_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    firstRelayIdsLength(): number;
    SECOND_RELAY_IDS(index: number): string;
    SECOND_RELAY_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    secondRelayIdsLength(): number;
    /**
     * Increasing seconds from EPOCH, including the study endpoints.
     */
    SAMPLE_TIMES_S(index: number): number | null;
    sampleTimesSLength(): number;
    sampleTimesSArray(): Float64Array | null;
    /**
     * Each time has 5 + N + M consecutive ICRF XYZ triples. In order,
     * second center from first, first site from first center, first zenith
     * (unit), second site from second center, second zenith (unit), then
     * each first relay from first center and each second relay from second
     * center. All displacements are meters. No retarded-time correction.
     */
    SAMPLE_VECTORS(index: number): number | null;
    sampleVectorsLength(): number;
    sampleVectorsArray(): Float64Array | null;
    CONTACTS(index: number, obj?: ACHRelayContact): ACHRelayContact | null;
    contactsLength(): number;
    static startACHRelayNetwork(builder: flatbuffers.Builder): void;
    static addEpoch(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset): void;
    static addFirstCenterNaifId(builder: flatbuffers.Builder, FIRST_CENTER_NAIF_ID: number): void;
    static addSecondCenterNaifId(builder: flatbuffers.Builder, SECOND_CENTER_NAIF_ID: number): void;
    static addFirstRadiusM(builder: flatbuffers.Builder, FIRST_RADIUS_M: number): void;
    static addSecondRadiusM(builder: flatbuffers.Builder, SECOND_RADIUS_M: number): void;
    static addMinElevationDeg(builder: flatbuffers.Builder, MIN_ELEVATION_DEG: number): void;
    static addMinSeparationM(builder: flatbuffers.Builder, MIN_SEPARATION_M: number): void;
    static addMaxAccelerationMS2(builder: flatbuffers.Builder, MAX_ACCELERATION_M_S2: number): void;
    static addMaxNormalRateRadS(builder: flatbuffers.Builder, MAX_NORMAL_RATE_RAD_S: number): void;
    static addSeparationLowerM(builder: flatbuffers.Builder, SEPARATION_LOWER_M: number): void;
    static addUnresolvedS(builder: flatbuffers.Builder, UNRESOLVED_S: number): void;
    static addPropagator(builder: flatbuffers.Builder, PROPAGATOROffset: flatbuffers.Offset): void;
    static addFirstRelayIds(builder: flatbuffers.Builder, FIRST_RELAY_IDSOffset: flatbuffers.Offset): void;
    static createFirstRelayIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFirstRelayIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSecondRelayIds(builder: flatbuffers.Builder, SECOND_RELAY_IDSOffset: flatbuffers.Offset): void;
    static createSecondRelayIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSecondRelayIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSampleTimesS(builder: flatbuffers.Builder, SAMPLE_TIMES_SOffset: flatbuffers.Offset): void;
    static createSampleTimesSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createSampleTimesSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSampleTimesSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSampleVectors(builder: flatbuffers.Builder, SAMPLE_VECTORSOffset: flatbuffers.Offset): void;
    static createSampleVectorsVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createSampleVectorsVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startSampleVectorsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addContacts(builder: flatbuffers.Builder, CONTACTSOffset: flatbuffers.Offset): void;
    static createContactsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startContactsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endACHRelayNetwork(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createACHRelayNetwork(builder: flatbuffers.Builder, EPOCHOffset: flatbuffers.Offset, FIRST_CENTER_NAIF_ID: number, SECOND_CENTER_NAIF_ID: number, FIRST_RADIUS_M: number, SECOND_RADIUS_M: number, MIN_ELEVATION_DEG: number, MIN_SEPARATION_M: number, MAX_ACCELERATION_M_S2: number, MAX_NORMAL_RATE_RAD_S: number, SEPARATION_LOWER_M: number, UNRESOLVED_S: number, PROPAGATOROffset: flatbuffers.Offset, FIRST_RELAY_IDSOffset: flatbuffers.Offset, SECOND_RELAY_IDSOffset: flatbuffers.Offset, SAMPLE_TIMES_SOffset: flatbuffers.Offset, SAMPLE_VECTORSOffset: flatbuffers.Offset, CONTACTSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ACHRelayNetworkT;
    unpackTo(_o: ACHRelayNetworkT): void;
}
export declare class ACHRelayNetworkT implements flatbuffers.IGeneratedObject {
    EPOCH: string | Uint8Array | null;
    FIRST_CENTER_NAIF_ID: number;
    SECOND_CENTER_NAIF_ID: number;
    FIRST_RADIUS_M: number;
    SECOND_RADIUS_M: number;
    MIN_ELEVATION_DEG: number;
    MIN_SEPARATION_M: number;
    MAX_ACCELERATION_M_S2: number;
    MAX_NORMAL_RATE_RAD_S: number;
    SEPARATION_LOWER_M: number;
    UNRESOLVED_S: number;
    PROPAGATOR: string | Uint8Array | null;
    FIRST_RELAY_IDS: (string)[];
    SECOND_RELAY_IDS: (string)[];
    SAMPLE_TIMES_S: (number)[];
    SAMPLE_VECTORS: (number)[];
    CONTACTS: (ACHRelayContactT)[];
    constructor(EPOCH?: string | Uint8Array | null, FIRST_CENTER_NAIF_ID?: number, SECOND_CENTER_NAIF_ID?: number, FIRST_RADIUS_M?: number, SECOND_RADIUS_M?: number, MIN_ELEVATION_DEG?: number, MIN_SEPARATION_M?: number, MAX_ACCELERATION_M_S2?: number, MAX_NORMAL_RATE_RAD_S?: number, SEPARATION_LOWER_M?: number, UNRESOLVED_S?: number, PROPAGATOR?: string | Uint8Array | null, FIRST_RELAY_IDS?: (string)[], SECOND_RELAY_IDS?: (string)[], SAMPLE_TIMES_S?: (number)[], SAMPLE_VECTORS?: (number)[], CONTACTS?: (ACHRelayContactT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ACHRelayNetwork.d.ts.map