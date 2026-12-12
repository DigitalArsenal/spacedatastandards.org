import * as flatbuffers from 'flatbuffers';
import { SCNBodyDisplay, SCNBodyDisplayT } from './SCNBodyDisplay.js';
import { scnToggle } from './scnToggle.js';
/**
 * A scenario's display of the solar system and the globe: what the scenario
 * shows while it is the open one. A switch left UNSET, a number left NaN and a
 * string left null keep the application's default.
 */
export declare class SCNSceneSettings implements flatbuffers.IUnpackableObject<SCNSceneSettingsT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SCNSceneSettings;
    static getRootAsSCNSceneSettings(bb: flatbuffers.ByteBuffer, obj?: SCNSceneSettings): SCNSceneSettings;
    static getSizePrefixedRootAsSCNSceneSettings(bb: flatbuffers.ByteBuffer, obj?: SCNSceneSettings): SCNSceneSettings;
    /**
     * The planets, moons and Sun are drawn while not the centered body.
     */
    SHOW_BODIES(): scnToggle;
    /**
     * The largest numbered asteroids are drawn.
     */
    SHOW_ASTEROIDS(): scnToggle;
    /**
     * The rest of the numbered asteroids are drawn.
     */
    SHOW_MORE_ASTEROIDS(): scnToggle;
    /**
     * The largest absolute magnitude H of the rest that is drawn.
     */
    ASTEROID_H_MAX(): number;
    /**
     * The orbit-class families of the rest that are drawn: the application's
     * family ids.
     */
    ASTEROID_FAMILIES(index: number): string;
    ASTEROID_FAMILIES(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    asteroidFamiliesLength(): number;
    /**
     * Every body's orbit, unless SCNBodyDisplay.SHOW_ORBIT says otherwise.
     */
    SHOW_ORBITS(): scnToggle;
    /**
     * Every body's name, unless SCNBodyDisplay.SHOW_LABEL says otherwise.
     */
    SHOW_LABELS(): scnToggle;
    /**
     * Camera altitude, km, below which every body's orbit is hidden, unless
     * SCNBodyDisplay.ORBIT_HIDE_KM says otherwise; 0 never hides them.
     */
    ORBIT_HIDE_KM(): number;
    /**
     * The Earth's reference grid: the application's grid type id, or "off".
     */
    GRID_TYPE(): string | null;
    GRID_TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The grid's fixed detail in the grid type's own unit; NaN follows the
     * camera.
     */
    GRID_RESOLUTION(): number;
    /**
     * A click on the globe picks a grid cell.
     */
    GRID_SELECTABLE(): scnToggle;
    /**
     * The Milky Way is drawn.
     */
    MILKY_WAY(): scnToggle;
    /**
     * The astronomical references drawn, by the application's reference id.
     */
    REFERENCES_SHOWN(index: number): string;
    REFERENCES_SHOWN(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    referencesShownLength(): number;
    /**
     * The astronomical references hidden, by the application's reference id.
     */
    REFERENCES_HIDDEN(index: number): string;
    REFERENCES_HIDDEN(index: number, optionalEncoding: flatbuffers.Encoding): string | Uint8Array;
    referencesHiddenLength(): number;
    /**
     * Earth-fixed longitude, degrees, of the first edge of the radiation belts'
     * cutaway.
     */
    CUTAWAY_LONGITUDE_DEG(): number;
    /**
     * Each body whose display differs from these settings.
     */
    BODIES(index: number, obj?: SCNBodyDisplay): SCNBodyDisplay | null;
    bodiesLength(): number;
    /**
     * Camera distance from the centered body's center, in multiples of its
     * largest radius, below which every body's orbit is hidden, unless
     * SCNBodyDisplay.ORBIT_HIDE_RADII says otherwise; the orbits fade in between
     * 0.8 and 1.2 times that distance; 0 never hides them. Read before
     * ORBIT_HIDE_KM when both are set.
     */
    ORBIT_HIDE_RADII(): number;
    /**
     * Minimum fraction of one orbital period visible in the viewport for a
     * planetary orbit to be drawn. The range is 0 to 1. Zero disables this
     * scene-wide threshold and NaN keeps the application's default.
     */
    ORBIT_MINIMUM_VISIBLE_FRACTION(): number;
    static startSCNSceneSettings(builder: flatbuffers.Builder): void;
    static addShowBodies(builder: flatbuffers.Builder, SHOW_BODIES: scnToggle): void;
    static addShowAsteroids(builder: flatbuffers.Builder, SHOW_ASTEROIDS: scnToggle): void;
    static addShowMoreAsteroids(builder: flatbuffers.Builder, SHOW_MORE_ASTEROIDS: scnToggle): void;
    static addAsteroidHMax(builder: flatbuffers.Builder, ASTEROID_H_MAX: number): void;
    static addAsteroidFamilies(builder: flatbuffers.Builder, ASTEROID_FAMILIESOffset: flatbuffers.Offset): void;
    static createAsteroidFamiliesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startAsteroidFamiliesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addShowOrbits(builder: flatbuffers.Builder, SHOW_ORBITS: scnToggle): void;
    static addShowLabels(builder: flatbuffers.Builder, SHOW_LABELS: scnToggle): void;
    static addOrbitHideKm(builder: flatbuffers.Builder, ORBIT_HIDE_KM: number): void;
    static addGridType(builder: flatbuffers.Builder, GRID_TYPEOffset: flatbuffers.Offset): void;
    static addGridResolution(builder: flatbuffers.Builder, GRID_RESOLUTION: number): void;
    static addGridSelectable(builder: flatbuffers.Builder, GRID_SELECTABLE: scnToggle): void;
    static addMilkyWay(builder: flatbuffers.Builder, MILKY_WAY: scnToggle): void;
    static addReferencesShown(builder: flatbuffers.Builder, REFERENCES_SHOWNOffset: flatbuffers.Offset): void;
    static createReferencesShownVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReferencesShownVector(builder: flatbuffers.Builder, numElems: number): void;
    static addReferencesHidden(builder: flatbuffers.Builder, REFERENCES_HIDDENOffset: flatbuffers.Offset): void;
    static createReferencesHiddenVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startReferencesHiddenVector(builder: flatbuffers.Builder, numElems: number): void;
    static addCutawayLongitudeDeg(builder: flatbuffers.Builder, CUTAWAY_LONGITUDE_DEG: number): void;
    static addBodies(builder: flatbuffers.Builder, BODIESOffset: flatbuffers.Offset): void;
    static createBodiesVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startBodiesVector(builder: flatbuffers.Builder, numElems: number): void;
    static addOrbitHideRadii(builder: flatbuffers.Builder, ORBIT_HIDE_RADII: number): void;
    static addOrbitMinimumVisibleFraction(builder: flatbuffers.Builder, ORBIT_MINIMUM_VISIBLE_FRACTION: number): void;
    static endSCNSceneSettings(builder: flatbuffers.Builder): flatbuffers.Offset;
    static createSCNSceneSettings(builder: flatbuffers.Builder, SHOW_BODIES: scnToggle, SHOW_ASTEROIDS: scnToggle, SHOW_MORE_ASTEROIDS: scnToggle, ASTEROID_H_MAX: number, ASTEROID_FAMILIESOffset: flatbuffers.Offset, SHOW_ORBITS: scnToggle, SHOW_LABELS: scnToggle, ORBIT_HIDE_KM: number, GRID_TYPEOffset: flatbuffers.Offset, GRID_RESOLUTION: number, GRID_SELECTABLE: scnToggle, MILKY_WAY: scnToggle, REFERENCES_SHOWNOffset: flatbuffers.Offset, REFERENCES_HIDDENOffset: flatbuffers.Offset, CUTAWAY_LONGITUDE_DEG: number, BODIESOffset: flatbuffers.Offset, ORBIT_HIDE_RADII: number, ORBIT_MINIMUM_VISIBLE_FRACTION: number): flatbuffers.Offset;
    unpack(): SCNSceneSettingsT;
    unpackTo(_o: SCNSceneSettingsT): void;
}
export declare class SCNSceneSettingsT implements flatbuffers.IGeneratedObject {
    SHOW_BODIES: scnToggle;
    SHOW_ASTEROIDS: scnToggle;
    SHOW_MORE_ASTEROIDS: scnToggle;
    ASTEROID_H_MAX: number;
    ASTEROID_FAMILIES: (string)[];
    SHOW_ORBITS: scnToggle;
    SHOW_LABELS: scnToggle;
    ORBIT_HIDE_KM: number;
    GRID_TYPE: string | Uint8Array | null;
    GRID_RESOLUTION: number;
    GRID_SELECTABLE: scnToggle;
    MILKY_WAY: scnToggle;
    REFERENCES_SHOWN: (string)[];
    REFERENCES_HIDDEN: (string)[];
    CUTAWAY_LONGITUDE_DEG: number;
    BODIES: (SCNBodyDisplayT)[];
    ORBIT_HIDE_RADII: number;
    ORBIT_MINIMUM_VISIBLE_FRACTION: number;
    constructor(SHOW_BODIES?: scnToggle, SHOW_ASTEROIDS?: scnToggle, SHOW_MORE_ASTEROIDS?: scnToggle, ASTEROID_H_MAX?: number, ASTEROID_FAMILIES?: (string)[], SHOW_ORBITS?: scnToggle, SHOW_LABELS?: scnToggle, ORBIT_HIDE_KM?: number, GRID_TYPE?: string | Uint8Array | null, GRID_RESOLUTION?: number, GRID_SELECTABLE?: scnToggle, MILKY_WAY?: scnToggle, REFERENCES_SHOWN?: (string)[], REFERENCES_HIDDEN?: (string)[], CUTAWAY_LONGITUDE_DEG?: number, BODIES?: (SCNBodyDisplayT)[], ORBIT_HIDE_RADII?: number, ORBIT_MINIMUM_VISIBLE_FRACTION?: number);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SCNSceneSettings.d.ts.map