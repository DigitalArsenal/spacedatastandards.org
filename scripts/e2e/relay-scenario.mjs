// A scene and its companion resources through flatc, all consuming bindings
// and both published descriptors. This exercises the wire, not the physics.
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {FlatcRunner} from "flatc-wasm";
import {Builder, ByteBuffer} from "flatbuffers";
import {loadSchemaInput} from "../schemaGraph.mjs";
import * as A from "../../lib/js/ACH/main.js";
import * as E from "../../lib/js/EGP/main.js";
import * as S from "../../lib/js/SCN/main.js";

const flatc = await FlatcRunner.init();
const epoch = "2026-12-12T00:00:00Z";
const walker = Object.assign(new E.EGPWalkerT(), {
  CENTER_NAIF_ID:301, CENTER_NAME:"MOON", EPOCH:epoch,
  PATTERN:E.egpWalkerPattern.DELTA, TOTAL_SATELLITES:4, PLANES:4, PHASING:1, INCLINATION:85,
});
const group = Object.assign(new E.EGPT(), {
  GROUP_ID:"relays", NAME:"Polar", UPDATED_AT:epoch, WALKER:walker,
  MEMBERSHIP_MODE:E.egpMembershipMode.GENERATED,
});
const network = Object.assign(new A.ACHRelayNetworkT(), {
  EPOCH:epoch, FIRST_CENTER_NAIF_ID:301, SECOND_CENTER_NAIF_ID:399,
  FIRST_RELAY_IDS:["a","b","c","d"], SECOND_RELAY_IDS:["e","f"],
  SEPARATION_LOWER_M:11000, CONTACTS:[new A.ACHRelayContactT(0,37.5,3,1),new A.ACHRelayContactT(37.5,60,0,1)],
});
const chain=Object.assign(new A.ACHT(), {
  ENVELOPE_KIND:A.achEnvelopeKind.RESULT, RESULT_STATE:A.achResultState.ANSWERED, ANALYSIS_ID:"run",
  SOURCE_OBJECT_ID:"base", DESTINATION_SITE_IDS:["station"], STUDY_END_S:60, RELAY_NETWORK:network,
});
const scene=Object.assign(new S.SCNT(), {
  SCENARIO_ID:"relay-scene", REFERENCES:[S.scnToggle.ON,S.scnToggle.OFF,S.scnToggle.UNSET].map((flag,i)=>
    Object.assign(new S.SCNReferenceT(), {REFERENCE_ID:"terminal-"+i, REFERENCE_KIND:S.scenarioReferenceKind.SENSOR,
    DISPLAY_STYLE:Object.assign(new S.SCNDisplayStyleT(),{SENSOR_PATTERN_AT_RANGE:flag})})),
});
for (const [code,root,object,extra,table,field] of [
  ["EGP",E.EGP,group,[],"EGPWalker","CENTER_NAIF_ID"],
  ["ACH",A.ACH,chain,[],"ACH","RELAY_NETWORK"],
  ["SCN",S.SCN,scene,["SCC"],"SCNDisplayStyle","SENSOR_PATTERN_AT_RANGE"],
]) {
  const builder=new Builder(128);
  builder.finishSizePrefixed(object.pack(builder), "$"+code);
  const input=await loadSchemaInput(code);
  const json=flatc.generateJSON(input,{path:"/"+code+".bin",data:builder.asUint8Array()},{strictJson:true});
  const bytes=flatc.generateBinary(input,json);
  const decode=(klass)=>klass["getSizePrefixedRootAs"+code](new ByteBuffer(bytes)).unpack();
  assert.deepEqual(decode(root),object);
  for (const consumer of [code,...extra,"REC"]) {
    const module=await import("../../lib/js/"+consumer+"/main.js");
    assert.deepEqual(structuredClone(decode(module[code])), structuredClone(object));
    for(const [dir,name] of [["json","main.schema.json"],["fbjson","main.fb.schema.json"]]) {
      const schema=JSON.parse(await readFile(new URL("../../lib/"+dir+"/"+consumer+"/"+name,import.meta.url)));
      assert.ok(schema.definitions[table].properties[field]);
    }
  }
}
console.log("Walker center, optical handoffs and tri-state pattern display verified in EGP, ACH, SCN, SCC and REC.");
