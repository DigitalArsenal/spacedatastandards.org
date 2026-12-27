import * as flatbuffers from 'flatbuffers';
/**
 * One module of a spacecraft made of several.
 */
export declare class CompositeModule implements flatbuffers.IUnpackableObject<CompositeModuleT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CompositeModule;
    static getRootAsCompositeModule(bb: flatbuffers.ByteBuffer, obj?: CompositeModule): CompositeModule;
    static getSizePrefixedRootAsCompositeModule(bb: flatbuffers.ByteBuffer, obj?: CompositeModule): CompositeModule;
    /**
     * Identifier of the module, unique in the record
     */
    MODULE_ID(): string | null;
    MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Name of the module
     */
    MODULE_NAME(): string | null;
    MODULE_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * What it does in the stack, as the source names it
     */
    ROLE(): string | null;
    ROLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Agency that provides it
     */
    AGENCY(): string | null;
    AGENCY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * $EPM of the organization that built it
     */
    BUILDER_EPM_ID(): string | null;
    BUILDER_EPM_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * MODULE_ID of the module it is mounted on at launch. Absent on the root of the stack
     */
    PARENT_MODULE_ID(): string | null;
    PARENT_MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startCompositeModule(builder: flatbuffers.Builder): void;
    static addModuleId(builder: flatbuffers.Builder, MODULE_IDOffset: flatbuffers.Offset): void;
    static addModuleName(builder: flatbuffers.Builder, MODULE_NAMEOffset: flatbuffers.Offset): void;
    static addRole(builder: flatbuffers.Builder, ROLEOffset: flatbuffers.Offset): void;
    static addAgency(builder: flatbuffers.Builder, AGENCYOffset: flatbuffers.Offset): void;
    static addBuilderEpmId(builder: flatbuffers.Builder, BUILDER_EPM_IDOffset: flatbuffers.Offset): void;
    static addParentModuleId(builder: flatbuffers.Builder, PARENT_MODULE_IDOffset: flatbuffers.Offset): void;
    static endCompositeModule(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCompositeModule(builder: flatbuffers.Builder, MODULE_IDOffset: flatbuffers.Offset, MODULE_NAMEOffset: flatbuffers.Offset, ROLEOffset: flatbuffers.Offset, AGENCYOffset: flatbuffers.Offset, BUILDER_EPM_IDOffset: flatbuffers.Offset, PARENT_MODULE_IDOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): CompositeModuleT;
    unpackTo(_o: CompositeModuleT): void;
}
export declare class CompositeModuleT implements flatbuffers.IGeneratedObject {
    MODULE_ID: string | Uint8Array | null;
    MODULE_NAME: string | Uint8Array | null;
    ROLE: string | Uint8Array | null;
    AGENCY: string | Uint8Array | null;
    BUILDER_EPM_ID: string | Uint8Array | null;
    PARENT_MODULE_ID: string | Uint8Array | null;
    constructor(MODULE_ID?: string | Uint8Array | null, MODULE_NAME?: string | Uint8Array | null, ROLE?: string | Uint8Array | null, AGENCY?: string | Uint8Array | null, BUILDER_EPM_ID?: string | Uint8Array | null, PARENT_MODULE_ID?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CompositeModule.d.ts.map