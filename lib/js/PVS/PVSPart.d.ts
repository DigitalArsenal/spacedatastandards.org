import * as flatbuffers from 'flatbuffers';
import { pvsPartKind } from './pvsPartKind.js';
import { pvsSide } from './pvsSide.js';
/**
 * One part of the vehicle that moves: a control surface, the gear or an arm.
 */
export declare class PVSPart implements flatbuffers.IUnpackableObject<PVSPartT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): PVSPart;
    static getRootAsPVSPart(bb: flatbuffers.ByteBuffer, obj?: PVSPart): PVSPart;
    static getSizePrefixedRootAsPVSPart(bb: flatbuffers.ByteBuffer, obj?: PVSPart): PVSPart;
    KIND(): pvsPartKind;
    SIDE(): pvsSide;
    /**
     * Number among the parts of the same KIND and SIDE, from 0, front to back.
     */
    INDEX(): number;
    /**
     * Deflection from neutral, rad. A surface hinged across the vehicle: trailing
     * edge down is positive, on either side; a slat: leading edge down. A rudder:
     * trailing edge left. A nozzle: exhaust turned down. A rocker or bogie:
     * front end up. A spoiler or speed brake: open. A turret: turned right. A
     * barrel: muzzle up.
     */
    ANGLE_RAD(): number;
    /**
     * How far a part that extends is out: 0 stowed to 1 out and locked.
     */
    EXTENSION(): number;
    static startPVSPart(builder: flatbuffers.Builder): void;
    static addKind(builder: flatbuffers.Builder, KIND: pvsPartKind): void;
    static addSide(builder: flatbuffers.Builder, SIDE: pvsSide): void;
    static addIndex(builder: flatbuffers.Builder, INDEX: number): void;
    static addAngleRad(builder: flatbuffers.Builder, ANGLE_RAD: number): void;
    static addExtension(builder: flatbuffers.Builder, EXTENSION: number): void;
    static endPVSPart(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createPVSPart(builder: flatbuffers.Builder, KIND: pvsPartKind, SIDE: pvsSide, INDEX: number, ANGLE_RAD: number, EXTENSION: number): flatbuffers.Offset;
    unpack(): PVSPartT;
    unpackTo(_o: PVSPartT): void;
}
export declare class PVSPartT implements flatbuffers.IGeneratedObject {
    KIND: pvsPartKind;
    SIDE: pvsSide;
    INDEX: number;
    ANGLE_RAD: number;
    EXTENSION: number;
    constructor(KIND?: pvsPartKind, SIDE?: pvsSide, INDEX?: number, ANGLE_RAD?: number, EXTENSION?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=PVSPart.d.ts.map