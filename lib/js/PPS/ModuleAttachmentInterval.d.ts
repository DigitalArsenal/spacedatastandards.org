import * as flatbuffers from 'flatbuffers';
import { CompositeAttachmentState } from './CompositeAttachmentState.js';
/**
 * Whether one pair of modules was joined, from one time to another, by one source.
 */
export declare class ModuleAttachmentInterval implements flatbuffers.IUnpackableObject<ModuleAttachmentIntervalT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ModuleAttachmentInterval;
    static getRootAsModuleAttachmentInterval(bb: flatbuffers.ByteBuffer, obj?: ModuleAttachmentInterval): ModuleAttachmentInterval;
    static getSizePrefixedRootAsModuleAttachmentInterval(bb: flatbuffers.ByteBuffer, obj?: ModuleAttachmentInterval): ModuleAttachmentInterval;
    /**
     * MODULE_ID of the module that carries the other
     */
    PARENT_MODULE_ID(): string | null;
    PARENT_MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * MODULE_ID of the module that is carried
     */
    CHILD_MODULE_ID(): string | null;
    CHILD_MODULE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Whether they are joined
     */
    STATE(): CompositeAttachmentState;
    /**
     * Start of the interval (ISO 8601 UTC)
     */
    VALID_FROM(): string | null;
    VALID_FROM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * End of the interval (ISO 8601 UTC). Absent while it lasts
     */
    VALID_TO(): string | null;
    VALID_TO(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Who states it
     */
    SOURCE(): string | null;
    SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    static startModuleAttachmentInterval(builder: flatbuffers.Builder): void;
    static addParentModuleId(builder: flatbuffers.Builder, PARENT_MODULE_IDOffset: flatbuffers.Offset): void;
    static addChildModuleId(builder: flatbuffers.Builder, CHILD_MODULE_IDOffset: flatbuffers.Offset): void;
    static addState(builder: flatbuffers.Builder, STATE: CompositeAttachmentState): void;
    static addValidFrom(builder: flatbuffers.Builder, VALID_FROMOffset: flatbuffers.Offset): void;
    static addValidTo(builder: flatbuffers.Builder, VALID_TOOffset: flatbuffers.Offset): void;
    static addSource(builder: flatbuffers.Builder, SOURCEOffset: flatbuffers.Offset): void;
    static endModuleAttachmentInterval(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createModuleAttachmentInterval(builder: flatbuffers.Builder, PARENT_MODULE_IDOffset: flatbuffers.Offset, CHILD_MODULE_IDOffset: flatbuffers.Offset, STATE: CompositeAttachmentState, VALID_FROMOffset: flatbuffers.Offset, VALID_TOOffset: flatbuffers.Offset, SOURCEOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): ModuleAttachmentIntervalT;
    unpackTo(_o: ModuleAttachmentIntervalT): void;
}
export declare class ModuleAttachmentIntervalT implements flatbuffers.IGeneratedObject {
    PARENT_MODULE_ID: string | Uint8Array | null;
    CHILD_MODULE_ID: string | Uint8Array | null;
    STATE: CompositeAttachmentState;
    VALID_FROM: string | Uint8Array | null;
    VALID_TO: string | Uint8Array | null;
    SOURCE: string | Uint8Array | null;
    constructor(PARENT_MODULE_ID?: string | Uint8Array | null, CHILD_MODULE_ID?: string | Uint8Array | null, STATE?: CompositeAttachmentState, VALID_FROM?: string | Uint8Array | null, VALID_TO?: string | Uint8Array | null, SOURCE?: string | Uint8Array | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ModuleAttachmentInterval.d.ts.map