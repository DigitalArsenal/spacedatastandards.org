/**
 * Enum for the type of site
 */
export declare enum SiteType {
    LAUNCH_SITE = 0,
    OBSERVATION_STATION = 1,
    HOBBYIST_OBSERVER = 2,
    RESEARCH_FACILITY = 3,
    SATELLITE_GROUND_STATION = 4,
    SPACEPORT = 5,
    MILITARY_BASE = 6,
    WEATHER_STATION = 7,
    ASTRONOMICAL_OBSERVATORY = 8,
    EDUCATIONAL_INSTITUTE = 9,
    COMMUNICATION_HUB = 10,
    POWER_PLANT = 11,
    INDUSTRIAL_COMPLEX = 12,
    TRANSPORTATION_HUB = 13,
    URBAN_AREA = 14,
    NATIONAL_PARK = 15,
    HISTORICAL_SITE = 16,
    OTHER = 17,
    /**
     * A place a spacecraft touched down or is to touch down on a body surface
     */
    LANDING_SITE = 18,
    /**
     * A place a spacecraft or stage struck a body surface
     */
    IMPACT_SITE = 19,
    /**
     * A surface region under study as a landing or exploration target
     */
    CANDIDATE_REGION = 20,
    /**
     * A named natural feature of a body surface (crater, mare, rille, mons)
     */
    SURFACE_FEATURE = 21,
    /**
     * An organization's head office
     */
    HEADQUARTERS = 22,
    /**
     * Any other office of an organization (sales, engineering, regional)
     */
    OFFICE = 23,
    /**
     * A factory: where spacecraft, vehicles, engines or components are built
     */
    MANUFACTURING_FACILITY = 24,
    /**
     * Where spacecraft or vehicles are assembled, integrated and readied
     */
    INTEGRATION_FACILITY = 25,
    /**
     * A facility for testing hardware that no narrower type below describes
     */
    TEST_FACILITY = 26,
    /**
     * A stand where rocket engines are fired in place
     */
    ENGINE_TEST_STAND = 27,
    /**
     * A platform where a stage or a whole vehicle is fired in place
     */
    STATIC_FIRE_PLATFORM = 28,
    /**
     * Thermal-vacuum, vibration, acoustic or EMC testing of hardware
     */
    ENVIRONMENTAL_TEST_FACILITY = 29,
    /**
     * A fixed station that receives and studies radio signals
     */
    SIGINT_FACILITY = 30,
    /**
     * A fixed antenna array that finds the direction of radio signals; $SEN.ARRAY_GEOMETRY describes the array
     */
    DF_ARRAY_SITE = 31,
    /**
     * A yard where ships are built, repaired or refitted
     */
    NAVAL_SHIPYARD = 32,
    /**
     * One dock in which a ship stands dry; DRY_DOCK_SPEC gives its size
     */
    DRY_DOCK = 33,
    /**
     * A workshop, such as one in shipping containers, that moves to where parts or vehicles are needed and
     * makes them there, by 3D printing for example. MOBILITY_TYPE is MOBILE_LAND when it moves on land; a
     * factory that stays in place is a MANUFACTURING_FACILITY
     */
    EXPEDITIONARY_MANUFACTURING_UNIT = 34,
    /**
     * A hardened underground missile launch silo or silo complex
     */
    ICBM_SILO = 35,
    /**
     * A ballistic missile submarine homeport or strategic naval base
     */
    SSBN_BASE = 36,
    /**
     * A fixed land-based missile defense interceptor site
     */
    AEGIS_ASHORE_SITE = 37,
    /**
     * A military airbase or bomber/fighter airfield
     */
    AIRBASE = 38,
    /**
     * A mobile missile garrison, brigade base, or transporter-erector-launcher deployment complex
     */
    MISSILE_GARRISON = 39,
    /**
     * An anti-ballistic missile or strategic air-defense interceptor site
     */
    ABM_DEFENSE_SITE = 40,
    /**
     * A military naval base or surface fleet port
     */
    NAVAL_BASE = 41,
    /**
     * An electromagnetic mass driver launch track
     */
    MASS_DRIVER = 42,
    /**
     * A modular photovoltaic solar panel array field
     */
    SOLAR_FIELD = 43,
    /**
     * A surface fission reactor and thermal radiator power station
     */
    FISSION_REACTOR = 44,
    /**
     * An in-situ resource utilization propellant production and cryo storage plant
     */
    ISRU_PLANT = 45,
    /**
     * A phased-array radar tracking or deep-space communications dome
     */
    RADAR_DOME = 46
}
//# sourceMappingURL=SiteType.d.ts.map