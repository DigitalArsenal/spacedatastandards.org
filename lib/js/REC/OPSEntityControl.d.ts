import * as flatbuffers from 'flatbuffers';
/**
 * Binding of a scenario entity or catalog object to a controlling faction and operator.
 */
export declare class OPSEntityControl implements flatbuffers.IUnpackableObject<OPSEntityControlT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): OPSEntityControl;
    static getRootAsOPSEntityControl(bb: flatbuffers.ByteBuffer, obj?: OPSEntityControl): OPSEntityControl;
    static getSizePrefixedRootAsOPSEntityControl(bb: flatbuffers.ByteBuffer, obj?: OPSEntityControl): OPSEntityControl;
    /**
     * Canonical entity identifier (e.g. scenario reference ID, site ID, or "NORAD:<id>").
     */
    ENTITY_ID(): string;
    ENTITY_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional NORAD catalog number (0 if non-catalog entity).
     */
    NORAD_CAT_ID(): number;
    /**
     * Controlling faction identifier ($OPS.FACTIONS[].FACTION_ID).
     */
    FACTION_ID(): string;
    FACTION_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Optional specific operator public key hex (empty = any OPERATOR/COMMANDER in FACTION_ID).
     */
    CONTROLLER_PUBKEY(): string | null;
    CONTROLLER_PUBKEY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Permitted command scopes (e.g. "MANEUVER", "SENSOR", "EW", "WEAPON", "SITE", "SCENARIO").
     */
    ALLOWED_SCOPES(index: number): string;
    ALLOWED_SCOPES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    allowedScopesLength(): number;
    static startOPSEntityControl(builder: flatbuffers.Builder): void;
    static addEntityId(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset): void;
    static addNoradCatId(builder: flatbuffers.Builder, NORAD_CAT_ID: number): void;
    static addFactionId(builder: flatbuffers.Builder, FACTION_IDOffset: flatbuffers.Offset): void;
    static addControllerPubkey(builder: flatbuffers.Builder, CONTROLLER_PUBKEYOffset: flatbuffers.Offset): void;
    static addAllowedScopes(builder: flatbuffers.Builder, ALLOWED_SCOPESOffset: flatbuffers.Offset): void;
    static createAllowedScopesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAllowedScopesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endOPSEntityControl(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createOPSEntityControl(builder: flatbuffers.Builder, ENTITY_IDOffset: flatbuffers.Offset, NORAD_CAT_ID: number, FACTION_IDOffset: flatbuffers.Offset, CONTROLLER_PUBKEYOffset: flatbuffers.Offset, ALLOWED_SCOPESOffset: flatbuffers.Offset): flatbuffers.Offset;
    unpack(): OPSEntityControlT;
    unpackTo(_o: OPSEntityControlT): void;
}
export declare class OPSEntityControlT implements flatbuffers.IGeneratedObject {
    ENTITY_ID: string | Uint8Array | null;
    NORAD_CAT_ID: number;
    FACTION_ID: string | Uint8Array | null;
    CONTROLLER_PUBKEY: string | Uint8Array | null;
    ALLOWED_SCOPES: (string)[];
    constructor(ENTITY_ID?: string | Uint8Array | null, NORAD_CAT_ID?: number, FACTION_ID?: string | Uint8Array | null, CONTROLLER_PUBKEY?: string | Uint8Array | null, ALLOWED_SCOPES?: (string)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=OPSEntityControl.d.ts.map