import * as flatbuffers from 'flatbuffers';
/**
 * Mechanical mating interface declared on a stage or structural adapter.
 * 3D socket transforms live on $VAM.ATTACH_SOCKETS; this table carries mating compatibility and load limits.
 */
export declare class ROCAttachInterface implements flatbuffers.IUnpackableObject<ROCAttachInterfaceT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ROCAttachInterface;
    static getRootAsROCAttachInterface(bb: flatbuffers.ByteBuffer, obj?: ROCAttachInterface): ROCAttachInterface;
    static getSizePrefixedRootAsROCAttachInterface(bb: flatbuffers.ByteBuffer, obj?: ROCAttachInterface): ROCAttachInterface;
    /**
     * Stable socket identifier matching VAMAttachSocket.SOCKET_ID (e.g. "top", "bottom", "radial_0").
     */
    NODE_ID(): string;
    NODE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    /**
     * Mating interface outer diameter, m. NaN: not stated.
     */
    DIAMETER_M(): number;
    /**
     * Interface family (e.g. "PAF_1194", "INTERSTAGE_3.66M", "RADIAL_STRAP_ON", "IDSS_REV_F").
     */
    INTERFACE_CLASS(): string | null;
    INTERFACE_CLASS(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Rated axial compressive/tensile load limit, N. NaN: not stated.
     */
    MAX_AXIAL_LOAD_N(): number;
    /**
     * Rated bending moment limit, N*m. NaN: not stated.
     */
    MAX_BENDING_MOMENT_NM(): number;
    /**
     * True when this interface includes a separation decoupler mechanism.
     */
    IS_DECOUPLER(): boolean;
    /**
     * Separation impulse imparted on decouple, N*s. NaN: not stated.
     */
    SEPARATION_IMPULSE_NS(): number;
    static startROCAttachInterface(builder: flatbuffers.Builder): void;
    static addNodeId(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset): void;
    static addDiameterM(builder: flatbuffers.Builder, DIAMETER_M: number): void;
    static addInterfaceClass(builder: flatbuffers.Builder, INTERFACE_CLASSOffset: flatbuffers.Offset): void;
    static addMaxAxialLoadN(builder: flatbuffers.Builder, MAX_AXIAL_LOAD_N: number): void;
    static addMaxBendingMomentNm(builder: flatbuffers.Builder, MAX_BENDING_MOMENT_NM: number): void;
    static addIsDecoupler(builder: flatbuffers.Builder, IS_DECOUPLER: boolean): void;
    static addSeparationImpulseNs(builder: flatbuffers.Builder, SEPARATION_IMPULSE_NS: number): void;
    static endROCAttachInterface(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createROCAttachInterface(builder: flatbuffers.Builder, NODE_IDOffset: flatbuffers.Offset, DIAMETER_M: number, INTERFACE_CLASSOffset: flatbuffers.Offset, MAX_AXIAL_LOAD_N: number, MAX_BENDING_MOMENT_NM: number, IS_DECOUPLER: boolean, SEPARATION_IMPULSE_NS: number): flatbuffers.Offset;
    unpack(): ROCAttachInterfaceT;
    unpackTo(_o: ROCAttachInterfaceT): void;
}
export declare class ROCAttachInterfaceT implements flatbuffers.IGeneratedObject {
    NODE_ID: string | Uint8Array | null;
    DIAMETER_M: number;
    INTERFACE_CLASS: string | Uint8Array | null;
    MAX_AXIAL_LOAD_N: number;
    MAX_BENDING_MOMENT_NM: number;
    IS_DECOUPLER: boolean;
    SEPARATION_IMPULSE_NS: number;
    constructor(NODE_ID?: string | Uint8Array | null, DIAMETER_M?: number, INTERFACE_CLASS?: string | Uint8Array | null, MAX_AXIAL_LOAD_N?: number, MAX_BENDING_MOMENT_NM?: number, IS_DECOUPLER?: boolean, SEPARATION_IMPULSE_NS?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ROCAttachInterface.d.ts.map