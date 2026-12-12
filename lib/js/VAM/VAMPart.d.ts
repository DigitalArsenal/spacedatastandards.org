import * as flatbuffers from 'flatbuffers';
import { VAMPlume, VAMPlumeT } from './VAMPlume.js';
import { visualAssetPartKind } from './visualAssetPartKind.js';
/**
 * One part of the vehicle a model draws: a stage, a booster, a fairing, a capsule. A part's mass and dimensions are not here:
 * they are physical properties, published as the part's own $OPP, which joins by ENTITY_ID, or by CAT_OBJECT_ID once the part is cataloged.
 */
export declare class VAMPart implements flatbuffers.IUnpackableObject<VAMPartT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): VAMPart;
    static getRootAsVAMPart(bb: flatbuffers.ByteBuffer, obj?: VAMPart): VAMPart;
    static getSizePrefixedRootAsVAMPart(bb: flatbuffers.ByteBuffer, obj?: VAMPart): VAMPart;
    /**
     * Identifier of the part, unique within this VAM. PARENT_PART_ID names a part by it.
     */
    ID(): string;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Name as the source states it, such as "Interim Cryogenic Propulsion Stage".
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    KIND(): visualAssetPartKind;
    /**
     * ID of the part this one hangs from. The root, the part that flies on (such as the capsule), hangs from none; a part
     * leaves its parent at SEPARATION_MILESTONE_ID and takes the parts that hang from it along.
     */
    PARENT_PART_ID(): string | null;
    PARENT_PART_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of the glTF node that draws the part, with its descendants that no other part names; the same in every variant of this VAM.
     */
    GLTF_NODE_NAME(): string | null;
    GLTF_NODE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * STAGE_NUMBER of the $ROC STAGE this part is. -1 when the part is no stage.
     */
    STAGE_NUMBER(): number;
    /**
     * $CAT OBJECT_ID (COSPAR international designator) of the part once cataloged, such as "2026-069A". Empty for a part never cataloged.
     */
    CAT_OBJECT_ID(): string | null;
    CAT_OBJECT_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stable entity key of the part, in the namespace of VAM.ENTITY_ID. The $OPP whose ENTITY_ID equals it carries the part's sourced mass and dimensions.
     */
    ENTITY_ID(): string | null;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ID of the $MLS milestone at which the part leaves its parent. Empty when it never does or no milestone is stated.
     */
    SEPARATION_MILESTONE_ID(): string | null;
    SEPARATION_MILESTONE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * ID of the $MLS milestone that makes this part visible in its deployed
     * configuration. Draw it from EPOCH inclusive until END_EPOCH exclusive
     * when stated, within its parent's availability and before separation.
     * Empty means no deployment restriction. A stated ID must resolve to
     * a timed milestone of this flight.
     */
    DEPLOYMENT_MILESTONE_ID(): string | null;
    DEPLOYMENT_MILESTONE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Optional visual exhaust anchors. Use a separate entry for each outlet
     * and each display interval. An absent or empty list draws no exhaust.
     */
    PLUMES(index: number, obj?: VAMPlume): VAMPlume | null;
    plumesLength(): number;
    static startVAMPart(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addKind(builder: flatbuffers.Builder, KIND: visualAssetPartKind): void;
    static addParentPartId(builder: flatbuffers.Builder, PARENT_PART_IDOffset: flatbuffers.Offset): void;
    static addGltfNodeName(builder: flatbuffers.Builder, GLTF_NODE_NAMEOffset: flatbuffers.Offset): void;
    static addStageNumber(builder: flatbuffers.Builder, STAGE_NUMBER: number): void;
    static addCatObjectId(builder: flatbuffers.Builder, CAT_OBJECT_IDOffset: flatbuffers.Offset): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addSeparationMilestoneId(builder: flatbuffers.Builder, SEPARATION_MILESTONE_IDOffset: flatbuffers.Offset): void;
    static addDeploymentMilestoneId(builder: flatbuffers.Builder, DEPLOYMENT_MILESTONE_IDOffset: flatbuffers.Offset): void;
    static addPlumes(builder: flatbuffers.Builder, PLUMESOffset: flatbuffers.Offset): void;
    static createPlumesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPlumesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endVAMPart(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createVAMPart(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset, NAMEOffset: flatbuffers.Offset, KIND: visualAssetPartKind, PARENT_PART_IDOffset: flatbuffers.Offset, GLTF_NODE_NAMEOffset: flatbuffers.Offset, STAGE_NUMBER: number, CAT_OBJECT_IDOffset: flatbuffers.Offset, ENTITY_IDOffset: flatbuffers.Offset, SEPARATION_MILESTONE_IDOffset: flatbuffers.Offset, DEPLOYMENT_MILESTONE_IDOffset: flatbuffers.Offset, PLUMESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): VAMPartT;
    unpackTo(_o: VAMPartT): void;
}
export declare class VAMPartT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    KIND: visualAssetPartKind;
    PARENT_PART_ID: string | Uint8Array | null;
    GLTF_NODE_NAME: string | Uint8Array | null;
    STAGE_NUMBER: number;
    CAT_OBJECT_ID: string | Uint8Array | null;
    ENTITY_ID: string | Uint8Array | null;
    SEPARATION_MILESTONE_ID: string | Uint8Array | null;
    DEPLOYMENT_MILESTONE_ID: string | Uint8Array | null;
    PLUMES: (VAMPlumeT)[];
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, KIND?: visualAssetPartKind, PARENT_PART_ID?: string | Uint8Array | null, GLTF_NODE_NAME?: string | Uint8Array | null, STAGE_NUMBER?: number, CAT_OBJECT_ID?: string | Uint8Array | null, ENTITY_ID?: string | Uint8Array | null, SEPARATION_MILESTONE_ID?: string | Uint8Array | null, DEPLOYMENT_MILESTONE_ID?: string | Uint8Array | null, PLUMES?: (VAMPlumeT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=VAMPart.d.ts.map