import * as flatbuffers from 'flatbuffers';
import { ComNetworkGovernanceTier } from './ComNetworkGovernanceTier.js';
/**
 * Service of one network's users over another network, such as a government's terminals on a
 * commercial constellation until its own spacecraft take over.
 */
export declare class ComRoamingOverlay implements flatbuffers.IUnpackableObject<ComRoamingOverlayT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ComRoamingOverlay;
    static getRootAsComRoamingOverlay(bb: flatbuffers.ByteBuffer, obj?: ComRoamingOverlay): ComRoamingOverlay;
    static getSizePrefixedRootAsComRoamingOverlay(bb: flatbuffers.ByteBuffer, obj?: ComRoamingOverlay): ComRoamingOverlay;
    /**
     * Who governs the service.
     */
    GOVERNANCE_TIER(): ComNetworkGovernanceTier;
    /**
     * $EPM.ORGANIZATION_ID of the authority that commands the service.
     */
    C2_AUTHORITY_EPM_ID(): string | null;
    C2_AUTHORITY_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Constellation that carries the traffic now, by radio and inter-satellite links.
     */
    HOST_CONSTELLATION_ID(): string | null;
    HOST_CONSTELLATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Constellation that takes the traffic during the cutover, or when the host fails.
     */
    FALLBACK_CONSTELLATION_ID(): string | null;
    FALLBACK_CONSTELLATION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of the service, as its operator gives it.
     */
    SERVICE_PROFILE(): string | null;
    SERVICE_PROFILE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Region the service is for, as the source names it.
     */
    THEATER_SCOPE(): string | null;
    THEATER_SCOPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Number of terminals that roam on the host. 0 means none, or not stated.
     */
    ROAMING_TERMINAL_COUNT(): number;
    /**
     * When the users are planned to be off the host, ISO 8601 UTC.
     */
    CUTOVER_TARGET_EPOCH(): string | null;
    CUTOVER_TARGET_EPOCH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $LDM.ID or $LDM.CANONICAL_ID of each launch put off so that the government's own
     * spacecraft fly sooner.
     */
    DISPLACED_LAUNCH_IDS(index: number): string;
    DISPLACED_LAUNCH_IDS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    displacedLaunchIdsLength(): number;
    static startComRoamingOverlay(builder: flatbuffers.Builder): void;
    static addGovernanceTier(builder: flatbuffers.Builder, GOVERNANCE_TIER: ComNetworkGovernanceTier): void;
    static addC2AuthorityEpmId(builder: flatbuffers.Builder, C2_AUTHORITY_EPM_IDOffset: flatbuffers.Offset): void;
    static addHostConstellationId(builder: flatbuffers.Builder, HOST_CONSTELLATION_IDOffset: flatbuffers.Offset): void;
    static addFallbackConstellationId(builder: flatbuffers.Builder, FALLBACK_CONSTELLATION_IDOffset: flatbuffers.Offset): void;
    static addServiceProfile(builder: flatbuffers.Builder, SERVICE_PROFILEOffset: flatbuffers.Offset): void;
    static addTheaterScope(builder: flatbuffers.Builder, THEATER_SCOPEOffset: flatbuffers.Offset): void;
    static addRoamingTerminalCount(builder: flatbuffers.Builder, ROAMING_TERMINAL_COUNT: number): void;
    static addCutoverTargetEpoch(builder: flatbuffers.Builder, CUTOVER_TARGET_EPOCHOffset: flatbuffers.Offset): void;
    static addDisplacedLaunchIds(builder: flatbuffers.Builder, DISPLACED_LAUNCH_IDSOffset: flatbuffers.Offset): void;
    static createDisplacedLaunchIdsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startDisplacedLaunchIdsVector(builder: flatbuffers.Builder, numElems: number): void;
    static endComRoamingOverlay(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createComRoamingOverlay(builder: flatbuffers.Builder, GOVERNANCE_TIER: ComNetworkGovernanceTier, C2_AUTHORITY_EPM_IDOffset: flatbuffers.Offset, HOST_CONSTELLATION_IDOffset: flatbuffers.Offset, FALLBACK_CONSTELLATION_IDOffset: flatbuffers.Offset, SERVICE_PROFILEOffset: flatbuffers.Offset, THEATER_SCOPEOffset: flatbuffers.Offset, ROAMING_TERMINAL_COUNT: number, CUTOVER_TARGET_EPOCHOffset: flatbuffers.Offset, DISPLACED_LAUNCH_IDSOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ComRoamingOverlayT;
    unpackTo(_o: ComRoamingOverlayT): void;
}
export declare class ComRoamingOverlayT implements flatbuffers.IGeneratedObject {
    GOVERNANCE_TIER: ComNetworkGovernanceTier;
    C2_AUTHORITY_EPM_ID: string | Uint8Array | null;
    HOST_CONSTELLATION_ID: string | Uint8Array | null;
    FALLBACK_CONSTELLATION_ID: string | Uint8Array | null;
    SERVICE_PROFILE: string | Uint8Array | null;
    THEATER_SCOPE: string | Uint8Array | null;
    ROAMING_TERMINAL_COUNT: number;
    CUTOVER_TARGET_EPOCH: string | Uint8Array | null;
    DISPLACED_LAUNCH_IDS: (string)[];
    constructor(GOVERNANCE_TIER?: ComNetworkGovernanceTier, C2_AUTHORITY_EPM_ID?: string | Uint8Array | null, HOST_CONSTELLATION_ID?: string | Uint8Array | null, FALLBACK_CONSTELLATION_ID?: string | Uint8Array | null, SERVICE_PROFILE?: string | Uint8Array | null, THEATER_SCOPE?: string | Uint8Array | null, ROAMING_TERMINAL_COUNT?: number, CUTOVER_TARGET_EPOCH?: string | Uint8Array | null, DISPLACED_LAUNCH_IDS?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ComRoamingOverlay.d.ts.map