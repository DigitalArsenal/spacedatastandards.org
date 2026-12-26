/**
 * Reporting network or observational modality. Append new values only.
 */
export declare enum fblSourceNetwork {
    /**
     * Not stated. Ordinal 0 so an unset field is never read as a real network.
     */
    UNSPECIFIED = 0,
    /**
     * NASA/JPL CNEOS Fireball & Bolide Data API (US Government satellite sensors).
     */
    CNEOS_BOLIDE = 1,
    /**
     * NASA Meteoroid Environment Office All-Sky Fireball Network (optical cameras).
     */
    NASA_ALL_SKY = 2,
    /**
     * Global Meteor Network or regional optical all-sky meteor camera network.
     */
    OPTICAL_CAMERA_NETWORK = 3,
    /**
     * Infrasound or seismic atmospheric bolide detection network.
     */
    INFRASOUND_NETWORK = 4,
    /**
     * Other reporting network named in NETWORK_NAME.
     */
    CUSTOM = 5,
    /**
     * Historical archive or test catalogue of optical flashes, named in NETWORK_NAME.
     */
    HISTORICAL_FLASH_ARCHIVE = 6,
    /**
     * Historical archive that joins seismic and optical detections, named in NETWORK_NAME.
     */
    SEISMIC_OPTICAL_ARCHIVE = 7
}
//# sourceMappingURL=fblSourceNetwork.d.ts.map