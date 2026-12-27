import * as flatbuffers from 'flatbuffers';
import { SurfaceMatingStandard } from './SurfaceMatingStandard.js';
/**
 * What joins two elements that stand on the surface of a body, such as the
 * pressurized passageway between two lunar habitats: its size, the misalignment
 * it takes up, the load it carries and what it transfers. NaN means not stated.
 * A false flag means no, or not stated.
 */
export declare class SurfaceMatingInterface implements flatbuffers.IUnpackableObject<SurfaceMatingInterfaceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SurfaceMatingInterface;
    static getRootAsSurfaceMatingInterface(bb: flatbuffers.ByteBuffer, obj?: SurfaceMatingInterface): SurfaceMatingInterface;
    static getSizePrefixedRootAsSurfaceMatingInterface(bb: flatbuffers.ByteBuffer, obj?: SurfaceMatingInterface): SurfaceMatingInterface;
    /**
     * True when a crew can pass through it without suits
     */
    IS_PRESSURIZED(): boolean;
    /**
     * Pressure inside, kPa
     */
    INTERNAL_PRESSURE_KPA(): number;
    /**
     * Length once deployed, m
     */
    DEPLOYED_LENGTH_M(): number;
    /**
     * Volume when stowed for launch, m^3
     */
    STOWED_VOLUME_M3(): number;
    /**
     * Diameter that is free to pass through, m
     */
    CLEAR_DIAMETER_M(): number;
    /**
     * Steepest slope between the two elements that it takes up, degrees
     */
    MAX_SLOPE_DEG(): number;
    /**
     * Largest sideways offset between the two ports that it takes up, m
     */
    LATERAL_MISALIGNMENT_TOL_M(): number;
    /**
     * Largest difference in height between the two ports that it takes up, m
     */
    VERTICAL_OFFSET_TOL_M(): number;
    /**
     * Largest load it carries between the two elements, N
     */
    STRUCTURAL_LOAD_CAPACITY_N(): number;
    /**
     * Electrical power it transfers, kW
     */
    POWER_TRANSFER_KW(): number;
    /**
     * Data rate it transfers, Mbit/s
     */
    DATA_LINK_MBPS(): number;
    /**
     * True when it joins the thermal loops
     */
    THERMAL_LOOP_TRANSFER(): boolean;
    /**
     * True when it passes fluids or gases other than the cabin air
     */
    FLUID_GAS_TRANSFER(): boolean;
    /**
     * Interface family
     */
    MATING_STANDARD(): SurfaceMatingStandard;
    /**
     * Name of the interface or product, as the source names it
     */
    INTERFACE_NAME(): string | null;
    INTERFACE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startSurfaceMatingInterface(builder: flatbuffers.Builder): void;
    static addIsPressurized(builder: flatbuffers.Builder, IS_PRESSURIZED: boolean): void;
    static addInternalPressureKpa(builder: flatbuffers.Builder, INTERNAL_PRESSURE_KPA: number): void;
    static addDeployedLengthM(builder: flatbuffers.Builder, DEPLOYED_LENGTH_M: number): void;
    static addStowedVolumeM3(builder: flatbuffers.Builder, STOWED_VOLUME_M3: number): void;
    static addClearDiameterM(builder: flatbuffers.Builder, CLEAR_DIAMETER_M: number): void;
    static addMaxSlopeDeg(builder: flatbuffers.Builder, MAX_SLOPE_DEG: number): void;
    static addLateralMisalignmentTolM(builder: flatbuffers.Builder, LATERAL_MISALIGNMENT_TOL_M: number): void;
    static addVerticalOffsetTolM(builder: flatbuffers.Builder, VERTICAL_OFFSET_TOL_M: number): void;
    static addStructuralLoadCapacityN(builder: flatbuffers.Builder, STRUCTURAL_LOAD_CAPACITY_N: number): void;
    static addPowerTransferKw(builder: flatbuffers.Builder, POWER_TRANSFER_KW: number): void;
    static addDataLinkMbps(builder: flatbuffers.Builder, DATA_LINK_MBPS: number): void;
    static addThermalLoopTransfer(builder: flatbuffers.Builder, THERMAL_LOOP_TRANSFER: boolean): void;
    static addFluidGasTransfer(builder: flatbuffers.Builder, FLUID_GAS_TRANSFER: boolean): void;
    static addMatingStandard(builder: flatbuffers.Builder, MATING_STANDARD: SurfaceMatingStandard): void;
    static addInterfaceName(builder: flatbuffers.Builder, INTERFACE_NAMEOffset: flatbuffers.Offset): void;
    static endSurfaceMatingInterface(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSurfaceMatingInterface(builder: flatbuffers.Builder, IS_PRESSURIZED: boolean, INTERNAL_PRESSURE_KPA: number, DEPLOYED_LENGTH_M: number, STOWED_VOLUME_M3: number, CLEAR_DIAMETER_M: number, MAX_SLOPE_DEG: number, LATERAL_MISALIGNMENT_TOL_M: number, VERTICAL_OFFSET_TOL_M: number, STRUCTURAL_LOAD_CAPACITY_N: number, POWER_TRANSFER_KW: number, DATA_LINK_MBPS: number, THERMAL_LOOP_TRANSFER: boolean, FLUID_GAS_TRANSFER: boolean, MATING_STANDARD: SurfaceMatingStandard, INTERFACE_NAMEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): SurfaceMatingInterfaceT;
    unpackTo(_o: SurfaceMatingInterfaceT): void;
}
export declare class SurfaceMatingInterfaceT implements flatbuffers.IGeneratedObject {
    IS_PRESSURIZED: boolean;
    INTERNAL_PRESSURE_KPA: number;
    DEPLOYED_LENGTH_M: number;
    STOWED_VOLUME_M3: number;
    CLEAR_DIAMETER_M: number;
    MAX_SLOPE_DEG: number;
    LATERAL_MISALIGNMENT_TOL_M: number;
    VERTICAL_OFFSET_TOL_M: number;
    STRUCTURAL_LOAD_CAPACITY_N: number;
    POWER_TRANSFER_KW: number;
    DATA_LINK_MBPS: number;
    THERMAL_LOOP_TRANSFER: boolean;
    FLUID_GAS_TRANSFER: boolean;
    MATING_STANDARD: SurfaceMatingStandard;
    INTERFACE_NAME: string | Uint8Array | null;
    constructor(IS_PRESSURIZED?: boolean, INTERNAL_PRESSURE_KPA?: number, DEPLOYED_LENGTH_M?: number, STOWED_VOLUME_M3?: number, CLEAR_DIAMETER_M?: number, MAX_SLOPE_DEG?: number, LATERAL_MISALIGNMENT_TOL_M?: number, VERTICAL_OFFSET_TOL_M?: number, STRUCTURAL_LOAD_CAPACITY_N?: number, POWER_TRANSFER_KW?: number, DATA_LINK_MBPS?: number, THERMAL_LOOP_TRANSFER?: boolean, FLUID_GAS_TRANSFER?: boolean, MATING_STANDARD?: SurfaceMatingStandard, INTERFACE_NAME?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SurfaceMatingInterface.d.ts.map