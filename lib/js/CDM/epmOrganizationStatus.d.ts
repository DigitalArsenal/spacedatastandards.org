/**
 * Where an organization stands. ORDINALS ARE WIRE VALUES: append only.
 */
export declare enum epmOrganizationStatus {
    /**
     * Not stated
     */
    UNSPECIFIED = 0,
    /**
     * Operating under its own name
     */
    ACTIVE = 1,
    /**
     * Bought by another organization; PARENT_ORGANIZATION_ID names the buyer
     * when its record is known
     */
    ACQUIRED = 2,
    /**
     * Ceased operating
     */
    DEFUNCT = 3
}
//# sourceMappingURL=epmOrganizationStatus.d.ts.map