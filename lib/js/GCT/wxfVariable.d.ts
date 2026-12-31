/**
 * Meteorological variable carried by the field. Append new values only;
 * never reorder or reuse existing values. Units are fixed per value and
 * repeated in UNITS.
 */
export declare enum wxfVariable {
    /**
     * VARIABLE_NAME carries the producer's own variable name.
     */
    Unspecified = 0,
    /**
     * Air temperature at 2 m above ground, kelvin.
     */
    Temperature2m = 1,
    /**
     * Dew-point temperature at 2 m above ground, kelvin.
     */
    DewpointTemperature2m = 2,
    /**
     * Eastward wind component at 10 m above ground, m/s.
     */
    WindU10m = 3,
    /**
     * Northward wind component at 10 m above ground, m/s.
     */
    WindV10m = 4,
    /**
     * Wind speed at 10 m above ground, m/s.
     */
    WindSpeed10m = 5,
    /**
     * Eastward wind component at 100 m above ground, m/s.
     */
    WindU100m = 6,
    /**
     * Northward wind component at 100 m above ground, m/s.
     */
    WindV100m = 7,
    /**
     * Wind speed at 100 m above ground, m/s.
     */
    WindSpeed100m = 8,
    /**
     * Mean sea-level pressure, pascal.
     */
    MeanSeaLevelPressure = 9,
    /**
     * Sea-surface temperature, kelvin.
     */
    SeaSurfaceTemperature = 10,
    /**
     * Total cloud cover fraction, [0, 1].
     */
    TotalCloudCover = 11,
    /**
     * High-cloud cover fraction, [0, 1].
     */
    HighCloudCover = 12,
    /**
     * Medium-cloud cover fraction, [0, 1].
     */
    MediumCloudCover = 13,
    /**
     * Low-cloud cover fraction, [0, 1].
     */
    LowCloudCover = 14,
    /**
     * Surface downward shortwave radiation accumulated over
     * ACCUMULATION_HOURS, J/m^2.
     */
    SurfaceSolarRadiationDownwards = 15,
    /**
     * Total-sky direct shortwave radiation at the surface accumulated over
     * ACCUMULATION_HOURS, J/m^2.
     */
    TotalSkyDirectSolarRadiationAtSurface = 16,
    /**
     * Total precipitation accumulated over ACCUMULATION_HOURS, metres of
     * water equivalent.
     */
    TotalPrecipitation = 17,
    /**
     * Total precipitation trained against a satellite-blended precipitation
     * analysis, accumulated over ACCUMULATION_HOURS, metres of water
     * equivalent.
     */
    TotalPrecipitationSatelliteBlended = 18,
    /**
     * Experimental total precipitation product, accumulated over
     * ACCUMULATION_HOURS, metres of water equivalent.
     */
    TotalPrecipitationExperimental = 19,
    /**
     * Geopotential on a pressure level, m^2/s^2.
     */
    Geopotential = 20,
    /**
     * Air temperature on a pressure level, kelvin.
     */
    Temperature = 21,
    /**
     * Specific humidity on a pressure level, kg/kg.
     */
    SpecificHumidity = 22,
    /**
     * Eastward wind component on a pressure level, m/s.
     */
    WindU = 23,
    /**
     * Northward wind component on a pressure level, m/s.
     */
    WindV = 24,
    /**
     * Vertical velocity on a pressure level, Pa/s.
     */
    VerticalVelocity = 25,
    /**
     * Precipitation rate, kg/(m^2 s).
     */
    PrecipitationRate = 26,
    /**
     * Relative humidity, [0, 1].
     */
    RelativeHumidity = 27,
    /**
     * Total column water vapour, kg/m^2.
     */
    TotalColumnWaterVapour = 28,
    /**
     * Surface pressure, pascal.
     */
    SurfacePressure = 29,
    /**
     * Geopotential height, geopotential metres (gpm): the height a producer
     * such as GFS publishes on pressure levels and at the tropopause. Distinct
     * from Geopotential (m^2/s^2); a consumer never relabels one as the other.
     */
    GeopotentialHeight = 30,
    /**
     * Brightness temperature a radiometer channel measured, kelvin: the
     * temperature of a black body emitting the observed radiance at
     * CHANNEL_WAVELENGTH_UM. At LEVEL_KIND TopOfAtmosphere.
     */
    BrightnessTemperature = 31,
    /**
     * Top-of-atmosphere bidirectional reflectance factor of a solar channel
     * at CHANNEL_WAVELENGTH_UM, dimensionless (1 = a white Lambertian
     * surface under the same illumination), not corrected for the solar
     * zenith angle unless VARIABLE_NAME says so. Missing at night.
     */
    Reflectance = 32,
    /**
     * Categorical cloud mask of a satellite retrieval: 0 clear, 1 probably
     * clear, 2 probably cloudy, 3 cloudy. Units "1". A cell resampled from
     * several source pixels carries their mean, so fractional values are
     * the average category, not a new class.
     */
    CloudMask = 33,
    /**
     * Categorical thermodynamic phase at the cloud top: 0 clear, 1 liquid
     * water, 2 supercooled liquid water, 3 mixed, 4 ice, 5 unknown. Units
     * "1". Resampled cells carry the category of the source pixel nearest the
     * cell centre.
     */
    CloudPhase = 34,
    /**
     * Cloud optical depth at CHANNEL_WAVELENGTH_UM, dimensionless.
     */
    CloudOpticalDepth = 35,
    /**
     * Cloud-top effective particle radius, micrometres (units "um").
     */
    CloudEffectiveRadius = 36,
    /**
     * Cloud-top emissivity at CHANNEL_WAVELENGTH_UM, [0, 1].
     */
    CloudEmissivity = 37,
    /**
     * Probability of visible aurora, percent 0 to 100 (e.g. OVATION Prime).
     */
    AuroraProbability = 38,
    /**
     * Cloud liquid water mixing ratio: mass of cloud liquid water per mass of
     * moist air, kg/kg (units "kg kg-1"). GRIB2 CLMR (discipline 0, category
     * 1, number 22), as GFS and HRRR publish on pressure levels.
     */
    CloudWaterMixingRatio = 39,
    /**
     * Cloud ice mixing ratio: mass of cloud ice per mass of moist air, kg/kg
     * (units "kg kg-1"). GRIB2 ICMR (discipline 0, category 1, number 23), as
     * GFS and HRRR publish on pressure levels.
     */
    CloudIceMixingRatio = 40,
    /**
     * Rain mixing ratio: mass of rain per mass of moist air, kg/kg (units
     * "kg kg-1"). GRIB2 RWMR (discipline 0, category 1, number 24).
     */
    RainMixingRatio = 41,
    /**
     * Snow mixing ratio: mass of snow per mass of moist air, kg/kg (units
     * "kg kg-1"). GRIB2 SNMR (discipline 0, category 1, number 25).
     */
    SnowMixingRatio = 42,
    /**
     * Graupel mixing ratio: mass of graupel per mass of moist air, kg/kg
     * (units "kg kg-1"). GRIB2 GRLE (discipline 0, category 1, number 32).
     */
    GraupelMixingRatio = 43,
    /**
     * Equivalent radar reflectivity factor, dBZ (units "dBZ"), observed by a
     * radar or simulated by a model from its hydrometeors (NCEP GRIB2 REFD
     * 0/16/195 on a level; REFC 0/16/196 is the column maximum, at LEVEL_KIND
     * EntireAtmosphere). VARIABLE_NAME says which.
     */
    RadarReflectivity = 44,
    /**
     * Lightning flashes per unit area per unit time, counted at each flash's
     * centroid over ACCUMULATION_HOURS ending at VALID_TIME_MS (units
     * "km-2 min-1"; e.g. GOES GLM L2 LCFA flashes gridded), at LEVEL_KIND
     * EntireAtmosphere.
     */
    LightningFlashDensity = 45,
    /**
     * Updraft helicity: vertical velocity times vertical vorticity integrated
     * over a layer above ground, m2/s2 (units "m2 s-2"); the layer is 2-5 km
     * unless VARIABLE_NAME says otherwise. HRRR MXUPHL (NCEP local 0/7/199) is
     * its maximum over ACCUMULATION_HOURS.
     */
    UpdraftHelicity = 46,
    /**
     * Largest hail diameter in the column, metres (units "m"): a model's
     * diagnosis (HRRR HAIL, GRIB2 0/1/31) or a radar estimate (MESH), at
     * LEVEL_KIND EntireAtmosphere unless the producer says otherwise.
     */
    MaximumHailDiameter = 47,
    /**
     * Storm-relative helicity over a layer above ground, m2/s2 (units
     * "m2 s-2"; GRIB2 HLCY 0/7/8); the layer is in VARIABLE_NAME (e.g.
     * "HLCY 0-3000 m").
     */
    StormRelativeHelicity = 48,
    /**
     * NOAA SWPC D-Region Absorption Prediction (D-RAP) highest affected HF radio
     * frequency (10 dB absorption threshold), MHz (units "MHz").
     */
    DRegionAbsorptionMHz = 49,
    /**
     * Doppler radial velocity, m/s (units "m s-1"; positive away from the
     * radar, e.g. NEXRAD Level II radial velocity sweeps).
     */
    RadialVelocity = 50,
    /**
     * Radar azimuthal shear / rotation proxy, s^-1 (units "s-1"; e.g. MRMS
     * or NEXRAD mesocyclone rotation shear).
     */
    AzimuthalShear = 51,
    /**
     * Doppler spectrum width, m/s (units "m s-1"; velocity dispersion and
     * turbulence proxy in NEXRAD Level II sweeps).
     */
    SpectrumWidth = 52,
    /**
     * Cloud base altitude, metres (units "m"; e.g. METAR/ASOS or model
     * cloud-base height).
     */
    CloudBaseHeight = 53,
    /**
     * Reported lowest broken or overcast (BKN/OVC) cloud ceiling above ground
     * level, metres (units "m"; e.g. METAR/ASOS ceiling height).
     */
    CloudCeilingHeight = 54,
    /**
     * Inundation water depth above local terrain, metres (units "m").
     */
    FloodDepth = 55,
    /**
     * Flood water surface elevation above datum / mean sea level, metres
     * (units "m").
     */
    WaterSurfaceElevation = 56,
    /**
     * Wind gust speed at 10 m above ground, m/s (units "m s-1"): LEVEL_KIND
     * HeightAboveGround, LEVEL_VALUE 10. NCEP files GRIB2 GUST (discipline 0,
     * category 2, number 22) at the surface; a producer carrying it keeps
     * LEVEL_KIND Surface. A maximum over a window is TEMPORAL_KIND Maximum.
     */
    WindGust10m = 57,
    /**
     * Convective available potential energy, J/kg (units "J kg-1"; GRIB2
     * CAPE, discipline 0, category 7, number 6). LEVEL_KIND Surface for a
     * surface-based parcel; any other parcel (mixed layer, most unstable, a
     * layer such as "180-0 mb above ground") is named in VARIABLE_NAME.
     */
    ConvectiveAvailablePotentialEnergy = 58,
    /**
     * Significant height of combined wind waves and swell, metres (units
     * "m"; GRIB2 HTSGW, discipline 10, category 0, number 3), at LEVEL_KIND
     * Surface. Missing over land.
     */
    SignificantWaveHeight = 59,
    /**
     * Mean direction of combined wind waves and swell, the direction the
     * waves come from, degrees clockwise from true north (units "degree";
     * GRIB2 WWSDIR, discipline 10, category 0, number 14), at LEVEL_KIND
     * Surface. Missing over land.
     */
    MeanWaveDirection = 60,
    /**
     * Mean period of combined wind waves and swell, seconds (units "s";
     * GRIB2 MWSPER, discipline 10, category 0, number 15), at LEVEL_KIND
     * Surface. VARIABLE_NAME names the spectral definition when the producer
     * states one. Missing over land.
     */
    MeanWavePeriod = 61,
    /**
     * Depth of the snow on the ground, metres of snow (units "m"; GRIB2
     * SNOD, discipline 0, category 1, number 11), at LEVEL_KIND Surface.
     * Never derived from SnowWaterEquivalent without the producer's density.
     */
    SnowDepth = 62,
    /**
     * Fraction of the cell covered by snow, [0, 1] (units "1"), at LEVEL_KIND
     * Surface. GRIB2 SNOWC (discipline 0, category 1, number 42) is in
     * percent; the producer divides by 100.
     */
    SnowCoverFraction = 63,
    /**
     * Water equivalent of the snow on the ground, kg/m^2 (units "kg m-2",
     * numerically millimetres of water), at LEVEL_KIND Surface. GRIB2 WEASD
     * (discipline 0, category 1, number 13) or SDWE (discipline 0, category
     * 1, number 60).
     */
    SnowWaterEquivalent = 64,
    /**
     * Mass concentration of particulate matter of aerodynamic diameter up to
     * 2.5 um in air, micrograms per cubic metre (units "ug m-3"), at
     * LEVEL_KIND Surface.
     */
    PM2p5MassConcentration = 65,
    /**
     * Mass concentration of particulate matter of aerodynamic diameter up to
     * 10 um in air, micrograms per cubic metre (units "ug m-3"), at
     * LEVEL_KIND Surface.
     */
    PM10MassConcentration = 66,
    /**
     * Mass concentration of ozone in air, micrograms per cubic metre (units
     * "ug m-3"), at LEVEL_KIND Surface. A mixing ratio (ppb) is not this
     * value and is never converted to it without temperature and pressure.
     */
    OzoneSurfaceConcentration = 67,
    /**
     * Mass concentration of nitrogen dioxide in air, micrograms per cubic
     * metre (units "ug m-3"), at LEVEL_KIND Surface. A mixing ratio (ppb) is
     * not this value and is never converted to it without temperature and
     * pressure.
     */
    NitrogenDioxideSurfaceConcentration = 68,
    /**
     * Air quality index, dimensionless (units "1"), at LEVEL_KIND Surface.
     * VARIABLE_NAME names the scheme (e.g. "US AQI", "EAQI"); indices of
     * different schemes are never compared or converted.
     */
    AirQualityIndex = 69,
    /**
     * Apparent ("feels like") temperature at 2 m above ground, kelvin (units
     * "K"): LEVEL_KIND HeightAboveGround, LEVEL_VALUE 2. The producer's own
     * published field, carried as published; never derived from Temperature2m,
     * humidity or wind. GFS files GRIB2 APTMP (discipline 0, category 0,
     * number 21); NCEP's Unified Post Processor computes it as the NWS wind
     * chill (2 m temperature, 10 m wind) at or below 50 F, the NWS heat index
     * (Rothfusz regression; 2 m temperature and relative humidity) above 80 F,
     * and the 2 m air temperature between. VARIABLE_NAME names any other
     * producer's formula; values of different formulas are never compared.
     */
    ApparentTemperature2m = 70,
    /**
     * Extinction optical depth of all aerosols together at 550 nm,
     * dimensionless (units "1"), at LEVEL_KIND EntireAtmosphere.
     * CHANNEL_WAVELENGTH_UM is 0.55, here and in the optical depths of single
     * species below; a depth at another wavelength is not this value and is
     * never relabelled as it.
     */
    TotalAerosolOpticalDepth = 71,
    /**
     * Extinction optical depth of mineral dust at 550 nm, dimensionless (units
     * "1"), at LEVEL_KIND EntireAtmosphere.
     */
    DustAerosolOpticalDepth = 72,
    /**
     * Extinction optical depth of black carbon at 550 nm, dimensionless (units
     * "1"), at LEVEL_KIND EntireAtmosphere. Black carbon is the soot of
     * wildfires and of every other burning.
     */
    BlackCarbonAerosolOpticalDepth = 73,
    /**
     * Extinction optical depth of organic carbon aerosol at 550 nm,
     * dimensionless (units "1"), at LEVEL_KIND EntireAtmosphere.
     */
    OrganicCarbonAerosolOpticalDepth = 74,
    /**
     * Extinction optical depth of sea-salt aerosol at 550 nm, dimensionless
     * (units "1"), at LEVEL_KIND EntireAtmosphere.
     */
    SeaSaltAerosolOpticalDepth = 75,
    /**
     * Extinction optical depth of sulfate aerosol at 550 nm, dimensionless
     * (units "1"), at LEVEL_KIND EntireAtmosphere.
     */
    SulfateAerosolOpticalDepth = 76,
    /**
     * Mass of mineral dust in the whole column of air above a unit of area,
     * kg/m^2 (units "kg m-2"), at LEVEL_KIND EntireAtmosphere.
     */
    DustColumnMassDensity = 77,
    /**
     * Mass of black carbon in the whole column of air above a unit of area,
     * kg/m^2 (units "kg m-2"), at LEVEL_KIND EntireAtmosphere.
     */
    BlackCarbonColumnMassDensity = 78,
    /**
     * Mass of organic carbon aerosol in the whole column of air above a unit
     * of area, kg/m^2 (units "kg m-2"), at LEVEL_KIND EntireAtmosphere.
     */
    OrganicCarbonColumnMassDensity = 79,
    /**
     * Mass of sea salt in the whole column of air above a unit of area, kg/m^2
     * (units "kg m-2"), at LEVEL_KIND EntireAtmosphere.
     */
    SeaSaltColumnMassDensity = 80,
    /**
     * Mass of sulfate aerosol in the whole column of air above a unit of area,
     * kg/m^2 (units "kg m-2"), at LEVEL_KIND EntireAtmosphere.
     */
    SulfateColumnMassDensity = 81,
    /**
     * Total ozone in the whole column of air above a unit of area, Dobson
     * units (units "DU"; 1 DU = 2.6867e20 molecules m-2), at LEVEL_KIND
     * EntireAtmosphere. Not a surface concentration.
     */
    TotalColumnOzone = 82,
    /**
     * Mass of carbon monoxide in the whole column of air above a unit of area,
     * kg/m^2 (units "kg m-2"), at LEVEL_KIND EntireAtmosphere.
     */
    CarbonMonoxideColumnMassDensity = 83
}
//# sourceMappingURL=wxfVariable.d.ts.map