import * as flatbuffers from 'flatbuffers';
import { VASQuaternion, VASQuaternionT } from './VASQuaternion.js';
import { VASVector3, VASVector3T } from './VASVector3.js';
import { vasSymmetryMode } from './vasSymmetryMode.js';
/**
 * One placed real-hardware part instance in the assembly tree.
 */
export declare class VASPart implements flatbuffers.IUnpackableObject<VASPartT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VASPart;
    static getRootAsVASPart(bb: flatbuffers.ByteBuffer, obj?: VASPart): VASPart;
    static getSizePrefixedRootAsVASPart(bb: flatbuffers.ByteBuffer, obj?: VASPart): VASPart;
    /**
     * Unique part instance identifier within this $VAS.
     */
    PART_INSTANCE_ID(): string;
    PART_INSTANCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable part label (e.g. "Merlin 1D Cluster (9x)").
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Canonical SDS code of the catalog part record (e.g. "ROC", "SPC", "BUS", "PLD").
     */
    SOURCE_STANDARD(): string | null;
    SOURCE_STANDARD(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Catalog record identifier within SOURCE_STANDARD.
     */
    SOURCE_ID(): string | null;
    SOURCE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CIDv1 of the exact signed catalog record on SDN.
     */
    SOURCE_CID(): string | null;
    SOURCE_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional CIDv1 of the part's $VAM 3D visual asset manifest.
     */
    VAM_CID(): string | null;
    VAM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * PART_INSTANCE_ID of the parent part; empty for the root part.
     */
    PARENT_PART_ID(): string | null;
    PARENT_PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Named attach socket ID on the parent part.
     */
    PARENT_ATTACH_NODE_ID(): string | null;
    PARENT_ATTACH_NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Named attach socket ID on this child part.
     */
    CHILD_ATTACH_NODE_ID(): string | null;
    CHILD_ATTACH_NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Symmetry replication mode and copy count (1 = single instance).
     */
    SYMMETRY_MODE(): vasSymmetryMode;
    SYMMETRY_COUNT(): number;
    /**
     * Local transform in parent frame (or assembly root frame), m and unit quaternion.
     */
    LOCAL_POSITION_M(obj?: VASVector3): VASVector3 | null;
    LOCAL_ROTATION(obj?: VASQuaternion): VASQuaternion | null;
    /**
     * Optional outer diameter / length override for opt-in real-alloy parametric tanks, m.
     */
    DIAMETER_OVERRIDE_M(): number;
    LENGTH_OVERRIDE_M(): number;
    /**
     * Propellant fill fraction [0, 1] at ignition; NaN for non-propellant parts.
     */
    PROPELLANT_FILL_FRACTION(): number;
    /**
     * True when propellant may crossfeed across this part's attach node.
     */
    FUEL_CROSSFEED(): boolean;
    /**
     * Staging group index (0 = liftoff stage); -1 when not staged.
     */
    STAGE_GROUP_INDEX(): number;
    /**
     * Optional RGBA paint tint (0xRRGGBBAA); 0 leaves default hardware PBR albedo.
     */
    PAINT_COLOR_RGBA(): number;
    /**
     * True only for opt-in Parametric Structural real-alloy tanks/fairings (Owner D1).
     */
    IS_PARAMETRIC_ALLOY(): boolean;
    /**
     * Real aerospace alloy designation (e.g. "Al-Li 2195", "304L Stainless", "CFRP").
     */
    ALLOY_NAME(): string | null;
    ALLOY_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Resolved per-instance dry and propellant mass, kg. NaN until compiled.
     */
    DRY_MASS_KG(): number;
    PROPELLANT_MASS_KG(): number;
    static startVASPart(builder: flatbuffers.Builder): void;
    static addPartInstanceId(builder: flatbuffers.Builder, PART_INSTANCE_IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addSourceStandard(builder: flatbuffers.Builder, SOURCE_STANDARDOffset: flatbuffers.Offset): void;
    static addSourceId(builder: flatbuffers.Builder, SOURCE_IDOffset: flatbuffers.Offset): void;
    static addSourceCid(builder: flatbuffers.Builder, SOURCE_CIDOffset: flatbuffers.Offset): void;
    static addVamCid(builder: flatbuffers.Builder, VAM_CIDOffset: flatbuffers.Offset): void;
    static addParentPartId(builder: flatbuffers.Builder, PARENT_PART_IDOffset: flatbuffers.Offset): void;
    static addParentAttachNodeId(builder: flatbuffers.Builder, PARENT_ATTACH_NODE_IDOffset: flatbuffers.Offset): void;
    static addChildAttachNodeId(builder: flatbuffers.Builder, CHILD_ATTACH_NODE_IDOffset: flatbuffers.Offset): void;
    static addSymmetryMode(builder: flatbuffers.Builder, SYMMETRY_MODE: vasSymmetryMode): void;
    static addSymmetryCount(builder: flatbuffers.Builder, SYMMETRY_COUNT: number): void;
    static addLocalPositionM(builder: flatbuffers.Builder, LOCAL_POSITION_MOffset: flatbuffers.Offset): void;
    static addLocalRotation(builder: flatbuffers.Builder, LOCAL_ROTATIONOffset: flatbuffers.Offset): void;
    static addDiameterOverrideM(builder: flatbuffers.Builder, DIAMETER_OVERRIDE_M: number): void;
    static addLengthOverrideM(builder: flatbuffers.Builder, LENGTH_OVERRIDE_M: number): void;
    static addPropellantFillFraction(builder: flatbuffers.Builder, PROPELLANT_FILL_FRACTION: number): void;
    static addFuelCrossfeed(builder: flatbuffers.Builder, FUEL_CROSSFEED: boolean): void;
    static addStageGroupIndex(builder: flatbuffers.Builder, STAGE_GROUP_INDEX: number): void;
    static addPaintColorRgba(builder: flatbuffers.Builder, PAINT_COLOR_RGBA: number): void;
    static addIsParametricAlloy(builder: flatbuffers.Builder, IS_PARAMETRIC_ALLOY: boolean): void;
    static addAlloyName(builder: flatbuffers.Builder, ALLOY_NAMEOffset: flatbuffers.Offset): void;
    static addDryMassKg(builder: flatbuffers.Builder, DRY_MASS_KG: number): void;
    static addPropellantMassKg(builder: flatbuffers.Builder, PROPELLANT_MASS_KG: number): void;
    static endVASPart(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): VASPartT;
    unpackTo(_o: VASPartT): void;
}
export declare class VASPartT implements flatbuffers.IGeneratedObject {
    PART_INSTANCE_ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    SOURCE_STANDARD: string | Uint8Array | null;
    SOURCE_ID: string | Uint8Array | null;
    SOURCE_CID: string | Uint8Array | null;
    VAM_CID: string | Uint8Array | null;
    PARENT_PART_ID: string | Uint8Array | null;
    PARENT_ATTACH_NODE_ID: string | Uint8Array | null;
    CHILD_ATTACH_NODE_ID: string | Uint8Array | null;
    SYMMETRY_MODE: vasSymmetryMode;
    SYMMETRY_COUNT: number;
    LOCAL_POSITION_M: VASVector3T | null;
    LOCAL_ROTATION: VASQuaternionT | null;
    DIAMETER_OVERRIDE_M: number;
    LENGTH_OVERRIDE_M: number;
    PROPELLANT_FILL_FRACTION: number;
    FUEL_CROSSFEED: boolean;
    STAGE_GROUP_INDEX: number;
    PAINT_COLOR_RGBA: number;
    IS_PARAMETRIC_ALLOY: boolean;
    ALLOY_NAME: string | Uint8Array | null;
    DRY_MASS_KG: number;
    PROPELLANT_MASS_KG: number;
    constructor(PART_INSTANCE_ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, SOURCE_STANDARD?: string | Uint8Array | null, SOURCE_ID?: string | Uint8Array | null, SOURCE_CID?: string | Uint8Array | null, VAM_CID?: string | Uint8Array | null, PARENT_PART_ID?: string | Uint8Array | null, PARENT_ATTACH_NODE_ID?: string | Uint8Array | null, CHILD_ATTACH_NODE_ID?: string | Uint8Array | null, SYMMETRY_MODE?: vasSymmetryMode, SYMMETRY_COUNT?: number, LOCAL_POSITION_M?: VASVector3T | null, LOCAL_ROTATION?: VASQuaternionT | null, DIAMETER_OVERRIDE_M?: number, LENGTH_OVERRIDE_M?: number, PROPELLANT_FILL_FRACTION?: number, FUEL_CROSSFEED?: boolean, STAGE_GROUP_INDEX?: number, PAINT_COLOR_RGBA?: number, IS_PARAMETRIC_ALLOY?: boolean, ALLOY_NAME?: string | Uint8Array | null, DRY_MASS_KG?: number, PROPELLANT_MASS_KG?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VASPart.d.ts.map