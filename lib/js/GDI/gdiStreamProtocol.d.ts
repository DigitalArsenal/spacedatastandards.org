/**
 * How a client requests imagery from GDIStream.URL.
 */
export declare enum gdiStreamProtocol {
    /**
     * Protocol not stated. A client must not guess it from the URL.
     */
    UNSPECIFIED = 0,
    /**
     * XYZ tile template; rows count south from the north edge.
     */
    XYZ = 1,
    /**
     * Tile Map Service; rows count north from the south edge.
     */
    TMS = 2,
    /**
     * OGC Web Map Tile Service.
     */
    WMTS = 3,
    /**
     * OGC Web Map Service.
     */
    WMS = 4,
    /**
     * ArcGIS REST MapServer.
     */
    ARCGIS_MAPSERVER = 5,
    /**
     * ArcGIS REST ImageServer.
     */
    ARCGIS_IMAGESERVER = 6,
    /**
     * Cloud Optimized GeoTIFF read by HTTP range requests.
     */
    COG = 7,
    /**
     * One whole image at the URL, not tiled.
     */
    SINGLE_IMAGE = 8
}
//# sourceMappingURL=gdiStreamProtocol.d.ts.map