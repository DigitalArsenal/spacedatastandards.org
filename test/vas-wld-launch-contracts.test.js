import assert from "node:assert/strict";
import * as flatbuffers from "flatbuffers";

import * as REC from "../lib/js/REC/main.js";
import * as VAS from "../lib/js/VAS/main.js";
import * as WLD from "../lib/js/WLD/main.js";
import * as ROC from "../lib/js/ROC/main.js";
import * as SPC from "../lib/js/SPC/main.js";
import * as SIT from "../lib/js/SIT/main.js";
import * as VAM from "../lib/js/VAM/main.js";
import * as PVD from "../lib/js/PVD/main.js";
import * as PVS from "../lib/js/PVS/main.js";

describe("SDS v1.395.0 real-hardware launch, assembly ($VAS), and world ($WLD) contracts", () => {
  it("encodes and decodes $VAS (ordinal 363) and $WLD (ordinal 364) inside $REC wide wrappers", () => {
    assert.equal(REC.RecordTypeExtended.VAS, 363);
    assert.equal(REC.RecordTypeExtended.WLD, 364);

    // Real hardware example: Falcon 9 Block 5 assembly with Merlin 1D cluster + Stage 1/2
    const vas = new VAS.VAST();
    vas.ID = "vas-falcon9-block5-crew";
    vas.NAME = "Falcon 9 Block 5 + Crew Dragon";
    vas.VERSION = "1.0.0";
    vas.ASSEMBLY_KIND = VAS.vasAssemblyKind.LAUNCH_VEHICLE;
    vas.PRESET_VEHICLE_NAME = "Falcon 9 Block 5";
    vas.TARGET_SITE_ID = "ksc-lc-39a";

    const s1 = new VAS.VASPartT();
    s1.PART_INSTANCE_ID = "stage-1-core";
    s1.NAME = "Falcon 9 Block 5 Stage 1 (9x Merlin 1D)";
    s1.SOURCE_STANDARD = "ROC";
    s1.SOURCE_ID = "roc-falcon9-b5-s1";
    s1.SYMMETRY_MODE = VAS.vasSymmetryMode.NONE;
    s1.SYMMETRY_COUNT = 1;
    s1.PROPELLANT_FILL_FRACTION = 1.0;
    s1.STAGE_GROUP_INDEX = 0;
    s1.DRY_MASS_KG = 25600;
    s1.PROPELLANT_MASS_KG = 411000;
    vas.PARTS = [s1];

    const stage0 = new VAS.VASStageGroupT();
    stage0.STAGE_INDEX = 0;
    stage0.LABEL = "Liftoff (9x Merlin 1D)";
    stage0.PART_INSTANCE_IDS = ["stage-1-core"];
    stage0.STAGE_THRUST_SL_N = 7607000;
    stage0.STAGE_TWR_SL = 1.41;
    vas.STAGE_GROUPS = [stage0];

    const massProps = new VAS.VASMassPropertiesT();
    massProps.WET_MASS_KG = 549054;
    massProps.LIFTOFF_TWR_SL = 1.41;
    vas.MASS_PROPERTIES = massProps;

    const vasBuilder = new flatbuffers.Builder(1024);
    VAS.VAS.finishVASBuffer(vasBuilder, vas.pack(vasBuilder));
    const vasBytes = vasBuilder.asUint8Array();
    assert.equal(new TextDecoder().decode(vasBytes.subarray(4, 8)), "$VAS");

    const vasDecoded = VAS.VAS.getRootAsVAS(new flatbuffers.ByteBuffer(vasBytes));
    assert.equal(vasDecoded.ID(), "vas-falcon9-block5-crew");
    assert.equal(vasDecoded.PARTS(0).SOURCE_STANDARD(), "ROC");
    assert.equal(vasDecoded.STAGE_GROUPS(0).STAGE_THRUST_SL_N(), 7607000);
    assert.ok(Number.isNaN(vasDecoded.MASS_PROPERTIES().ESTIMATED_COST_USD()));

    // Persistent world checkpoint ($WLD)
    const wld = new WLD.WLDT();
    wld.ID = "wld-artemis-demo";
    wld.IS_CHECKPOINT = true;
    wld.LAST_ORDER_SEQUENCE = 12n;
    const ent = new WLD.WLDEntityT();
    ent.ENTITY_ID = "lc39a-f9-01";
    ent.ENTITY_KIND = "LAUNCH_VEHICLE";
    ent.STATUS = WLD.wldEntityStatus.NOMINAL;
    ent.PLACE_RULE = WLD.wldPlaceRule.BODY_FIXED;
    ent.BODY_NAIF_ID = 399;
    ent.FRAME_NAME = "WGS84";
    ent.SIT_ID = "ksc-lc-39a";
    wld.ENTITIES = [ent];

    const wldBuilder = new flatbuffers.Builder(1024);
    WLD.WLD.finishWLDBuffer(wldBuilder, wld.pack(wldBuilder));
    const wldBytes = wldBuilder.asUint8Array();
    assert.equal(new TextDecoder().decode(wldBytes.subarray(4, 8)), "$WLD");

    // Wrap both in $REC via EXTENDED_TYPE / EXTENDED_VALUE
    const rVas = new REC.RecordT();
    rVas.standard = "VAS";
    rVas.EXTENDED_TYPE = REC.RecordTypeExtended.VAS;
    rVas.EXTENDED_VALUE = Array.from(vasBytes);

    const rWld = new REC.RecordT();
    rWld.standard = "WLD";
    rWld.EXTENDED_TYPE = REC.RecordTypeExtended.WLD;
    rWld.EXTENDED_VALUE = Array.from(wldBytes);

    const rec = new REC.RECT("1.395.0", [rVas, rWld]);
    const recBuilder = new flatbuffers.Builder(2048);
    REC.REC.finishRECBuffer(recBuilder, rec.pack(recBuilder));
    const recDecoded = REC.REC.getRootAsREC(new flatbuffers.ByteBuffer(recBuilder.asUint8Array()));
    assert.equal(recDecoded.recordsLength(), 2);
    assert.equal(recDecoded.RECORDS(0).EXTENDED_TYPE(), REC.RecordTypeExtended.VAS);
    assert.equal(recDecoded.RECORDS(1).EXTENDED_TYPE(), REC.RecordTypeExtended.WLD);
  });

  it("round-trips additive $ROC, $SPC, $SIT, $VAM, $PVD, and $PVS launch/recovery/navball fields", () => {
    // $ROC engine throttle/gimbal/restarts + stage structural limits & attach interface
    const eng = new ROC.ENGINET();
    eng.ENGINE_NAME = "Merlin 1D";
    eng.TYPE = ROC.ENGINE_TYPE.LIQUID;
    eng.THRUST_SEA_LEVEL_N = 845000;
    eng.MIN_THROTTLE_FRACTION = 0.4;
    eng.MAX_GIMBAL_DEG = 5.0;
    eng.MAX_RESTARTS = 3;
    eng.DRY_MASS_KG = 470;

    const iface = new ROC.ROCAttachInterfaceT("top_interstage", 3.66, "INTERSTAGE_3.66M", 9.0e6, 2.5e7, true, 4500);
    const stg = new ROC.STAGET();
    stg.STAGE_NUMBER = 1;
    stg.ENGINES = [eng];
    stg.MAX_DYNAMIC_PRESSURE_PA = 40000;
    stg.ATTACH_INTERFACES = [iface];

    const roc = new ROC.ROCT();
    roc.NAME = "Falcon 9 Block 5";
    roc.STAGES = [stg];
    const rb = new flatbuffers.Builder(1024);
    ROC.ROC.finishROCBuffer(rb, roc.pack(rb));
    const rDec = ROC.ROC.getRootAsROC(new flatbuffers.ByteBuffer(rb.asUint8Array()));
    assert.equal(rDec.STAGES(0).ENGINES(0).MIN_THROTTLE_FRACTION(), 0.4);
    assert.equal(rDec.STAGES(0).ENGINES(0).MAX_RESTARTS(), 3);
    assert.equal(rDec.STAGES(0).ATTACH_INTERFACES(0).DIAMETER_M(), 3.66);

    // $SPC launch hardware kind + structural/recovery groups
    const spc = new SPC.SPCT();
    spc.ID = "merlin-1d-sl";
    spc.KIND = SPC.spcProductKind.PROPULSION;
    spc.ROC_REF_ID = "roc-falcon9-b5";
    const sb = new flatbuffers.Builder(512);
    SPC.SPC.finishSPCBuffer(sb, spc.pack(sb));
    const sDec = SPC.SPC.getRootAsSPC(new flatbuffers.ByteBuffer(sb.asUint8Array()));
    assert.equal(sDec.KIND(), SPC.spcProductKind.PROPULSION);
    assert.equal(sDec.ROC_REF_ID(), "roc-falcon9-b5");

    // $SIT LAUNCH_PAD_SPEC
    const pad = new SIT.SITLaunchPadSpecT();
    pad.MOUNT_HEIGHT_M = 12.0;
    pad.FLAME_TRENCH_AZIMUTH_DEG = 0.0;
    pad.CLAMP_COUNT = 4;
    pad.LAUNCH_AZIMUTH_MIN_DEG = 35.0;
    pad.LAUNCH_AZIMUTH_MAX_DEG = 120.0;
    const sit = new SIT.SITT();
    sit.ID = "ksc-lc-39a";
    sit.NAME = "Kennedy Space Center Launch Complex 39A";
    sit.LAUNCH_PAD_SPEC = pad;
    const sitB = new flatbuffers.Builder(512);
    SIT.SIT.finishSITBuffer(sitB, sit.pack(sitB));
    const sitDec = SIT.SIT.getRootAsSIT(new flatbuffers.ByteBuffer(sitB.asUint8Array()));
    assert.equal(sitDec.LAUNCH_PAD_SPEC().CLAMP_COUNT(), 4);
    assert.equal(sitDec.LAUNCH_PAD_SPEC().LAUNCH_AZIMUTH_MIN_DEG(), 35.0);

    // $VAM sockets + nozzle exits + stations
    const vam = new VAM.VAMT();
    vam.ID = "vam-f9-b5";
    vam.ENTITY_ID = "rockets/falcon9-block5";
    const sock = new VAM.VAMAttachSocketT("top", "stage-1", "socket_top", "INTERSTAGE_3.66M", 3.66);
    const noz = new VAM.VAMNozzleExitT("nozzle-0", "stage-1", "engine_center", 0, new VAM.VAMVector3T(0, 0, 0), new VAM.VAMVector3T(0, -1, 0), 0.46);
    vam.ATTACH_SOCKETS = [sock];
    vam.NOZZLE_EXITS = [noz];
    const vamB = new flatbuffers.Builder(1024);
    VAM.VAM.finishVAMBuffer(vamB, vam.pack(vamB));
    const vamDec = VAM.VAM.getRootAsVAM(new flatbuffers.ByteBuffer(vamB.asUint8Array()));
    assert.equal(vamDec.ATTACH_SOCKETS(0).SOCKET_ID(), "top");
    assert.equal(vamDec.NOZZLE_EXITS(0).EXIT_RADIUS_M(), 0.46);

    // $PVD LAUNCH_VEHICLE + $PVS staging, breakup trigger, parachute, ocean & navball vectors
    const pvd = new PVD.PVDT();
    pvd.VEHICLE_ID = "f9-b5-compiled";
    pvd.NAME = "Falcon 9 Block 5";
    pvd.KIND = PVD.pvdVehicleKind.LAUNCH_VEHICLE;
    pvd.ASSEMBLY_ID = "vas-falcon9-block5-crew";
    pvd.STAGE_COUNT = 2;
    const pvdB = new flatbuffers.Builder(512);
    PVD.PVD.finishPVDBuffer(pvdB, pvd.pack(pvdB));
    const pvdDec = PVD.PVD.getRootAsPVD(new flatbuffers.ByteBuffer(pvdB.asUint8Array()));
    assert.equal(pvdDec.KIND(), PVD.pvdVehicleKind.LAUNCH_VEHICLE);
    assert.equal(pvdDec.STAGE_COUNT(), 2);

    const pvs = new PVS.PVST();
    pvs.SESSION_ID = "f9-flight-1";
    pvs.SEQUENCE = 42;
    const out = new PVS.PVSOutputT();
    out.SIM_TIME_S = 152.0;
    out.CENTER_NAIF_ID = 399;
    out.PHASE = PVS.pvsPhase.IN_AIR;
    const inst = new PVS.PVSInstrumentsT();
    inst.DYNAMIC_PRESSURE_PA = 32500;
    inst.ACTIVE_STAGE_INDEX = 0;
    inst.TWR_CURRENT = 3.2;
    inst.PROGRADE_BODY = new PVS.PVSVectorT(1, 0, 0);
    out.INSTRUMENTS = inst;
    const sep = new PVS.PVSStageSeparationEventT();
    sep.CHILD_ACTOR_ID = "f9-b5-s1-booster";
    sep.STAGE_INDEX = 0;
    sep.DRY_MASS_KG = 25600;
    out.STAGE_SEPARATION_EVENTS = [sep];
    const chute = new PVS.PVSParachuteStateT();
    chute.CHUTE_INDEX = 0;
    chute.PHASE = PVS.pvsParachutePhase.INFLATING;
    chute.INFLATION_FRACTION = 0.65;
    out.PARACHUTE_STATES = [chute];
    pvs.OUTPUT = out;

    const pvsB = new flatbuffers.Builder(1024);
    PVS.PVS.finishPVSBuffer(pvsB, pvs.pack(pvsB));
    const pvsDec = PVS.PVS.getRootAsPVS(new flatbuffers.ByteBuffer(pvsB.asUint8Array()));
    assert.equal(pvsDec.OUTPUT().INSTRUMENTS().DYNAMIC_PRESSURE_PA(), 32500);
    assert.equal(pvsDec.OUTPUT().INSTRUMENTS().PROGRADE_BODY().X(), 1);
    assert.equal(pvsDec.OUTPUT().STAGE_SEPARATION_EVENTS(0).CHILD_ACTOR_ID(), "f9-b5-s1-booster");
    assert.equal(pvsDec.OUTPUT().PARACHUTE_STATES(0).PHASE(), PVS.pvsParachutePhase.INFLATING);
  });
});
