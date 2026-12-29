import * as flatbuffers from 'flatbuffers';
import { ROCEquipmentBay, ROCEquipmentBayT } from './ROCEquipmentBay.js';
import { ROCFigureSource, ROCFigureSourceT } from './ROCFigureSource.js';
import { ROCLaunchEscapeSystem, ROCLaunchEscapeSystemT } from './ROCLaunchEscapeSystem.js';
import { STAGE, STAGET } from './STAGE.js';
import { SUSTAINER, SUSTAINERT } from './SUSTAINER.js';
/**
 * Rocket Configuration
 */
export declare class ROC implements flatbuffers.IUnpackableObject<ROCT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): ROC;
    static getRootAsROC(bb: flatbuffers.ByteBuffer, obj?: ROC): ROC;
    static getSizePrefixedRootAsROC(bb: flatbuffers.ByteBuffer, obj?: ROC): ROC;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Rocket Name
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Rocket Family
     */
    FAMILY(): string | null;
    FAMILY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Rocket Variant
     */
    VARIANT(): string | null;
    VARIANT(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Stages in the Rocket
     */
    STAGES(index: number, obj?: STAGE): STAGE | null;
    stagesLength(): number;
    /**
     * Sustainers in the Rocket
     */
    SUSTAINERS(index: number, obj?: SUSTAINER): SUSTAINER | null;
    sustainersLength(): number;
    /**
     * True when a source states that the vehicle is rated to carry people.
     * False: not rated, or not stated.
     */
    HUMAN_RATED(): boolean;
    /**
     * The system that carries the crew away from a failing vehicle. It is not
     * one of STAGES. Absent: none, or not stated.
     */
    LAUNCH_ESCAPE_SYSTEM(obj?: ROCLaunchEscapeSystem): ROCLaunchEscapeSystem | null;
    /**
     * The bay that carries the vehicle's avionics and guidance. Absent: not stated.
     */
    EQUIPMENT_BAY(obj?: ROCEquipmentBay): ROCEquipmentBay | null;
    /**
     * Published launch or vehicle unit cost, USD. NaN: not stated.
     */
    UNIT_COST_USD(): number;
    /**
     * Calendar year of UNIT_COST_USD. -1: not stated.
     */
    COST_YEAR(): number;
    /**
     * Sources supporting top-level ROC figures (including UNIT_COST_USD).
     */
    FIGURE_SOURCES(index: number, obj?: ROCFigureSource): ROCFigureSource | null;
    figureSourcesLength(): number;
    static startROC(builder: flatbuffers.Builder): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addFamily(builder: flatbuffers.Builder, FAMILYOffset: flatbuffers.Offset): void;
    static addVariant(builder: flatbuffers.Builder, VARIANTOffset: flatbuffers.Offset): void;
    static addStages(builder: flatbuffers.Builder, STAGESOffset: flatbuffers.Offset): void;
    static createStagesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStagesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSustainers(builder: flatbuffers.Builder, SUSTAINERSOffset: flatbuffers.Offset): void;
    static createSustainersVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSustainersVector(builder: flatbuffers.Builder, numElems: number): void;
    static addHumanRated(builder: flatbuffers.Builder, HUMAN_RATED: boolean): void;
    static addLaunchEscapeSystem(builder: flatbuffers.Builder, LAUNCH_ESCAPE_SYSTEMOffset: flatbuffers.Offset): void;
    static addEquipmentBay(builder: flatbuffers.Builder, EQUIPMENT_BAYOffset: flatbuffers.Offset): void;
    static addUnitCostUsd(builder: flatbuffers.Builder, UNIT_COST_USD: number): void;
    static addCostYear(builder: flatbuffers.Builder, COST_YEAR: number): void;
    static addFigureSources(builder: flatbuffers.Builder, FIGURE_SOURCESOffset: flatbuffers.Offset): void;
    static createFigureSourcesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startFigureSourcesVector(builder: flatbuffers.Builder, numElems: number): void;
    static endROC(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishROCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedROCBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): ROCT;
    unpackTo(_o: ROCT): void;
}
export declare class ROCT implements flatbuffers.IGeneratedObject {
    NAME: string | Uint8Array | null;
    FAMILY: string | Uint8Array | null;
    VARIANT: string | Uint8Array | null;
    STAGES: (STAGET)[];
    SUSTAINERS: (SUSTAINERT)[];
    HUMAN_RATED: boolean;
    LAUNCH_ESCAPE_SYSTEM: ROCLaunchEscapeSystemT | null;
    EQUIPMENT_BAY: ROCEquipmentBayT | null;
    UNIT_COST_USD: number;
    COST_YEAR: number;
    FIGURE_SOURCES: (ROCFigureSourceT)[];
    constructor(NAME?: string | Uint8Array | null, FAMILY?: string | Uint8Array | null, VARIANT?: string | Uint8Array | null, STAGES?: (STAGET)[], SUSTAINERS?: (SUSTAINERT)[], HUMAN_RATED?: boolean, LAUNCH_ESCAPE_SYSTEM?: ROCLaunchEscapeSystemT | null, EQUIPMENT_BAY?: ROCEquipmentBayT | null, UNIT_COST_USD?: number, COST_YEAR?: number, FIGURE_SOURCES?: (ROCFigureSourceT)[]);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=ROC.d.ts.map