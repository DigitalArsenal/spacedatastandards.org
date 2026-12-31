import * as flatbuffers from 'flatbuffers';
/**
 * Rules of engagement and physical adjudication bounds for the session.
 */
export declare class OPSRoePolicy implements flatbuffers.IUnpackableObject<OPSRoePolicyT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OPSRoePolicy;
    static getRootAsOPSRoePolicy(bb: flatbuffers.ByteBuffer, obj?: OPSRoePolicy): OPSRoePolicy;
    static getSizePrefixedRootAsOPSRoePolicy(bb: flatbuffers.ByteBuffer, obj?: OPSRoePolicy): OPSRoePolicy;
    /**
     * Whether kinetic breakup / debris generation ($SBM) is enabled.
     */
    ALLOW_KINETIC_DEBRIS(): boolean;
    /**
     * Whether directed-energy dazzling and thermal engagements are enabled.
     */
    ALLOW_DIRECTED_ENERGY(): boolean;
    /**
     * Whether RF jamming, GNSS denial, and EW engagements are enabled.
     */
    ALLOW_RF_EW(): boolean;
    /**
     * Whether cyber / TT&C ground-segment disruption injects are enabled.
     */
    ALLOW_CYBER_DISRUPTION(): boolean;
    /**
     * Whether collision probability and 99.7% regions require passing the covariance realism gate.
     */
    REQUIRE_COVARIANCE_GATE(): boolean;
    /**
     * Maximum per-turn single-burn delta-V cap in m/s (0 = spacecraft propellant budget only).
     */
    MAX_TURN_DELTA_V_MPS(): number;
    /**
     * Fixed-size traffic padding bucket in bytes for compartmented $GSD frames (0 = unpadded).
     */
    TRAFFIC_PADDING_BYTES(): number;
    /**
     * True when every turn's deterministic adjudication requires a signed $XRC execution receipt.
     */
    REQUIRE_EXECUTION_RECEIPT(): boolean;
    /**
     * Whether tactical or strategic nuclear weapons ($BLT / $WPN nuclear warheads) are authorized.
     */
    ALLOW_NUCLEAR(): boolean;
    /**
     * Whether EVA ground trooper squads participate in surface engagements.
     */
    ALLOW_GROUND_TROOPERS(): boolean;
    static startOPSRoePolicy(builder: flatbuffers.Builder): void;
    static addAllowKineticDebris(builder: flatbuffers.Builder, ALLOW_KINETIC_DEBRIS: boolean): void;
    static addAllowDirectedEnergy(builder: flatbuffers.Builder, ALLOW_DIRECTED_ENERGY: boolean): void;
    static addAllowRfEw(builder: flatbuffers.Builder, ALLOW_RF_EW: boolean): void;
    static addAllowCyberDisruption(builder: flatbuffers.Builder, ALLOW_CYBER_DISRUPTION: boolean): void;
    static addRequireCovarianceGate(builder: flatbuffers.Builder, REQUIRE_COVARIANCE_GATE: boolean): void;
    static addMaxTurnDeltaVMps(builder: flatbuffers.Builder, MAX_TURN_DELTA_V_MPS: number): void;
    static addTrafficPaddingBytes(builder: flatbuffers.Builder, TRAFFIC_PADDING_BYTES: number): void;
    static addRequireExecutionReceipt(builder: flatbuffers.Builder, REQUIRE_EXECUTION_RECEIPT: boolean): void;
    static addAllowNuclear(builder: flatbuffers.Builder, ALLOW_NUCLEAR: boolean): void;
    static addAllowGroundTroopers(builder: flatbuffers.Builder, ALLOW_GROUND_TROOPERS: boolean): void;
    static endOPSRoePolicy(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOPSRoePolicy(builder: flatbuffers.Builder, ALLOW_KINETIC_DEBRIS: boolean, ALLOW_DIRECTED_ENERGY: boolean, ALLOW_RF_EW: boolean, ALLOW_CYBER_DISRUPTION: boolean, REQUIRE_COVARIANCE_GATE: boolean, MAX_TURN_DELTA_V_MPS: number, TRAFFIC_PADDING_BYTES: number, REQUIRE_EXECUTION_RECEIPT: boolean, ALLOW_NUCLEAR: boolean, ALLOW_GROUND_TROOPERS: boolean): flatbuffers.Offset;
    unpack(): OPSRoePolicyT;
    unpackTo(_o: OPSRoePolicyT): void;
}
export declare class OPSRoePolicyT implements flatbuffers.IGeneratedObject {
    ALLOW_KINETIC_DEBRIS: boolean;
    ALLOW_DIRECTED_ENERGY: boolean;
    ALLOW_RF_EW: boolean;
    ALLOW_CYBER_DISRUPTION: boolean;
    REQUIRE_COVARIANCE_GATE: boolean;
    MAX_TURN_DELTA_V_MPS: number;
    TRAFFIC_PADDING_BYTES: number;
    REQUIRE_EXECUTION_RECEIPT: boolean;
    ALLOW_NUCLEAR: boolean;
    ALLOW_GROUND_TROOPERS: boolean;
    constructor(ALLOW_KINETIC_DEBRIS?: boolean, ALLOW_DIRECTED_ENERGY?: boolean, ALLOW_RF_EW?: boolean, ALLOW_CYBER_DISRUPTION?: boolean, REQUIRE_COVARIANCE_GATE?: boolean, MAX_TURN_DELTA_V_MPS?: number, TRAFFIC_PADDING_BYTES?: number, REQUIRE_EXECUTION_RECEIPT?: boolean, ALLOW_NUCLEAR?: boolean, ALLOW_GROUND_TROOPERS?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OPSRoePolicy.d.ts.map