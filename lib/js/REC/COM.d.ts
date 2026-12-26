import * as flatbuffers from 'flatbuffers';
import { AutonomousTaskingProvenance, AutonomousTaskingProvenanceT } from './AutonomousTaskingProvenance.js';
import { ComServiceRole } from './ComServiceRole.js';
import { ComUserTerminalClass } from './ComUserTerminalClass.js';
import { DataLinkType } from './DataLinkType.js';
import { MeshPeerLink, MeshPeerLinkT } from './MeshPeerLink.js';
import { WorkloadMigrationHop, WorkloadMigrationHopT } from './WorkloadMigrationHop.js';
/**
 * Communications Systems
 */
export declare class COM implements flatbuffers.IUnpackableObject<COMT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): COM;
    static getRootAsCOM(bb: flatbuffers.ByteBuffer, obj?: COM): COM;
    static getSizePrefixedRootAsCOM(bb: flatbuffers.ByteBuffer, obj?: COM): COM;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    SYSTEM_ID(): number;
    ENTITY_ID(): number;
    IS_TRANSMITTING(): boolean;
    IS_RECEIVING(): boolean;
    CURRENT_FREQUENCY_HZ(): number;
    CURRENT_POWER_WATTS(): number;
    CURRENT_DATA_RATE_BPS(): number;
    MESSAGES_SENT(): bigint;
    MESSAGES_RECEIVED(): bigint;
    BYTES_SENT(): bigint;
    BYTES_RECEIVED(): bigint;
    CONNECTED_NODES(index: number): number | null;
    connectedNodesLength(): number;
    connectedNodesArray(): Uint32Array | null;
    ACTIVE_LINKS(index: number): DataLinkType | null;
    activeLinksLength(): number;
    activeLinksArray(): Int8Array | null;
    LAST_UPDATE_MS(): bigint;
    /**
     * What the payload does in its network. Empty means not stated.
     */
    SERVICE_ROLES(index: number): ComServiceRole | null;
    serviceRolesLength(): number;
    serviceRolesArray(): Int8Array | null;
    /**
     * True when other satellites may relay traffic through it by laser. False means they
     * may not, or not stated.
     */
    OPTICAL_ISL_RELAY_ELIGIBLE(): boolean;
    /**
     * Capacity of its own link to gateways, bits per second. NaN means not stated.
     */
    GATEWAY_BACKHAUL_CAPACITY_BPS(): number;
    /**
     * Gateway through which its traffic enters the terrestrial cellular core.
     */
    CELLULAR_CORE_GATEWAY_ID(): string | null;
    CELLULAR_CORE_GATEWAY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Moves of computing workloads to or from this system.
     */
    WORKLOAD_MIGRATION_HOPS(index: number, obj?: WorkloadMigrationHop): WorkloadMigrationHop | null;
    workloadMigrationHopsLength(): number;
    /**
     * Orders this system gave or received without the ground.
     */
    AUTONOMOUS_TASKING_LINKS(index: number, obj?: AutonomousTaskingProvenance): AutonomousTaskingProvenance | null;
    autonomousTaskingLinksLength(): number;
    /**
     * Links of the mesh network this system is a node of.
     */
    MESH_PEER_LINKS(index: number, obj?: MeshPeerLink): MeshPeerLink | null;
    meshPeerLinksLength(): number;
    /**
     * Mission or sub-swarm this node belongs to within the mesh.
     */
    MESH_PARTITION_ID(): string | null;
    MESH_PARTITION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Operator, or operator station, that commands this node.
     */
    OPERATOR_C2_ID(): string | null;
    OPERATOR_C2_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Kind of user terminal it serves.
     */
    USER_TERMINAL_CLASS(): ComUserTerminalClass;
    static startCOM(builder: flatbuffers.Builder): void;
    static addSystemId(builder: flatbuffers.Builder, SYSTEM_ID: number): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_ID: number): void;
    static addIsTransmitting(builder: flatbuffers.Builder, IS_TRANSMITTING: boolean): void;
    static addIsReceiving(builder: flatbuffers.Builder, IS_RECEIVING: boolean): void;
    static addCurrentFrequencyHz(builder: flatbuffers.Builder, CURRENT_FREQUENCY_HZ: number): void;
    static addCurrentPowerWatts(builder: flatbuffers.Builder, CURRENT_POWER_WATTS: number): void;
    static addCurrentDataRateBps(builder: flatbuffers.Builder, CURRENT_DATA_RATE_BPS: number): void;
    static addMessagesSent(builder: flatbuffers.Builder, MESSAGES_SENT: bigint): void;
    static addMessagesReceived(builder: flatbuffers.Builder, MESSAGES_RECEIVED: bigint): void;
    static addBytesSent(builder: flatbuffers.Builder, BYTES_SENT: bigint): void;
    static addBytesReceived(builder: flatbuffers.Builder, BYTES_RECEIVED: bigint): void;
    static addConnectedNodes(builder: flatbuffers.Builder, CONNECTED_NODESOffset: flatbuffers.Offset): void;
    static createConnectedNodesVector(builder: flatbuffers.Builder, data: number[] | Uint32Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createConnectedNodesVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startConnectedNodesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addActiveLinks(builder: flatbuffers.Builder, ACTIVE_LINKSOffset: flatbuffers.Offset): void;
    static createActiveLinksVector(builder: flatbuffers.Builder, data: DataLinkType[]): flatbuffers.Offset;
    static startActiveLinksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLastUpdateMs(builder: flatbuffers.Builder, LAST_UPDATE_MS: bigint): void;
    static addServiceRoles(builder: flatbuffers.Builder, SERVICE_ROLESOffset: flatbuffers.Offset): void;
    static createServiceRolesVector(builder: flatbuffers.Builder, data: ComServiceRole[]): flatbuffers.Offset;
    static startServiceRolesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOpticalIslRelayEligible(builder: flatbuffers.Builder, OPTICAL_ISL_RELAY_ELIGIBLE: boolean): void;
    static addGatewayBackhaulCapacityBps(builder: flatbuffers.Builder, GATEWAY_BACKHAUL_CAPACITY_BPS: number): void;
    static addCellularCoreGatewayId(builder: flatbuffers.Builder, CELLULAR_CORE_GATEWAY_IDOffset: flatbuffers.Offset): void;
    static addWorkloadMigrationHops(builder: flatbuffers.Builder, WORKLOAD_MIGRATION_HOPSOffset: flatbuffers.Offset): void;
    static createWorkloadMigrationHopsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startWorkloadMigrationHopsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addAutonomousTaskingLinks(builder: flatbuffers.Builder, AUTONOMOUS_TASKING_LINKSOffset: flatbuffers.Offset): void;
    static createAutonomousTaskingLinksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAutonomousTaskingLinksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMeshPeerLinks(builder: flatbuffers.Builder, MESH_PEER_LINKSOffset: flatbuffers.Offset): void;
    static createMeshPeerLinksVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMeshPeerLinksVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMeshPartitionId(builder: flatbuffers.Builder, MESH_PARTITION_IDOffset: flatbuffers.Offset): void;
    static addOperatorC2Id(builder: flatbuffers.Builder, OPERATOR_C2_IDOffset: flatbuffers.Offset): void;
    static addUserTerminalClass(builder: flatbuffers.Builder, USER_TERMINAL_CLASS: ComUserTerminalClass): void;
    static endCOM(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishCOMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedCOMBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static createCOM(builder: flatbuffers.Builder, SYSTEM_ID: number, ENTITY_ID: number, IS_TRANSMITTING: boolean, IS_RECEIVING: boolean, CURRENT_FREQUENCY_HZ: number, CURRENT_POWER_WATTS: number, CURRENT_DATA_RATE_BPS: number, MESSAGES_SENT: bigint, MESSAGES_RECEIVED: bigint, BYTES_SENT: bigint, BYTES_RECEIVED: bigint, CONNECTED_NODESOffset: flatbuffers.Offset, ACTIVE_LINKSOffset: flatbuffers.Offset, LAST_UPDATE_MS: bigint, SERVICE_ROLESOffset: flatbuffers.Offset, OPTICAL_ISL_RELAY_ELIGIBLE: boolean, GATEWAY_BACKHAUL_CAPACITY_BPS: number, CELLULAR_CORE_GATEWAY_IDOffset: flatbuffers.Offset, WORKLOAD_MIGRATION_HOPSOffset: flatbuffers.Offset, AUTONOMOUS_TASKING_LINKSOffset: flatbuffers.Offset, MESH_PEER_LINKSOffset: flatbuffers.Offset, MESH_PARTITION_IDOffset: flatbuffers.Offset, OPERATOR_C2_IDOffset: flatbuffers.Offset, USER_TERMINAL_CLASS: ComUserTerminalClass): flatbuffers.Offset;
    unpack(): COMT;
    unpackTo(_o: COMT): void;
}
export declare class COMT implements flatbuffers.IGeneratedObject {
    SYSTEM_ID: number;
    ENTITY_ID: number;
    IS_TRANSMITTING: boolean;
    IS_RECEIVING: boolean;
    CURRENT_FREQUENCY_HZ: number;
    CURRENT_POWER_WATTS: number;
    CURRENT_DATA_RATE_BPS: number;
    MESSAGES_SENT: bigint;
    MESSAGES_RECEIVED: bigint;
    BYTES_SENT: bigint;
    BYTES_RECEIVED: bigint;
    CONNECTED_NODES: (number)[];
    ACTIVE_LINKS: (DataLinkType)[];
    LAST_UPDATE_MS: bigint;
    SERVICE_ROLES: (ComServiceRole)[];
    OPTICAL_ISL_RELAY_ELIGIBLE: boolean;
    GATEWAY_BACKHAUL_CAPACITY_BPS: number;
    CELLULAR_CORE_GATEWAY_ID: string | Uint8Array | null;
    WORKLOAD_MIGRATION_HOPS: (WorkloadMigrationHopT)[];
    AUTONOMOUS_TASKING_LINKS: (AutonomousTaskingProvenanceT)[];
    MESH_PEER_LINKS: (MeshPeerLinkT)[];
    MESH_PARTITION_ID: string | Uint8Array | null;
    OPERATOR_C2_ID: string | Uint8Array | null;
    USER_TERMINAL_CLASS: ComUserTerminalClass;
    constructor(SYSTEM_ID?: number, ENTITY_ID?: number, IS_TRANSMITTING?: boolean, IS_RECEIVING?: boolean, CURRENT_FREQUENCY_HZ?: number, CURRENT_POWER_WATTS?: number, CURRENT_DATA_RATE_BPS?: number, MESSAGES_SENT?: bigint, MESSAGES_RECEIVED?: bigint, BYTES_SENT?: bigint, BYTES_RECEIVED?: bigint, CONNECTED_NODES?: (number)[], ACTIVE_LINKS?: (DataLinkType)[], LAST_UPDATE_MS?: bigint, SERVICE_ROLES?: (ComServiceRole)[], OPTICAL_ISL_RELAY_ELIGIBLE?: boolean, GATEWAY_BACKHAUL_CAPACITY_BPS?: number, CELLULAR_CORE_GATEWAY_ID?: string | Uint8Array | null, WORKLOAD_MIGRATION_HOPS?: (WorkloadMigrationHopT)[], AUTONOMOUS_TASKING_LINKS?: (AutonomousTaskingProvenanceT)[], MESH_PEER_LINKS?: (MeshPeerLinkT)[], MESH_PARTITION_ID?: string | Uint8Array | null, OPERATOR_C2_ID?: string | Uint8Array | null, USER_TERMINAL_CLASS?: ComUserTerminalClass);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=COM.d.ts.map