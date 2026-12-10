/**
 * CAP v1.2 alert message type. Append new values only; never reorder or reuse
 * existing values.
 */
export declare enum wxaMessageType {
    /**
     * Initial information requiring attention by targeted recipients.
     */
    Alert = 0,
    /**
     * Updates and supersedes earlier message(s).
     */
    Update = 1,
    /**
     * Cancels earlier message(s).
     */
    Cancel = 2,
    /**
     * Acknowledges receipt and acceptance of earlier message(s).
     */
    Ack = 3,
    /**
     * Indicates rejection of earlier message(s).
     */
    Error = 4
}
//# sourceMappingURL=wxaMessageType.d.ts.map