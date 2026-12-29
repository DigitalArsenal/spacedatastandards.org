import * as flatbuffers from 'flatbuffers';
import { PVN, PVNT } from './PVN.js';
import { ROCAeroPolarPoint, ROCAeroPolarPointT } from './ROCAeroPolarPoint.js';
import { ROCFigureSource, ROCFigureSourceT } from './ROCFigureSource.js';
import { VASActionGroup, VASActionGroupT } from './VASActionGroup.js';
import { VASMassProperties, VASMassPropertiesT } from './VASMassProperties.js';
import { VASPart, VASPartT } from './VASPart.js';
import { VASStageGroup, VASStageGroupT } from './VASStageGroup.js';
import { VASStructuralSummary, VASStructuralSummaryT } from './VASStructuralSummary.js';
import { vasAssemblyKind } from './vasAssemblyKind.js';
/**
 * Vehicle Assembly Specification ($VAS)
 */
export declare class VAS implements flatbuffers.IUnpackableObject<VAST> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAS;
    static getRootAsVAS(bb: flatbuffers.ByteBuffer, obj?: VAS): VAS;
    static getSizePrefixedRootAsVAS(bb: flatbuffers.ByteBuffer, obj?: VAS): VAS;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique assembly identifier.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Human-readable vehicle or outpost name.
     */
    NAME(): string;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * SemVer or revision string for this assembly.
     */
    VERSION(): string | null;
    VERSION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ASSEMBLY_KIND(): vasAssemblyKind;
    DESCRIPTION(): string | null;
    DESCRIPTION(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Real-world vehicle preset name if derived from a flown vehicle (e.g. "Falcon 9 Block 5").
     */
    PRESET_VEHICLE_NAME(): string | null;
    PRESET_VEHICLE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Selected launch complex or target site ($SIT.ID).
     */
    TARGET_SITE_ID(): string | null;
    TARGET_SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Ordered list of parts forming the assembly DAG.
     */
    PARTS(index: number, obj?: VASPart): VASPart | null;
    partsLength(): number;
    /**
     * Ordered staging sequence.
     */
    STAGE_GROUPS(index: number, obj?: VASStageGroup): VASStageGroup | null;
    stageGroupsLength(): number;
    /**
     * Flight-key action bindings.
     */
    ACTION_GROUPS(index: number, obj?: VASActionGroup): VASActionGroup | null;
    actionGroupsLength(): number;
    /**
     * Compiled mass, inertia, and delta-v rollup.
     */
    MASS_PROPERTIES(obj?: VASMassProperties): VASMassProperties | null;
    /**
     * Compiled aero stability and structural margin rollup.
     */
    STRUCTURAL_SUMMARY(obj?: VASStructuralSummary): VASStructuralSummary | null;
    /**
     * Compiled aerodynamic polar table across Mach/AoA regimes.
     */
    AERO_POLAR(index: number, obj?: ROCAeroPolarPoint): ROCAeroPolarPoint | null;
    aeroPolarLength(): number;
    /**
     * CIDv1 of the baked runtime $VAM composite asset, if generated.
     */
    COMPILED_VAM_CID(): string | null;
    COMPILED_VAM_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * CIDv1 of the compiled $ROC rocket configuration, if generated.
     */
    COMPILED_ROC_CID(): string | null;
    COMPILED_ROC_CID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $EPM.ORGANIZATION_ID or author key fingerprint of the builder.
     */
    AUTHOR_EPM_ID(): string | null;
    AUTHOR_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * RFC 3339 UTC creation and modification timestamps.
     */
    CREATED_AT(): string | null;
    CREATED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    UPDATED_AT(): string | null;
    UPDATED_AT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Explicit list of any assumed or derived figures carried by parts in this assembly.
     */
    ASSUMPTIONS(index: number): string;
    ASSUMPTIONS(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    assumptionsLength(): number;
    /**
     * Supporting citations for assembly-level figures.
     */
    FIGURE_SOURCES(index: number, obj?: ROCFigureSource): ROCFigureSource | null;
    figureSourcesLength(): number;
    PROVENANCE(obj?: PVN): PVN | null;
    static startVAS(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addVersion(builder: flatbuffers.Builder, VERSIONOffset: flatbuffers.Offset): void;
    static addAssemblyKind(builder: flatbuffers.Builder, ASSEMBLY_KIND: vasAssemblyKind): void;
    static addDescription(builder: flatbuffers.Builder, DESCRIPTIONOffset: flatbuffers.Offset): void;
    static addPresetVehicleName(builder: flatbuffers.Builder, PRESET_VEHICLE_NAMEOffset: flatbuffers.Offset): void;
    static addTargetSiteId(builder: flatbuffers.Builder, TARGET_SITE_IDOffset: flatbuffers.Offset): void;
    static addParts(builder: flatbuffers.Builder, PARTSOffset: flatbuffers.Offset): void;
    static createPartsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPartsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStageGroups(builder: flatbuffers.Builder, STAGE_GROUPSOffset: flatbuffers.Offset): void;
    static createStageGroupsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStageGroupsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addActionGroups(builder: flatbuffers.Builder, ACTION_GROUPSOffset: flatbuffers.Offset): void;
    static createActionGroupsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startActionGroupsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMassProperties(builder: flatbuffers.Builder, MASS_PROPERTIESOffset: flatbuffers.Offset): void;
    static addStructuralSummary(builder: flatbuffers.Builder, STRUCTURAL_SUMMARYOffset: flatbuffers.Offset): void;
    static addAeroPolar(builder: flatbuffers.Builder, AERO_POLAROffset: flatbuffers.Offset): void;
    static createAeroPolarVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAeroPolarVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCompiledVamCid(builder: flatbuffers.Builder, COMPILED_VAM_CIDOffset: flatbuffers.Offset): void;
    static addCompiledRocCid(builder: flatbuffers.Builder, COMPILED_ROC_CIDOffset: flatbuffers.Offset): void;
    static addAuthorEpmId(builder: flatbuffers.Builder, AUTHOR_EPM_IDOffset: flatbuffers.Offset): void;
    static addCreatedAt(builder: flatbuffers.Builder, CREATED_ATOffset: flatbuffers.Offset): void;
    static addUpdatedAt(builder: flatbuffers.Builder, UPDATED_ATOffset: flatbuffers.Offset): void;
    static addAssumptions(builder: flatbuffers.Builder, ASSUMPTIONSOffset: flatbuffers.Offset): void;
    static createAssumptionsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAssumptionsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addFigureSources(builder: flatbuffers.Builder, FIGURE_SOURCESOffset: flatbuffers.Offset): void;
    static createFigureSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFigureSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addProvenance(builder: flatbuffers.Builder, PROVENANCEOffset: flatbuffers.Offset): void;
    static endVAS(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishVASBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedVASBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): VAST;
    unpackTo(_o: VAST): void;
}
export declare class VAST implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    VERSION: string | Uint8Array | null;
    ASSEMBLY_KIND: vasAssemblyKind;
    DESCRIPTION: string | Uint8Array | null;
    PRESET_VEHICLE_NAME: string | Uint8Array | null;
    TARGET_SITE_ID: string | Uint8Array | null;
    PARTS: (VASPartT)[];
    STAGE_GROUPS: (VASStageGroupT)[];
    ACTION_GROUPS: (VASActionGroupT)[];
    MASS_PROPERTIES: VASMassPropertiesT | null;
    STRUCTURAL_SUMMARY: VASStructuralSummaryT | null;
    AERO_POLAR: (ROCAeroPolarPointT)[];
    COMPILED_VAM_CID: string | Uint8Array | null;
    COMPILED_ROC_CID: string | Uint8Array | null;
    AUTHOR_EPM_ID: string | Uint8Array | null;
    CREATED_AT: string | Uint8Array | null;
    UPDATED_AT: string | Uint8Array | null;
    ASSUMPTIONS: (string)[];
    FIGURE_SOURCES: (ROCFigureSourceT)[];
    PROVENANCE: PVNT | null;
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, VERSION?: string | Uint8Array | null, ASSEMBLY_KIND?: vasAssemblyKind, DESCRIPTION?: string | Uint8Array | null, PRESET_VEHICLE_NAME?: string | Uint8Array | null, TARGET_SITE_ID?: string | Uint8Array | null, PARTS?: (VASPartT)[], STAGE_GROUPS?: (VASStageGroupT)[], ACTION_GROUPS?: (VASActionGroupT)[], MASS_PROPERTIES?: VASMassPropertiesT | null, STRUCTURAL_SUMMARY?: VASStructuralSummaryT | null, AERO_POLAR?: (ROCAeroPolarPointT)[], COMPILED_VAM_CID?: string | Uint8Array | null, COMPILED_ROC_CID?: string | Uint8Array | null, AUTHOR_EPM_ID?: string | Uint8Array | null, CREATED_AT?: string | Uint8Array | null, UPDATED_AT?: string | Uint8Array | null, ASSUMPTIONS?: (string)[], FIGURE_SOURCES?: (ROCFigureSourceT)[], PROVENANCE?: PVNT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAS.d.ts.map