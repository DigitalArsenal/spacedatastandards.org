import * as flatbuffers from 'flatbuffers';
import { pnlTrackingMode } from './pnlTrackingMode.js';
/**
 * One flat panel of a macro model.
 *
 * The reflection coefficients describe how incident radiation is disposed of:
 * SPECULAR_REFLECTIVITY + DIFFUSE_REFLECTIVITY + ABSORPTIVITY should sum to
 * 1 for a physically consistent panel. Producers SHOULD state the source of
 * the optical properties in the parent record's SOURCE field; a panel model
 * whose coefficients have no provenance is worse than none.
 */
export declare class PNLPanel implements flatbuffers.IUnpackableObject<PNLPanelT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PNLPanel;
    static getRootAsPNLPanel(bb: flatbuffers.ByteBuffer, obj?: PNLPanel): PNLPanel;
    static getSizePrefixedRootAsPNLPanel(bb: flatbuffers.ByteBuffer, obj?: PNLPanel): PNLPanel;
    /**
     * Stable panel identifier within the model.
     */
    PANEL_ID(): string | null;
    PANEL_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Panel area, square metres.
     */
    AREA_M2(): number;
    /**
     * Outward panel normal in the body frame, unit vector.
     */
    NORMAL_X(): number;
    NORMAL_Y(): number;
    NORMAL_Z(): number;
    /**
     * Orientation behaviour of the panel.
     */
    TRACKING_MODE(): pnlTrackingMode;
    /**
     * Fraction of incident radiation reflected specularly.
     */
    SPECULAR_REFLECTIVITY(): number;
    /**
     * Fraction reflected diffusely.
     */
    DIFFUSE_REFLECTIVITY(): number;
    /**
     * Fraction absorbed.
     */
    ABSORPTIVITY(): number;
    /**
     * Infrared emissivity of the panel surface.
     */
    EMISSIVITY(): number;
    /**
     * True when absorbed energy is re-radiated instantaneously (no thermal
     * lag). False means the consumer must model thermal inertia.
     */
    INSTANTANEOUS_RERADIATION(): boolean;
    /**
     * Panel drag coefficient, when the model is used for aerodynamic forces.
     */
    DRAG_COEFFICIENT(): number;
    /**
     * Material name, for traceability back to a materials table.
     */
    MATERIAL_NAME(): string | null;
    MATERIAL_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Pressure center relative to the spacecraft center of mass, XYZ in
     * BODY_FRAME, metres. Exactly three finite values when present. Absent
     * means the triangle centroid if the vertices are supplied, otherwise
     * unknown. A zero moment arm must be stated explicitly.
     */
    PRESSURE_CENTER_M(index: number): number | null;
    pressureCenterMLength(): number;
    pressureCenterMArray(): Float64Array | null;
    /**
     * One triangle of the physical surface mesh. Nine finite values, XYZ
     * per vertex, in BODY_FRAME relative to the center of mass, metres.
     * Winding follows the right-hand rule about the outward normal. If
     * supplied, geometry must agree with AREA_M2 and NORMAL_X/Y/Z. Absent
     * for a plate described only by its area, normal and pressure center.
     */
    TRIANGLE_VERTICES_M(index: number): number | null;
    triangleVerticesMLength(): number;
    triangleVerticesMArray(): Float64Array | null;
    /**
     * Signed aerodynamic lift coefficient, dimensionless, per projected area.
     * Positive lift points away from the outward normal in the plane normal
     * to the relative velocity. Zero means no lift. Default zero.
     */
    LIFT_COEFFICIENT(): number;
    /**
     * Extension of a deployable panel, 0 (stowed) to 1 (fully deployed). The
     * area exposed to drag and radiation pressure is AREA_M2 times this.
     * Default 1: a panel that states nothing is at its full size. Applies
     * wherever EXTENSION_SCHEDULE is absent.
     */
    EXTENSION_FRACTION(): number;
    /**
     * Times of EXTENSION_SCHEDULE, elapsed seconds from PNL.EPOCH, strictly
     * increasing. Absent for a panel whose extension does not change.
     */
    EXTENSION_EPOCHS_S(index: number): number | null;
    extensionEpochsSLength(): number;
    extensionEpochsSArray(): Float64Array | null;
    /**
     * Extension fraction, 0 to 1, at each of EXTENSION_EPOCHS_S and of the same
     * length. Linear between two entries; the first holds before the schedule
     * and the last after it.
     */
    EXTENSION_SCHEDULE(index: number): number | null;
    extensionScheduleLength(): number;
    extensionScheduleArray(): Float64Array | null;
    static startPNLPanel(builder: flatbuffers.Builder): void;
    static addPanelId(builder: flatbuffers.Builder, PANEL_IDOffset: flatbuffers.Offset): void;
    static addAreaM2(builder: flatbuffers.Builder, AREA_M2: number): void;
    static addNormalX(builder: flatbuffers.Builder, NORMAL_X: number): void;
    static addNormalY(builder: flatbuffers.Builder, NORMAL_Y: number): void;
    static addNormalZ(builder: flatbuffers.Builder, NORMAL_Z: number): void;
    static addTrackingMode(builder: flatbuffers.Builder, TRACKING_MODE: pnlTrackingMode): void;
    static addSpecularReflectivity(builder: flatbuffers.Builder, SPECULAR_REFLECTIVITY: number): void;
    static addDiffuseReflectivity(builder: flatbuffers.Builder, DIFFUSE_REFLECTIVITY: number): void;
    static addAbsorptivity(builder: flatbuffers.Builder, ABSORPTIVITY: number): void;
    static addEmissivity(builder: flatbuffers.Builder, EMISSIVITY: number): void;
    static addInstantaneousReradiation(builder: flatbuffers.Builder, INSTANTANEOUS_RERADIATION: boolean): void;
    static addDragCoefficient(builder: flatbuffers.Builder, DRAG_COEFFICIENT: number): void;
    static addMaterialName(builder: flatbuffers.Builder, MATERIAL_NAMEOffset: flatbuffers.Offset): void;
    static addPressureCenterM(builder: flatbuffers.Builder, PRESSURE_CENTER_MOffset: flatbuffers.Offset): void;
    static createPressureCenterMVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createPressureCenterMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startPressureCenterMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addTriangleVerticesM(builder: flatbuffers.Builder, TRIANGLE_VERTICES_MOffset: flatbuffers.Offset): void;
    static createTriangleVerticesMVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createTriangleVerticesMVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startTriangleVerticesMVector(builder: flatbuffers.Builder, numElems: number): void;
    static addLiftCoefficient(builder: flatbuffers.Builder, LIFT_COEFFICIENT: number): void;
    static addExtensionFraction(builder: flatbuffers.Builder, EXTENSION_FRACTION: number): void;
    static addExtensionEpochsS(builder: flatbuffers.Builder, EXTENSION_EPOCHS_SOffset: flatbuffers.Offset): void;
    static createExtensionEpochsSVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createExtensionEpochsSVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startExtensionEpochsSVector(builder: flatbuffers.Builder, numElems: number): void;
    static addExtensionSchedule(builder: flatbuffers.Builder, EXTENSION_SCHEDULEOffset: flatbuffers.Offset): void;
    static createExtensionScheduleVector(builder: flatbuffers.Builder, data: number[] | Float64Array): flatbuffers.Offset;
    /**
     * @deprecated This Uint8Array overload will be removed in the future.
     */
    static createExtensionScheduleVector(builder: flatbuffers.Builder, data: number[] | Uint8Array): flatbuffers.Offset;
    static startExtensionScheduleVector(builder: flatbuffers.Builder, numElems: number): void;
    static endPNLPanel(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPNLPanel(builder: flatbuffers.Builder, PANEL_IDOffset: flatbuffers.Offset, AREA_M2: number, NORMAL_X: number, NORMAL_Y: number, NORMAL_Z: number, TRACKING_MODE: pnlTrackingMode, SPECULAR_REFLECTIVITY: number, DIFFUSE_REFLECTIVITY: number, ABSORPTIVITY: number, EMISSIVITY: number, INSTANTANEOUS_RERADIATION: boolean, DRAG_COEFFICIENT: number, MATERIAL_NAMEOffset: flatbuffers.Offset, PRESSURE_CENTER_MOffset: flatbuffers.Offset, TRIANGLE_VERTICES_MOffset: flatbuffers.Offset, LIFT_COEFFICIENT: number, EXTENSION_FRACTION: number, EXTENSION_EPOCHS_SOffset: flatbuffers.Offset, EXTENSION_SCHEDULEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): PNLPanelT;
    unpackTo(_o: PNLPanelT): void;
}
export declare class PNLPanelT implements flatbuffers.IGeneratedObject {
    PANEL_ID: string | Uint8Array | null;
    AREA_M2: number;
    NORMAL_X: number;
    NORMAL_Y: number;
    NORMAL_Z: number;
    TRACKING_MODE: pnlTrackingMode;
    SPECULAR_REFLECTIVITY: number;
    DIFFUSE_REFLECTIVITY: number;
    ABSORPTIVITY: number;
    EMISSIVITY: number;
    INSTANTANEOUS_RERADIATION: boolean;
    DRAG_COEFFICIENT: number;
    MATERIAL_NAME: string | Uint8Array | null;
    PRESSURE_CENTER_M: (number)[];
    TRIANGLE_VERTICES_M: (number)[];
    LIFT_COEFFICIENT: number;
    EXTENSION_FRACTION: number;
    EXTENSION_EPOCHS_S: (number)[];
    EXTENSION_SCHEDULE: (number)[];
    constructor(PANEL_ID?: string | Uint8Array | null, AREA_M2?: number, NORMAL_X?: number, NORMAL_Y?: number, NORMAL_Z?: number, TRACKING_MODE?: pnlTrackingMode, SPECULAR_REFLECTIVITY?: number, DIFFUSE_REFLECTIVITY?: number, ABSORPTIVITY?: number, EMISSIVITY?: number, INSTANTANEOUS_RERADIATION?: boolean, DRAG_COEFFICIENT?: number, MATERIAL_NAME?: string | Uint8Array | null, PRESSURE_CENTER_M?: (number)[], TRIANGLE_VERTICES_M?: (number)[], LIFT_COEFFICIENT?: number, EXTENSION_FRACTION?: number, EXTENSION_EPOCHS_S?: (number)[], EXTENSION_SCHEDULE?: (number)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PNLPanel.d.ts.map