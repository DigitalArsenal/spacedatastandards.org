import * as flatbuffers from 'flatbuffers';
/**
 * One Gaussian of a mixture that states heavier tails than the covariance
 * alone (CVR MIXTURE_COMPONENTS).
 */
export declare class CVRMixtureComponent implements flatbuffers.IUnpackableObject<CVRMixtureComponentT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): CVRMixtureComponent;
    static getRootAsCVRMixtureComponent(bb: flatbuffers.ByteBuffer, obj?: CVRMixtureComponent): CVRMixtureComponent;
    static getSizePrefixedRootAsCVRMixtureComponent(bb: flatbuffers.ByteBuffer, obj?: CVRMixtureComponent): CVRMixtureComponent;
    /**
     * The component's share of the probability, dimensionless: above 0, at most
     * 1. The weights of one mixture sum to 1.
     */
    WEIGHT(): number;
    /**
     * Factor on the covariance for this component, dimensionless, above 0. It
     * multiplies variances, as SCALE_FACTOR does, not sigmas.
     */
    SCALE(): number;
    static startCVRMixtureComponent(builder: flatbuffers.Builder): void;
    static addWeight(builder: flatbuffers.Builder, WEIGHT: number): void;
    static addScale(builder: flatbuffers.Builder, SCALE: number): void;
    static endCVRMixtureComponent(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createCVRMixtureComponent(builder: flatbuffers.Builder, WEIGHT: number, SCALE: number): flatbuffers.Offset;
    unpack(): CVRMixtureComponentT;
    unpackTo(_o: CVRMixtureComponentT): void;
}
export declare class CVRMixtureComponentT implements flatbuffers.IGeneratedObject {
    WEIGHT: number;
    SCALE: number;
    constructor(WEIGHT?: number, SCALE?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=CVRMixtureComponent.d.ts.map