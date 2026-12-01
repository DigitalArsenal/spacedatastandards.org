import * as flatbuffers from 'flatbuffers';
import { SPW, SPWT } from './SPW.js';
import { mplDispersion, mplDispersionT } from './mplDispersion.js';
import { mplTrajectory, mplTrajectoryT } from './mplTrajectory.js';
/**
 * An uncontrolled reentry (PROBLEM Decay): an object with no planned burn
 * comes down by drag. The object's element sets ($OMM, its own GP history,
 * each published at or before CUTOFF) come with the request; when
 * DRAG_AREA_OVER_MASS_M2_KG is 0 the drag term is fitted from them. The
 * nominal is COAST, the caller's propagation of the newest set with that
 * drag term; the reentry window comes from dispersed decays (DISPERSION).
 * PLAN_EPOCH_MS is the time COAST's offsets count from.
 */
export declare class mplDecayRequest implements flatbuffers.IUnpackableObject<mplDecayRequestT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): mplDecayRequest;
    static getRootAsmplDecayRequest(bb: flatbuffers.ByteBuffer, obj?: mplDecayRequest): mplDecayRequest;
    static getSizePrefixedRootAsmplDecayRequest(bb: flatbuffers.ByteBuffer, obj?: mplDecayRequest): mplDecayRequest;
    /**
     * The caller's propagation of the object from its newest element set,
     * flown with the fitted (or stated) drag term: EarthFixed axes, offsets
     * from PLAN_EPOCH_MS, down to REENTRY_ALTITUDE_KM or as low as the
     * propagator goes (the rest is flown on from its last state). Absent:
     * the answer gives the fit and a nominal from the solver's own decay.
     */
    COAST(obj?: mplTrajectory): mplTrajectory | null;
    /**
     * The propagator and force model that made COAST. Required with COAST.
     */
    COAST_SOURCE(): string | null;
    COAST_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Drag coefficient times area over mass (m^2/kg) when known; 0 = fitted
     * from the element sets.
     */
    DRAG_AREA_OVER_MASS_M2_KG(): number;
    /**
     * Where DRAG_AREA_OVER_MASS_M2_KG comes from. Required when it is above 0.
     */
    DRAG_SOURCE(): string | null;
    DRAG_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Daily rows from the first element set's day through the reentry:
     * observed through CUTOFF, then forecast as issued by CUTOFF.
     */
    SPACE_WEATHER(index: number, obj?: SPW): SPW | null;
    spaceWeatherLength(): number;
    /**
     * Where SPACE_WEATHER comes from (observed and forecast products, and
     * when the forecast was issued). Required.
     */
    SPACE_WEATHER_SOURCE(): string | null;
    SPACE_WEATHER_SOURCE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * The latest time (UTC, ISO 8601) whose data the prediction uses: an
     * element set created after it is refused, and the space weather after
     * its day is a forecast. Empty = the newest element set's epoch.
     */
    CUTOFF(): string | null;
    CUTOFF(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Height above the WGS 84 ellipsoid (km) at which the reentry epoch is
     * stated (80 km: ESA's and the CCSDS reentry convention).
     */
    REENTRY_ALTITUDE_KM(): number;
    /**
     * Seconds between the ground track's points over each window.
     */
    GROUND_TRACK_STEP_S(): number;
    /**
     * The errors each dispersed decay draws (see mplDispersion): the
     * density's scale and altitude-varying part, the F10.7 and Ap forecast
     * factors (forecast days only), and the drag term (added to the fit's
     * own error); SAMPLES, SEED, CONFIDENCE_PERCENT. Burn, state, lift,
     * bank and wind errors do not apply and are refused.
     */
    DISPERSION(obj?: mplDispersion): mplDispersion | null;
    static startmplDecayRequest(builder: flatbuffers.Builder): void;
    static addCoast(builder: flatbuffers.Builder, COASTOffset: flatbuffers.Offset): void;
    static addCoastSource(builder: flatbuffers.Builder, COAST_SOURCEOffset: flatbuffers.Offset): void;
    static addDragAreaOverMassM2Kg(builder: flatbuffers.Builder, DRAG_AREA_OVER_MASS_M2_KG: number): void;
    static addDragSource(builder: flatbuffers.Builder, DRAG_SOURCEOffset: flatbuffers.Offset): void;
    static addSpaceWeather(builder: flatbuffers.Builder, SPACE_WEATHEROffset: flatbuffers.Offset): void;
    static createSpaceWeatherVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSpaceWeatherVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSpaceWeatherSource(builder: flatbuffers.Builder, SPACE_WEATHER_SOURCEOffset: flatbuffers.Offset): void;
    static addCutoff(builder: flatbuffers.Builder, CUTOFFOffset: flatbuffers.Offset): void;
    static addReentryAltitudeKm(builder: flatbuffers.Builder, REENTRY_ALTITUDE_KM: number): void;
    static addGroundTrackStepS(builder: flatbuffers.Builder, GROUND_TRACK_STEP_S: number): void;
    static addDispersion(builder: flatbuffers.Builder, DISPERSIONOffset: flatbuffers.Offset): void;
    static endmplDecayRequest(builder: flatbuffers.Builder): flatbuffers.Offset;
    unpack(): mplDecayRequestT;
    unpackTo(_o: mplDecayRequestT): void;
}
export declare class mplDecayRequestT implements flatbuffers.IGeneratedObject {
    COAST: mplTrajectoryT | null;
    COAST_SOURCE: string | Uint8Array | null;
    DRAG_AREA_OVER_MASS_M2_KG: number;
    DRAG_SOURCE: string | Uint8Array | null;
    SPACE_WEATHER: (SPWT)[];
    SPACE_WEATHER_SOURCE: string | Uint8Array | null;
    CUTOFF: string | Uint8Array | null;
    REENTRY_ALTITUDE_KM: number;
    GROUND_TRACK_STEP_S: number;
    DISPERSION: mplDispersionT | null;
    constructor(COAST?: mplTrajectoryT | null, COAST_SOURCE?: string | Uint8Array | null, DRAG_AREA_OVER_MASS_M2_KG?: number, DRAG_SOURCE?: string | Uint8Array | null, SPACE_WEATHER?: (SPWT)[], SPACE_WEATHER_SOURCE?: string | Uint8Array | null, CUTOFF?: string | Uint8Array | null, REENTRY_ALTITUDE_KM?: number, GROUND_TRACK_STEP_S?: number, DISPERSION?: mplDispersionT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=mplDecayRequest.d.ts.map