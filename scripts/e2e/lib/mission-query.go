// Go receiver for mission-archive.mjs. Regenerate the query independently
// after the JS producer's signed manifest has crossed the C++ binding.
package main

import (
	"crypto/sha256"
	"fmt"
	"net/url"
	"os"
	"strings"

	"missionarchive/DPM"
)

func escape(text []byte) string {
	return strings.ReplaceAll(url.QueryEscape(string(text)), "+", "%20")
}

func flag(v bool) int {
	if v {
		return 1
	}
	return 0
}

func selection(q *DPM.DPMQueryBinding) string {
	if q == nil || string(q.QUERY_ENGINE()) != "FlatSQL" {
		panic("missing FlatSQL selection")
	}
	member := func(n int, field func(int) []byte) string {
		if n == 0 {
			return ""
		}
		if n != 1 || len(field(0)) == 0 {
			panic("invalid scope")
		}
		return escape(field(0))
	}
	var norad string
	if q.HAS_NORAD_CAT_ID() {
		norad = fmt.Sprint(q.NORAD_CAT_ID())
	}
	seq := make([]string, q.PUBLICATION_SOURCE_SEQUENCESLength())
	for i := range seq {
		seq[i] = fmt.Sprint(q.PUBLICATION_SOURCE_SEQUENCES(i))
	}
	return fmt.Sprintf("FlatSQL/1\n"+
		"QUERY_ENGINE_VERSION=%s\nQUERY_PROTOCOL=%s\nCANONICAL_ORDER=%s\n"+
		"SCHEMA_NAMES=%s\nPROVIDER_IDS=%s\nSOURCE_NAMES=%s\nBATCH_IDS=%s\n"+
		"DAY=%s\nWINDOW_START=%s\nWINDOW_END=%s\nNORAD_CAT_ID=%s\n"+
		"ENTITY_ID=%s\nOBJECT_TYPE=%s\nOPS_STATUS_CODE=%s\n"+
		"ACTIVE_PAYLOADS=%d\nCA_READY_RESIDENT_SET=%d\nALLOW_LARGE_RESULT_SET=%d\n"+
		"PUBLICATION_CUTOFF=%d\nPUBLICATION_SOURCE_CUTOFF=%d\nPUBLICATION_SOURCE_SEQUENCES=%s\n"+
		"ROW_OFFSET=%d\nROW_LIMIT=%d\nTOTAL_COUNT=%d\n",
		escape(q.QUERY_ENGINE_VERSION()), escape(q.QUERY_PROTOCOL()), escape(q.CANONICAL_ORDER()),
		member(q.SCHEMA_NAMESLength(), q.SCHEMA_NAMES), member(q.PROVIDER_IDSLength(), q.PROVIDER_IDS),
		member(q.SOURCE_NAMESLength(), q.SOURCE_NAMES), member(q.BATCH_IDSLength(), q.BATCH_IDS),
		escape(q.DAY()), escape(q.WINDOW_START()), escape(q.WINDOW_END()), norad,
		escape(q.ENTITY_ID()), escape(q.OBJECT_TYPE()), escape(q.OPS_STATUS_CODE()),
		flag(q.ACTIVE_PAYLOADS()), flag(q.CA_READY_RESIDENT_SET()), flag(q.ALLOW_LARGE_RESULT_SET()),
		q.PUBLICATION_CUTOFF(), q.PUBLICATION_SOURCE_CUTOFF(), strings.Join(seq, ","),
		q.ROW_OFFSET(), q.ROW_LIMIT(), q.TOTAL_COUNT())
}

func main() {
	pairs := os.Args[1:]
	DPM.WireE2E(pairs)
	for i := 1; i < len(pairs); i += 2 {
		data, err := os.ReadFile(pairs[i])
		if err != nil {
			panic(err)
		}
		q := DPM.GetRootAsDPM(data, 0).QUERY(nil)
		text := selection(q)
		if text != string(q.CANONICAL_QUERY()) || fmt.Sprintf("%x", sha256.Sum256([]byte(text))) != string(q.QUERY_SHA256()) {
			panic("Go and JS differ on the signed query or its digest")
		}
	}
}
