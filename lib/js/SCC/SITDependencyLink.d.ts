import * as flatbuffers from 'flatbuffers';
import { sitDependencyKind } from './sitDependencyKind.js';
/**
 * Directed operational dependency from this site onto another infrastructure site.
 */
export declare class SITDependencyLink implements flatbuffers.IUnpackableObject<SITDependencyLinkT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SITDependencyLink;
    static getRootAsSITDependencyLink(bb: flatbuffers.ByteBuffer, obj?: SITDependencyLink): SITDependencyLink;
    static getSizePrefixedRootAsSITDependencyLink(bb: flatbuffers.ByteBuffer, obj?: SITDependencyLink): SITDependencyLink;
    /**
     * Canonical site identifier ($SIT.ID) of the upstream provider facility.
     */
    PROVIDER_SITE_ID(): string | null;
    PROVIDER_SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Functional link class.
     */
    DEPENDENCY_KIND(): sitDependencyKind;
    /**
     * Minimum required electrical power from this provider in kW (NaN when not power-bound).
     */
    MIN_POWER_KW(): number;
    /**
     * True when losing this provider disables or degrades primary operations.
     */
    REQUIRED_FOR_OPS(): boolean;
    static startSITDependencyLink(builder: flatbuffers.Builder): void;
    static addProviderSiteId(builder: flatbuffers.Builder, PROVIDER_SITE_IDOffset: flatbuffers.Offset): void;
    static addDependencyKind(builder: flatbuffers.Builder, DEPENDENCY_KIND: sitDependencyKind): void;
    static addMinPowerKw(builder: flatbuffers.Builder, MIN_POWER_KW: number): void;
    static addRequiredForOps(builder: flatbuffers.Builder, REQUIRED_FOR_OPS: boolean): void;
    static endSITDependencyLink(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSITDependencyLink(builder: flatbuffers.Builder, PROVIDER_SITE_IDOffset: flatbuffers.Offset, DEPENDENCY_KIND: sitDependencyKind, MIN_POWER_KW: number, REQUIRED_FOR_OPS: boolean): flatbuffers.Offset;
    unpack(): SITDependencyLinkT;
    unpackTo(_o: SITDependencyLinkT): void;
}
export declare class SITDependencyLinkT implements flatbuffers.IGeneratedObject {
    PROVIDER_SITE_ID: string | Uint8Array | null;
    DEPENDENCY_KIND: sitDependencyKind;
    MIN_POWER_KW: number;
    REQUIRED_FOR_OPS: boolean;
    constructor(PROVIDER_SITE_ID?: string | Uint8Array | null, DEPENDENCY_KIND?: sitDependencyKind, MIN_POWER_KW?: number, REQUIRED_FOR_OPS?: boolean);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SITDependencyLink.d.ts.map