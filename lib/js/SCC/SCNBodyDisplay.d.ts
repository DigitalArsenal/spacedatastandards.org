import * as flatbuffers from 'flatbuffers';
import { scnToggle } from './scnToggle.js';
/**
 * One body's display in a scenario, by its NAIF ID. A switch left UNSET, a
 * number left NaN and a string left null keep the application's default.
 */
export declare class SCNBodyDisplay implements flatbuffers.IUnpackableObject<SCNBodyDisplayT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCNBodyDisplay;
    static getRootAsSCNBodyDisplay(bb: flatbuffers.ByteBuffer, obj?: SCNBodyDisplay): SCNBodyDisplay;
    static getSizePrefixedRootAsSCNBodyDisplay(bb: flatbuffers.ByteBuffer, obj?: SCNBodyDisplay): SCNBodyDisplay;
    /**
     * NAIF ID of the body (10 the Sun, 399 the Earth, 301 the Moon).
     */
    NAIF_ID(): number;
    /**
     * The body is drawn (OFF hides it).
     */
    SHOW(): scnToggle;
    /**
     * The body's orbit is drawn.
     */
    SHOW_ORBIT(): scnToggle;
    /**
     * The body's name is drawn.
     */
    SHOW_LABEL(): scnToggle;
    /**
     * Camera altitude above the centered body's surface, km, below which the
     * body's orbit is hidden; 0 never hides it.
     */
    ORBIT_HIDE_KM(): number;
    /**
     * The camera and the body's satellites use the body's inertial frame (ON)
     * or its body-fixed frame (OFF) while it is the centered body.
     */
    INERTIAL_FRAME(): scnToggle;
    /**
     * The body's terrain relief while it is the centered body.
     */
    TERRAIN(): scnToggle;
    /**
     * The body's reflective water while it is the centered body.
     */
    WATER(): scnToggle;
    /**
     * The body's Sun lighting while it is the centered body.
     */
    LIGHTING(): scnToggle;
    /**
     * The body's coordinate grid: the application's grid system id, or "off".
     */
    GRID_SYSTEM(): string | null;
    GRID_SYSTEM(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The grid's coordinate labels.
     */
    GRID_LABELS(): scnToggle;
    /**
     * The grid lines' opacity, 0 to 1.
     */
    GRID_OPACITY(): number;
    /**
     * The grid labels' opacity, 0 to 1.
     */
    GRID_LABEL_OPACITY(): number;
    /**
     * The grid lines' color, #rrggbb.
     */
    GRID_COLOR(): string | null;
    GRID_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The grid labels' color, #rrggbb.
     */
    GRID_LABEL_COLOR(): string | null;
    GRID_LABEL_COLOR(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The grid labels' coordinate format: the application's id (decimal degrees,
     * degrees and minutes, degrees minutes and seconds).
     */
    GRID_COORDINATES(): string | null;
    GRID_COORDINATES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The body's own axes are drawn.
     */
    SHOW_AXES(): scnToggle;
    /**
     * The frame the axes are drawn in: the application's frame id.
     */
    AXES_FRAME(): string | null;
    AXES_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The axes' length, in body radii.
     */
    AXES_LENGTH_RADII(): number;
    /**
     * The axes end in arrowheads.
     */
    AXES_ARROWS(): scnToggle;
    /**
     * The axes' width, a multiple of the default.
     */
    AXES_THICKNESS(): number;
    /**
     * The frame the body's celestial planes are drawn in: the application's
     * frame id.
     */
    PLANE_FRAME(): string | null;
    PLANE_FRAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The XY, XZ and YZ planes of that frame are drawn.
     */
    PLANE_XY(): scnToggle;
    PLANE_XZ(): scnToggle;
    PLANE_YZ(): scnToggle;
    /**
     * How the planes are drawn: the application's style id.
     */
    PLANE_STYLE(): string | null;
    PLANE_STYLE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The planes' opacity, 0 to 1.
     */
    PLANE_OPACITY(): number;
    /**
     * The planes' size, in body radii; infinity draws them without a bound.
     */
    PLANE_SIZE_RADII(): number;
    /**
     * Camera distance from the centered body's center, in multiples of its
     * largest radius, below which the body's orbit is hidden; the orbit fades in
     * between 0.8 and 1.2 times that distance; 0 never hides it. Read before
     * ORBIT_HIDE_KM when both are set.
     */
    ORBIT_HIDE_RADII(): number;
    /**
     * The body's artificial satellites that the scenario does not hold, the
     * rest of the application's catalog, are drawn. This switch never hides the
     * scenario's own references.
     */
    SHOW_ARTIFICIAL_SATELLITES(): scnToggle;
    static startSCNBodyDisplay(builder: flatbuffers.Builder): void;
    static addNaifId(builder: flatbuffers.Builder, NAIF_ID: number): void;
    static addShow(builder: flatbuffers.Builder, SHOW: scnToggle): void;
    static addShowOrbit(builder: flatbuffers.Builder, SHOW_ORBIT: scnToggle): void;
    static addShowLabel(builder: flatbuffers.Builder, SHOW_LABEL: scnToggle): void;
    static addOrbitHideKm(builder: flatbuffers.Builder, ORBIT_HIDE_KM: number): void;
    static addInertialFrame(builder: flatbuffers.Builder, INERTIAL_FRAME: scnToggle): void;
    static addTerrain(builder: flatbuffers.Builder, TERRAIN: scnToggle): void;
    static addWater(builder: flatbuffers.Builder, WATER: scnToggle): void;
    static addLighting(builder: flatbuffers.Builder, LIGHTING: scnToggle): void;
    static addGridSystem(builder: flatbuffers.Builder, GRID_SYSTEMOffset: flatbuffers.Offset): void;
    static addGridLabels(builder: flatbuffers.Builder, GRID_LABELS: scnToggle): void;
    static addGridOpacity(builder: flatbuffers.Builder, GRID_OPACITY: number): void;
    static addGridLabelOpacity(builder: flatbuffers.Builder, GRID_LABEL_OPACITY: number): void;
    static addGridColor(builder: flatbuffers.Builder, GRID_COLOROffset: flatbuffers.Offset): void;
    static addGridLabelColor(builder: flatbuffers.Builder, GRID_LABEL_COLOROffset: flatbuffers.Offset): void;
    static addGridCoordinates(builder: flatbuffers.Builder, GRID_COORDINATESOffset: flatbuffers.Offset): void;
    static addShowAxes(builder: flatbuffers.Builder, SHOW_AXES: scnToggle): void;
    static addAxesFrame(builder: flatbuffers.Builder, AXES_FRAMEOffset: flatbuffers.Offset): void;
    static addAxesLengthRadii(builder: flatbuffers.Builder, AXES_LENGTH_RADII: number): void;
    static addAxesArrows(builder: flatbuffers.Builder, AXES_ARROWS: scnToggle): void;
    static addAxesThickness(builder: flatbuffers.Builder, AXES_THICKNESS: number): void;
    static addPlaneFrame(builder: flatbuffers.Builder, PLANE_FRAMEOffset: flatbuffers.Offset): void;
    static addPlaneXy(builder: flatbuffers.Builder, PLANE_XY: scnToggle): void;
    static addPlaneXz(builder: flatbuffers.Builder, PLANE_XZ: scnToggle): void;
    static addPlaneYz(builder: flatbuffers.Builder, PLANE_YZ: scnToggle): void;
    static addPlaneStyle(builder: flatbuffers.Builder, PLANE_STYLEOffset: flatbuffers.Offset): void;
    static addPlaneOpacity(builder: flatbuffers.Builder, PLANE_OPACITY: number): void;
    static addPlaneSizeRadii(builder: flatbuffers.Builder, PLANE_SIZE_RADII: number): void;
    static addOrbitHideRadii(builder: flatbuffers.Builder, ORBIT_HIDE_RADII: number): void;
    static addShowArtificialSatellites(builder: flatbuffers.Builder, SHOW_ARTIFICIAL_SATELLITES: scnToggle): void;
    static endSCNBodyDisplay(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSCNBodyDisplay(builder: flatbuffers.Builder, NAIF_ID: number, SHOW: scnToggle, SHOW_ORBIT: scnToggle, SHOW_LABEL: scnToggle, ORBIT_HIDE_KM: number, INERTIAL_FRAME: scnToggle, TERRAIN: scnToggle, WATER: scnToggle, LIGHTING: scnToggle, GRID_SYSTEMOffset: flatbuffers.Offset, GRID_LABELS: scnToggle, GRID_OPACITY: number, GRID_LABEL_OPACITY: number, GRID_COLOROffset: flatbuffers.Offset, GRID_LABEL_COLOROffset: flatbuffers.Offset, GRID_COORDINATESOffset: flatbuffers.Offset, SHOW_AXES: scnToggle, AXES_FRAMEOffset: flatbuffers.Offset, AXES_LENGTH_RADII: number, AXES_ARROWS: scnToggle, AXES_THICKNESS: number, PLANE_FRAMEOffset: flatbuffers.Offset, PLANE_XY: scnToggle, PLANE_XZ: scnToggle, PLANE_YZ: scnToggle, PLANE_STYLEOffset: flatbuffers.Offset, PLANE_OPACITY: number, PLANE_SIZE_RADII: number, ORBIT_HIDE_RADII: number, SHOW_ARTIFICIAL_SATELLITES: scnToggle): flatbuffers.Offset;
    unpack(): SCNBodyDisplayT;
    unpackTo(_o: SCNBodyDisplayT): void;
}
export declare class SCNBodyDisplayT implements flatbuffers.IGeneratedObject {
    NAIF_ID: number;
    SHOW: scnToggle;
    SHOW_ORBIT: scnToggle;
    SHOW_LABEL: scnToggle;
    ORBIT_HIDE_KM: number;
    INERTIAL_FRAME: scnToggle;
    TERRAIN: scnToggle;
    WATER: scnToggle;
    LIGHTING: scnToggle;
    GRID_SYSTEM: string | Uint8Array | null;
    GRID_LABELS: scnToggle;
    GRID_OPACITY: number;
    GRID_LABEL_OPACITY: number;
    GRID_COLOR: string | Uint8Array | null;
    GRID_LABEL_COLOR: string | Uint8Array | null;
    GRID_COORDINATES: string | Uint8Array | null;
    SHOW_AXES: scnToggle;
    AXES_FRAME: string | Uint8Array | null;
    AXES_LENGTH_RADII: number;
    AXES_ARROWS: scnToggle;
    AXES_THICKNESS: number;
    PLANE_FRAME: string | Uint8Array | null;
    PLANE_XY: scnToggle;
    PLANE_XZ: scnToggle;
    PLANE_YZ: scnToggle;
    PLANE_STYLE: string | Uint8Array | null;
    PLANE_OPACITY: number;
    PLANE_SIZE_RADII: number;
    ORBIT_HIDE_RADII: number;
    SHOW_ARTIFICIAL_SATELLITES: scnToggle;
    constructor(NAIF_ID?: number, SHOW?: scnToggle, SHOW_ORBIT?: scnToggle, SHOW_LABEL?: scnToggle, ORBIT_HIDE_KM?: number, INERTIAL_FRAME?: scnToggle, TERRAIN?: scnToggle, WATER?: scnToggle, LIGHTING?: scnToggle, GRID_SYSTEM?: string | Uint8Array | null, GRID_LABELS?: scnToggle, GRID_OPACITY?: number, GRID_LABEL_OPACITY?: number, GRID_COLOR?: string | Uint8Array | null, GRID_LABEL_COLOR?: string | Uint8Array | null, GRID_COORDINATES?: string | Uint8Array | null, SHOW_AXES?: scnToggle, AXES_FRAME?: string | Uint8Array | null, AXES_LENGTH_RADII?: number, AXES_ARROWS?: scnToggle, AXES_THICKNESS?: number, PLANE_FRAME?: string | Uint8Array | null, PLANE_XY?: scnToggle, PLANE_XZ?: scnToggle, PLANE_YZ?: scnToggle, PLANE_STYLE?: string | Uint8Array | null, PLANE_OPACITY?: number, PLANE_SIZE_RADII?: number, ORBIT_HIDE_RADII?: number, SHOW_ARTIFICIAL_SATELLITES?: scnToggle);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNBodyDisplay.d.ts.map