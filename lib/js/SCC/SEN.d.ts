import * as flatbuffers from 'flatbuffers';
import { ArrayElementState, ArrayElementStateT } from './ArrayElementState.js';
import { BeamformerState, BeamformerStateT } from './BeamformerState.js';
import { QuantumRfReceiverSpec, QuantumRfReceiverSpecT } from './QuantumRfReceiverSpec.js';
import { SENArrayGeometry, SENArrayGeometryT } from './SENArrayGeometry.js';
import { SENIlluminatorRef, SENIlluminatorRefT } from './SENIlluminatorRef.js';
import { SubarrayConfig, SubarrayConfigT } from './SubarrayConfig.js';
import { senActiveOpticalIlluminator, senActiveOpticalIlluminatorT } from './senActiveOpticalIlluminator.js';
import { senMountingClass } from './senMountingClass.js';
import { senRadarMode } from './senRadarMode.js';
import { sensorMaintenanceEvent, sensorMaintenanceEventT } from './sensorMaintenanceEvent.js';
import { sensorPlan, sensorPlanT } from './sensorPlan.js';
import { sensorStats, sensorStatsT } from './sensorStats.js';
import { sensorStatus } from './sensorStatus.js';
/**
 * Sensor Management
 */
export declare class SEN implements flatbuffers.IUnpackableObject<SENT> {
    bb: flatbuffers.ByteBuffer | null;
    bb_pos: number;
    __init(i: number, bb: flatbuffers.ByteBuffer): SEN;
    static getRootAsSEN(bb: flatbuffers.ByteBuffer, obj?: SEN): SEN;
    static getSizePrefixedRootAsSEN(bb: flatbuffers.ByteBuffer, obj?: SEN): SEN;
    static bufferHasIdentifier(bb: flatbuffers.ByteBuffer): boolean;
    /**
     * Unique sensor identifier
     */
    ID(): string | null;
    ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor name
     */
    NAME(): string | null;
    NAME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Sensor type
     */
    TYPE(): string | null;
    TYPE(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Current operational status
     */
    STATUS(): sensorStatus;
    /**
     * Site identifier
     */
    SITE_ID(): string | null;
    SITE_ID(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Geodetic latitude in degrees
     */
    LATITUDE(): number;
    /**
     * Geodetic longitude in degrees
     */
    LONGITUDE(): number;
    /**
     * Altitude in meters above WGS-84
     */
    ALTITUDE(): number;
    /**
     * Last status update (ISO 8601)
     */
    STATUS_TIME(): string | null;
    STATUS_TIME(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Maintenance history
     */
    MAINTENANCE(index: number, obj?: sensorMaintenanceEvent): sensorMaintenanceEvent | null;
    maintenanceLength(): number;
    /**
     * Observation plans/taskings
     */
    PLANS(index: number, obj?: sensorPlan): sensorPlan | null;
    plansLength(): number;
    /**
     * Operational statistics
     */
    STATISTICS(index: number, obj?: sensorStats): sensorStats | null;
    statisticsLength(): number;
    /**
     * Additional notes
     */
    NOTES(): string | null;
    NOTES(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Current activity as the operator states it, verbatim (DSN Now dish
     * activity, e.g. "Spacecraft Telemetry, Tracking, and Command")
     */
    ACTIVITY(): string | null;
    ACTIVITY(optionalEncoding: flatbuffers.Encoding): string | Uint8Array | null;
    /**
     * Antenna azimuth at STATUS_TIME in degrees; NaN when not reported
     */
    AZIMUTH_DEG(): number;
    /**
     * Antenna elevation at STATUS_TIME in degrees; NaN when not reported
     */
    ELEVATION_DEG(): number;
    /**
     * Wind speed at the sensor at STATUS_TIME in km/h; NaN when not reported
     */
    WIND_SPEED_KMH(): number;
    /**
     * True when the antenna serves more than one spacecraft at STATUS_TIME
     * (DSN Multiple Spacecraft Per Aperture)
     */
    IS_MSPA(): boolean;
    /**
     * True when the antenna is arrayed with other antennas at STATUS_TIME
     */
    IS_ARRAYED(): boolean;
    /**
     * True when the antenna is taking delta-DOR measurements at STATUS_TIME
     */
    IS_DDOR(): boolean;
    /**
     * Layout and performance of the antenna array. Absent when not stated
     */
    ARRAY_GEOMETRY(obj?: SENArrayGeometry): SENArrayGeometry | null;
    /**
     * Who transmits the signal the sensor measures
     */
    RADAR_MODE(): senRadarMode;
    /**
     * Transmitters a passive radar uses. LATITUDE, LONGITUDE and ALTITUDE stay the receiver's
     */
    ILLUMINATORS(index: number, obj?: SENIlluminatorRef): SENIlluminatorRef | null;
    illuminatorsLength(): number;
    /**
     * What carries the sensor
     */
    MOUNTING_CLASS(): senMountingClass;
    /**
     * True when the source states that the sensor never transmits. False means it transmits, or not stated
     */
    PASSIVE_EMCON_ONLY(): boolean;
    /**
     * Lamp or laser that lights what the sensor looks at. ILLUMINATORS are the radio
     * transmitters of a passive radar
     */
    ACTIVE_ILLUMINATOR(obj?: senActiveOpticalIlluminator): senActiveOpticalIlluminator | null;
    /**
     * True when the platform can choose its altitude, such as a sounding balloon. False means
     * it cannot, or not stated
     */
    ALTITUDE_CONTROL_CAPABLE(): boolean;
    /**
     * Lowest altitude the platform works at, km. NaN means not stated
     */
    OPERATING_ALT_MIN_KM(): number;
    /**
     * Highest altitude the platform works at, km. NaN means not stated
     */
    OPERATING_ALT_MAX_KM(): number;
    /**
     * The antennas of an array, one by one. ARRAY_GEOMETRY describes the layout as a whole
     */
    ARRAY_ELEMENTS(index: number, obj?: ArrayElementState): ArrayElementState | null;
    arrayElementsLength(): number;
    /**
     * The subarrays the antennas are split into
     */
    SUBARRAY_CONFIGS(index: number, obj?: SubarrayConfig): SubarrayConfig | null;
    subarrayConfigsLength(): number;
    /**
     * The array's signal processor
     */
    BEAMFORMER_STATE(obj?: BeamformerState): BeamformerState | null;
    /**
     * The receiver, when it works by a quantum effect. Absent when it does not, or not stated
     */
    QUANTUM_RF_RECEIVER(obj?: QuantumRfReceiverSpec): QuantumRfReceiverSpec | null;
    static startSEN(builder: flatbuffers.Builder): void;
    static addId(builder: flatbuffers.Builder, IDOffset: flatbuffers.Offset): void;
    static addName(builder: flatbuffers.Builder, NAMEOffset: flatbuffers.Offset): void;
    static addType(builder: flatbuffers.Builder, TYPEOffset: flatbuffers.Offset): void;
    static addStatus(builder: flatbuffers.Builder, STATUS: sensorStatus): void;
    static addSiteId(builder: flatbuffers.Builder, SITE_IDOffset: flatbuffers.Offset): void;
    static addLatitude(builder: flatbuffers.Builder, LATITUDE: number): void;
    static addLongitude(builder: flatbuffers.Builder, LONGITUDE: number): void;
    static addAltitude(builder: flatbuffers.Builder, ALTITUDE: number): void;
    static addStatusTime(builder: flatbuffers.Builder, STATUS_TIMEOffset: flatbuffers.Offset): void;
    static addMaintenance(builder: flatbuffers.Builder, MAINTENANCEOffset: flatbuffers.Offset): void;
    static createMaintenanceVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startMaintenanceVector(builder: flatbuffers.Builder, numElems: number): void;
    static addPlans(builder: flatbuffers.Builder, PLANSOffset: flatbuffers.Offset): void;
    static createPlansVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startPlansVector(builder: flatbuffers.Builder, numElems: number): void;
    static addStatistics(builder: flatbuffers.Builder, STATISTICSOffset: flatbuffers.Offset): void;
    static createStatisticsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startStatisticsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addNotes(builder: flatbuffers.Builder, NOTESOffset: flatbuffers.Offset): void;
    static addActivity(builder: flatbuffers.Builder, ACTIVITYOffset: flatbuffers.Offset): void;
    static addAzimuthDeg(builder: flatbuffers.Builder, AZIMUTH_DEG: number): void;
    static addElevationDeg(builder: flatbuffers.Builder, ELEVATION_DEG: number): void;
    static addWindSpeedKmh(builder: flatbuffers.Builder, WIND_SPEED_KMH: number): void;
    static addIsMspa(builder: flatbuffers.Builder, IS_MSPA: boolean): void;
    static addIsArrayed(builder: flatbuffers.Builder, IS_ARRAYED: boolean): void;
    static addIsDdor(builder: flatbuffers.Builder, IS_DDOR: boolean): void;
    static addArrayGeometry(builder: flatbuffers.Builder, ARRAY_GEOMETRYOffset: flatbuffers.Offset): void;
    static addRadarMode(builder: flatbuffers.Builder, RADAR_MODE: senRadarMode): void;
    static addIlluminators(builder: flatbuffers.Builder, ILLUMINATORSOffset: flatbuffers.Offset): void;
    static createIlluminatorsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startIlluminatorsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addMountingClass(builder: flatbuffers.Builder, MOUNTING_CLASS: senMountingClass): void;
    static addPassiveEmconOnly(builder: flatbuffers.Builder, PASSIVE_EMCON_ONLY: boolean): void;
    static addActiveIlluminator(builder: flatbuffers.Builder, ACTIVE_ILLUMINATOROffset: flatbuffers.Offset): void;
    static addAltitudeControlCapable(builder: flatbuffers.Builder, ALTITUDE_CONTROL_CAPABLE: boolean): void;
    static addOperatingAltMinKm(builder: flatbuffers.Builder, OPERATING_ALT_MIN_KM: number): void;
    static addOperatingAltMaxKm(builder: flatbuffers.Builder, OPERATING_ALT_MAX_KM: number): void;
    static addArrayElements(builder: flatbuffers.Builder, ARRAY_ELEMENTSOffset: flatbuffers.Offset): void;
    static createArrayElementsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startArrayElementsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addSubarrayConfigs(builder: flatbuffers.Builder, SUBARRAY_CONFIGSOffset: flatbuffers.Offset): void;
    static createSubarrayConfigsVector(builder: flatbuffers.Builder, data: flatbuffers.Offset[]): flatbuffers.Offset;
    static startSubarrayConfigsVector(builder: flatbuffers.Builder, numElems: number): void;
    static addBeamformerState(builder: flatbuffers.Builder, BEAMFORMER_STATEOffset: flatbuffers.Offset): void;
    static addQuantumRfReceiver(builder: flatbuffers.Builder, QUANTUM_RF_RECEIVEROffset: flatbuffers.Offset): void;
    static endSEN(builder: flatbuffers.Builder): flatbuffers.Offset;
    static finishSENBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    static finishSizePrefixedSENBuffer(builder: flatbuffers.Builder, offset: flatbuffers.Offset): void;
    unpack(): SENT;
    unpackTo(_o: SENT): void;
}
export declare class SENT implements flatbuffers.IGeneratedObject {
    ID: string | Uint8Array | null;
    NAME: string | Uint8Array | null;
    TYPE: string | Uint8Array | null;
    STATUS: sensorStatus;
    SITE_ID: string | Uint8Array | null;
    LATITUDE: number;
    LONGITUDE: number;
    ALTITUDE: number;
    STATUS_TIME: string | Uint8Array | null;
    MAINTENANCE: (sensorMaintenanceEventT)[];
    PLANS: (sensorPlanT)[];
    STATISTICS: (sensorStatsT)[];
    NOTES: string | Uint8Array | null;
    ACTIVITY: string | Uint8Array | null;
    AZIMUTH_DEG: number;
    ELEVATION_DEG: number;
    WIND_SPEED_KMH: number;
    IS_MSPA: boolean;
    IS_ARRAYED: boolean;
    IS_DDOR: boolean;
    ARRAY_GEOMETRY: SENArrayGeometryT | null;
    RADAR_MODE: senRadarMode;
    ILLUMINATORS: (SENIlluminatorRefT)[];
    MOUNTING_CLASS: senMountingClass;
    PASSIVE_EMCON_ONLY: boolean;
    ACTIVE_ILLUMINATOR: senActiveOpticalIlluminatorT | null;
    ALTITUDE_CONTROL_CAPABLE: boolean;
    OPERATING_ALT_MIN_KM: number;
    OPERATING_ALT_MAX_KM: number;
    ARRAY_ELEMENTS: (ArrayElementStateT)[];
    SUBARRAY_CONFIGS: (SubarrayConfigT)[];
    BEAMFORMER_STATE: BeamformerStateT | null;
    QUANTUM_RF_RECEIVER: QuantumRfReceiverSpecT | null;
    constructor(ID?: string | Uint8Array | null, NAME?: string | Uint8Array | null, TYPE?: string | Uint8Array | null, STATUS?: sensorStatus, SITE_ID?: string | Uint8Array | null, LATITUDE?: number, LONGITUDE?: number, ALTITUDE?: number, STATUS_TIME?: string | Uint8Array | null, MAINTENANCE?: (sensorMaintenanceEventT)[], PLANS?: (sensorPlanT)[], STATISTICS?: (sensorStatsT)[], NOTES?: string | Uint8Array | null, ACTIVITY?: string | Uint8Array | null, AZIMUTH_DEG?: number, ELEVATION_DEG?: number, WIND_SPEED_KMH?: number, IS_MSPA?: boolean, IS_ARRAYED?: boolean, IS_DDOR?: boolean, ARRAY_GEOMETRY?: SENArrayGeometryT | null, RADAR_MODE?: senRadarMode, ILLUMINATORS?: (SENIlluminatorRefT)[], MOUNTING_CLASS?: senMountingClass, PASSIVE_EMCON_ONLY?: boolean, ACTIVE_ILLUMINATOR?: senActiveOpticalIlluminatorT | null, ALTITUDE_CONTROL_CAPABLE?: boolean, OPERATING_ALT_MIN_KM?: number, OPERATING_ALT_MAX_KM?: number, ARRAY_ELEMENTS?: (ArrayElementStateT)[], SUBARRAY_CONFIGS?: (SubarrayConfigT)[], BEAMFORMER_STATE?: BeamformerStateT | null, QUANTUM_RF_RECEIVER?: QuantumRfReceiverSpecT | null);
    pack(builder: flatbuffers.Builder): flatbuffers.Offset;
}
//# sourceMappingURL=SEN.d.ts.map