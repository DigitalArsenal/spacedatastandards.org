import * as flatbuffers from 'flatbuffers';
import { gncBindingLanguage } from './gncBindingLanguage.js';
import { gncBindingRole } from './gncBindingRole.js';
export declare class GNCBinding implements flatbuffers.IUnpackableObject<GNCBindingT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): GNCBinding;
    static getRootAsGNCBinding(bb: flatbuffers.ByteBuffer, obj?: GNCBinding): GNCBinding;
    static getSizePrefixedRootAsGNCBinding(bb: flatbuffers.ByteBuffer, obj?: GNCBinding): GNCBinding;
    /**
     * Stable, nonempty identifier unique within the spacecraft.
     */
    BINDING_ID(): string | null;
    BINDING_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    ROLE(): gncBindingRole;
    ENABLED(): boolean;
    LANGUAGE(): gncBindingLanguage;
    /**
     * Logical PATH of the supplied $FIL containing the source. No host
     * filesystem access or permission to execute is implied by this reference.
     */
    SOURCE_PATH(): string | null;
    SOURCE_PATH(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The named function in that source. Multiple assignments may share a file.
     */
    FUNCTION_NAME(): string | null;
    FUNCTION_NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Zero evaluates physical loads at every dynamics evaluation and ON_STEP
     * at every completed step. A positive N samples loads at step 0 and every
     * Nth accepted step, holding each result until the next sample. ON_STEP
     * runs at positive multiples of N. ON_START and ON_COMPLETE require zero.
     */
    SAMPLE_EVERY_STEPS(): number;
    static startGNCBinding(builder: flatbuffers.Builder): void;
    static addBindingId(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset): void;
    static addRole(builder: flatbuffers.Builder, ROLE: gncBindingRole): void;
    static addEnabled(builder: flatbuffers.Builder, ENABLED: boolean): void;
    static addLanguage(builder: flatbuffers.Builder, LANGUAGE: gncBindingLanguage): void;
    static addSourcePath(builder: flatbuffers.Builder, SOURCE_PATHOffset: flatbuffers.Offset): void;
    static addFunctionName(builder: flatbuffers.Builder, FUNCTION_NAMEOffset: flatbuffers.Offset): void;
    static addSampleEverySteps(builder: flatbuffers.Builder, SAMPLE_EVERY_STEPS: number): void;
    static endGNCBinding(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createGNCBinding(builder: flatbuffers.Builder, BINDING_IDOffset: flatbuffers.Offset, ROLE: gncBindingRole, ENABLED: boolean, LANGUAGE: gncBindingLanguage, SOURCE_PATHOffset: flatbuffers.Offset, FUNCTION_NAMEOffset: flatbuffers.Offset, SAMPLE_EVERY_STEPS: number): flatbuffers.Offset;
    unpack(): GNCBindingT;
    unpackTo(_o: GNCBindingT): void;
}
export declare class GNCBindingT implements flatbuffers.IGeneratedObject {
    BINDING_ID: string | Uint8Array | null;
    ROLE: gncBindingRole;
    ENABLED: boolean;
    LANGUAGE: gncBindingLanguage;
    SOURCE_PATH: string | Uint8Array | null;
    FUNCTION_NAME: string | Uint8Array | null;
    SAMPLE_EVERY_STEPS: number;
    constructor(BINDING_ID?: string | Uint8Array | null, ROLE?: gncBindingRole, ENABLED?: boolean, LANGUAGE?: gncBindingLanguage, SOURCE_PATH?: string | Uint8Array | null, FUNCTION_NAME?: string | Uint8Array | null, SAMPLE_EVERY_STEPS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=GNCBinding.d.ts.map