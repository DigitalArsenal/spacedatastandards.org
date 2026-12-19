import * as flatbuffers from 'flatbuffers';
import { spcDimensionBasis } from './spcDimensionBasis.js';
/**
 * Size. Axes keep the supplier's order.
 */
export declare class SPCGeometry implements flatbuffers.IUnpackableObject<SPCGeometryT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SPCGeometry;
    static getRootAsSPCGeometry(bb: flatbuffers.ByteBuffer, obj?: SPCGeometry): SPCGeometry;
    static getSizePrefixedRootAsSPCGeometry(bb: flatbuffers.ByteBuffer, obj?: SPCGeometry): SPCGeometry;
    DIMENSION_BASIS(): spcDimensionBasis;
    /**
     * Form factor in CubeSat units.
     */
    FORM_U(): number;
    X_MM(): number;
    Y_MM(): number;
    Z_MM(): number;
    /**
     * Deployed envelope.
     */
    DEPLOYED_X_MM(): number;
    DEPLOYED_Y_MM(): number;
    DEPLOYED_Z_MM(): number;
    /**
     * Payload bay: volume in CubeSat units and in litres are distinct, as is the box.
     */
    BAY_U(): number;
    BAY_L(): number;
    BAY_X_MM(): number;
    BAY_Y_MM(): number;
    BAY_Z_MM(): number;
    /**
     * Cylindrical parts.
     */
    DIAMETER_MM(): number;
    LENGTH_MM(): number;
    /**
     * Capacity of a deployer in CubeSat units.
     */
    DEPLOYER_CAPACITY_U(): number;
    static startSPCGeometry(builder: flatbuffers.Builder): void;
    static addDimensionBasis(builder: flatbuffers.Builder, DIMENSION_BASIS: spcDimensionBasis): void;
    static addFormU(builder: flatbuffers.Builder, FORM_U: number): void;
    static addXMm(builder: flatbuffers.Builder, X_MM: number): void;
    static addYMm(builder: flatbuffers.Builder, Y_MM: number): void;
    static addZMm(builder: flatbuffers.Builder, Z_MM: number): void;
    static addDeployedXMm(builder: flatbuffers.Builder, DEPLOYED_X_MM: number): void;
    static addDeployedYMm(builder: flatbuffers.Builder, DEPLOYED_Y_MM: number): void;
    static addDeployedZMm(builder: flatbuffers.Builder, DEPLOYED_Z_MM: number): void;
    static addBayU(builder: flatbuffers.Builder, BAY_U: number): void;
    static addBayL(builder: flatbuffers.Builder, BAY_L: number): void;
    static addBayXMm(builder: flatbuffers.Builder, BAY_X_MM: number): void;
    static addBayYMm(builder: flatbuffers.Builder, BAY_Y_MM: number): void;
    static addBayZMm(builder: flatbuffers.Builder, BAY_Z_MM: number): void;
    static addDiameterMm(builder: flatbuffers.Builder, DIAMETER_MM: number): void;
    static addLengthMm(builder: flatbuffers.Builder, LENGTH_MM: number): void;
    static addDeployerCapacityU(builder: flatbuffers.Builder, DEPLOYER_CAPACITY_U: number): void;
    static endSPCGeometry(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSPCGeometry(builder: flatbuffers.Builder, DIMENSION_BASIS: spcDimensionBasis, FORM_U: number, X_MM: number, Y_MM: number, Z_MM: number, DEPLOYED_X_MM: number, DEPLOYED_Y_MM: number, DEPLOYED_Z_MM: number, BAY_U: number, BAY_L: number, BAY_X_MM: number, BAY_Y_MM: number, BAY_Z_MM: number, DIAMETER_MM: number, LENGTH_MM: number, DEPLOYER_CAPACITY_U: number): flatbuffers.Offset;
    unpack(): SPCGeometryT;
    unpackTo(_o: SPCGeometryT): void;
}
export declare class SPCGeometryT implements flatbuffers.IGeneratedObject {
    DIMENSION_BASIS: spcDimensionBasis;
    FORM_U: number;
    X_MM: number;
    Y_MM: number;
    Z_MM: number;
    DEPLOYED_X_MM: number;
    DEPLOYED_Y_MM: number;
    DEPLOYED_Z_MM: number;
    BAY_U: number;
    BAY_L: number;
    BAY_X_MM: number;
    BAY_Y_MM: number;
    BAY_Z_MM: number;
    DIAMETER_MM: number;
    LENGTH_MM: number;
    DEPLOYER_CAPACITY_U: number;
    constructor(DIMENSION_BASIS?: spcDimensionBasis, FORM_U?: number, X_MM?: number, Y_MM?: number, Z_MM?: number, DEPLOYED_X_MM?: number, DEPLOYED_Y_MM?: number, DEPLOYED_Z_MM?: number, BAY_U?: number, BAY_L?: number, BAY_X_MM?: number, BAY_Y_MM?: number, BAY_Z_MM?: number, DIAMETER_MM?: number, LENGTH_MM?: number, DEPLOYER_CAPACITY_U?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SPCGeometry.d.ts.map