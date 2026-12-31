#!/usr/bin/env node
// One E2E for 1.400.0 (stack #4595 / Epic #4594): Battle Scenarios additive fields on $OPS
// (battle arena, match outcome, winner faction, structured objectives, nuclear/trooper ROE),
// $ORD (tactical RTS unit orders: UNIT_MOVE/UNIT_HOLD/UNIT_PATROL/UNIT_FIRE_MISSION, stance,
// nuclear authorization, waypoint/patrol/weapon fields), and $SIT (functional infrastructure
// MASS_DRIVER/SOLAR_FIELD/FISSION_REACTOR/ISRU_PLANT/RADAR_DOME, power output/demand, dependency links).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkWave, doubles, members, openWave, strings } from './lib/additive-wave.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PRIOR = '1.399.0';

const ADDED = {
  OPS: {
    opsBattleArena: members(0, 'UNSPECIFIED', 'SPACE_VS_SPACE', 'GROUND_VS_GROUND', 'GROUND_VS_SPACE'),
    opsObjectiveKind: members(
      0,
      'UNSPECIFIED',
      'DESTROY_ENTITY',
      'DISABLE_ENTITY',
      'PROTECT_ENTITY',
      'HOLD_REGION',
      'DENY_LAUNCH',
      'INTERCEPT_BEFORE_EPOCH',
      'KEEP_POWER_ONLINE',
    ),
    opsObjectiveState: members(0, 'PENDING', 'IN_PROGRESS', 'ACHIEVED', 'FAILED'),
    opsMatchOutcome: members(0, 'IN_PROGRESS', 'BLUE_VICTORY', 'RED_VICTORY', 'DRAW', 'ABORTED'),
    OPSObjective: [
      ...strings('OBJECTIVE_ID', 'FACTION_ID'),
      'KIND:opsObjectiveKind=UNSPECIFIED',
      'STATE:opsObjectiveState=PENDING',
      'TARGET_ENTITY_ID:string',
      'IS_PRIMARY:bool=true',
      'PROGRESS_BPS:uint16=0',
      'THRESHOLD_BPS:uint16=10000',
      'DEADLINE_EPOCH_TAI_MS:int64=0',
      ...strings('LABEL', 'DETAIL'),
    ],
    OPSRoePolicy: ['ALLOW_NUCLEAR:bool=false', 'ALLOW_GROUND_TROOPERS:bool=true'],
    OPS: [
      'ARENA:opsBattleArena=UNSPECIFIED',
      'MATCH_OUTCOME:opsMatchOutcome=IN_PROGRESS',
      'WINNER_FACTION_ID:string',
      'OBJECTIVES:[OPSObjective]',
    ],
  },
  ORD: {
    ordKind: members(12, 'UNIT_MOVE', 'UNIT_HOLD', 'UNIT_PATROL', 'UNIT_FIRE_MISSION'),
    ordTacticalStance: members(0, 'UNSPECIFIED', 'HOLD_FIRE', 'DEFENSIVE', 'AGGRESSIVE', 'DIRECT_CONTROL'),
    ORDPayload: [
      'STANCE:ordTacticalStance=UNSPECIFIED',
      'NUCLEAR_AUTHORIZED:bool=false',
      ...doubles('WAYPOINT_LAT_DEG', 'WAYPOINT_LON_DEG', 'WAYPOINT_ALT_M', 'PATROL_RADIUS_M'),
      'WEAPON_SLOT:int16=-1',
    ],
  },
  SIT: {
    SiteType: members(42, 'MASS_DRIVER', 'SOLAR_FIELD', 'FISSION_REACTOR', 'ISRU_PLANT', 'RADAR_DOME'),
    sitDependencyKind: members(0, 'UNSPECIFIED', 'POWER_BUS', 'COMMS_UPLINK', 'PROPELLANT_FEED', 'FIRE_CONTROL_TRACK'),
    SITDependencyLink: [
      'PROVIDER_SITE_ID:string',
      'DEPENDENCY_KIND:sitDependencyKind=POWER_BUS',
      'MIN_POWER_KW:double=nan',
      'REQUIRED_FOR_OPS:bool=true',
    ],
    SIT: [...doubles('POWER_OUTPUT_KW', 'POWER_DEMAND_KW'), 'DEPENDENCY_LINKS:[SITDependencyLink]'],
  },
};

const wave = await openWave({ added: ADDED });
const { M, make } = wave;
const REQUIRED = {
  OPS: { SESSION_ID: 'battle-4595-session', ROOT_ROOM_ID: 'room-battle-4595', SIGNER_PUBKEY: '00'.repeat(32) },
  ORD: { ORDER_ID: '0000000000000000:01J00000000000000000000001', SESSION_ID: 'battle-4595-session', ROOM_ID: 'room-blue', ISSUER_PUBKEY: '11'.repeat(32) },
  SIT: { ID: 'site-mass-driver-1' },
};

const CASES = {
  OPS: {
    groundBattle: make('OPS', 'OPS', {
      ...REQUIRED.OPS,
      MODE: M.OPS.opsMode.EXERCISE,
      ARENA: M.OPS.opsBattleArena.GROUND_VS_GROUND,
      MATCH_OUTCOME: M.OPS.opsMatchOutcome.BLUE_VICTORY,
      WINNER_FACTION_ID: 'blue',
      ROE_POLICY: make('OPS', 'OPSRoePolicy', {
        ALLOW_NUCLEAR: true,
        ALLOW_GROUND_TROOPERS: false,
      }),
      OBJECTIVES: [
        make('OPS', 'OPSObjective', {
          OBJECTIVE_ID: 'obj-disable-md',
          FACTION_ID: 'blue',
          KIND: M.OPS.opsObjectiveKind.DISABLE_ENTITY,
          STATE: M.OPS.opsObjectiveState.ACHIEVED,
          TARGET_ENTITY_ID: 'site-mass-driver-1',
          IS_PRIMARY: true,
          PROGRESS_BPS: 10000,
          THRESHOLD_BPS: 10000,
          DEADLINE_EPOCH_TAI_MS: BigInt(Date.UTC(2027, 0, 18, 12, 15, 0)),
          LABEL: 'Disable hostile mass driver',
          DETAIL: 'Power bus severed by reactor strike',
        }),
        make('OPS', 'OPSObjective', {
          OBJECTIVE_ID: 'obj-keep-power',
          FACTION_ID: 'red',
          KIND: M.OPS.opsObjectiveKind.KEEP_POWER_ONLINE,
          STATE: M.OPS.opsObjectiveState.FAILED,
          TARGET_ENTITY_ID: 'site-fission-1',
          IS_PRIMARY: false,
          PROGRESS_BPS: 0,
          THRESHOLD_BPS: 5000,
          DEADLINE_EPOCH_TAI_MS: 0n,
          LABEL: 'Keep lunar power grid online',
          DETAIL: 'Zero kW available',
        }),
      ],
    }),
    priorOps: make('OPS', 'OPS', { ...REQUIRED.OPS }),
  },
  ORD: {
    fireMission: make('ORD', 'ORD', {
      ...REQUIRED.ORD,
      FACTION_ID: 'blue',
      KIND: M.ORD.ordKind.UNIT_FIRE_MISSION,
      ENTITY_ID: 'unit-titan-tel-1',
      PAYLOAD: make('ORD', 'ORDPayload', {
        TARGET_ENTITY_ID: 'unit-titan-tel-1',
        SECONDARY_TARGET_ID: 'site-mass-driver-1',
        STANCE: M.ORD.ordTacticalStance.AGGRESSIVE,
        NUCLEAR_AUTHORIZED: true,
        WAYPOINT_LAT_DEG: -89.42,
        WAYPOINT_LON_DEG: 128.5,
        WAYPOINT_ALT_M: 1250.0,
        PATROL_RADIUS_M: 450.0,
        WEAPON_SLOT: 1,
        NOTE: 'Authorized tactical nuclear strike on hostile mass driver',
      }),
    }),
    moveUnit: make('ORD', 'ORD', {
      ...REQUIRED.ORD,
      ORDER_ID: '0000000000000000:01J00000000000000000000002',
      FACTION_ID: 'blue',
      KIND: M.ORD.ordKind.UNIT_MOVE,
      ENTITY_ID: 'unit-aegis-1',
      PAYLOAD: make('ORD', 'ORDPayload', {
        TARGET_ENTITY_ID: 'unit-aegis-1',
        STANCE: M.ORD.ordTacticalStance.DEFENSIVE,
        WAYPOINT_LAT_DEG: -89.4,
        WAYPOINT_LON_DEG: 128.2,
        WAYPOINT_ALT_M: 1200.0,
      }),
    }),
    priorOrd: make('ORD', 'ORD', {
      ...REQUIRED.ORD,
      ORDER_ID: '0000000000000000:01J00000000000000000000003',
      KIND: M.ORD.ordKind.MANEUVER_BURN,
    }),
  },
  SIT: {
    massDriver: make('SIT', 'SIT', {
      ID: 'site-mass-driver-1',
      NAME: 'Shackleton Rim Mass Driver',
      SITE_TYPE: M.SIT.SiteType.MASS_DRIVER,
      CENTER_NAME: 'MOON',
      LATITUDE: -89.42,
      LONGITUDE: 128.5,
      ALTITUDE: 1250.0,
      POWER_OUTPUT_KW: 0.0,
      POWER_DEMAND_KW: 2400.0,
      DEPENDENCY_LINKS: [
        make('SIT', 'SITDependencyLink', {
          PROVIDER_SITE_ID: 'site-solar-field-1',
          DEPENDENCY_KIND: M.SIT.sitDependencyKind.POWER_BUS,
          MIN_POWER_KW: 1200.0,
          REQUIRED_FOR_OPS: true,
        }),
        make('SIT', 'SITDependencyLink', {
          PROVIDER_SITE_ID: 'site-fission-1',
          DEPENDENCY_KIND: M.SIT.sitDependencyKind.POWER_BUS,
          MIN_POWER_KW: 1200.0,
          REQUIRED_FOR_OPS: true,
        }),
        make('SIT', 'SITDependencyLink', {
          PROVIDER_SITE_ID: 'site-radar-1',
          DEPENDENCY_KIND: M.SIT.sitDependencyKind.FIRE_CONTROL_TRACK,
          REQUIRED_FOR_OPS: false,
        }),
      ],
    }),
    reactor: make('SIT', 'SIT', {
      ID: 'site-fission-1',
      NAME: 'Kilopower Fission Station',
      SITE_TYPE: M.SIT.SiteType.FISSION_REACTOR,
      CENTER_NAME: 'MOON',
      POWER_OUTPUT_KW: 1800.0,
      POWER_DEMAND_KW: 0.0,
    }),
    priorSite: make('SIT', 'SIT', { ID: 'site-prior-1', SITE_TYPE: M.SIT.SiteType.LAUNCH_SITE }),
  },
};

const together = (read) => {
  const ops = read('OPS', 'groundBattle');
  const priorOps = read('OPS', 'priorOps');
  assert.equal(ops.ARENA, M.OPS.opsBattleArena.GROUND_VS_GROUND);
  assert.equal(ops.MATCH_OUTCOME, M.OPS.opsMatchOutcome.BLUE_VICTORY);
  assert.equal(ops.WINNER_FACTION_ID, 'blue');
  assert.equal(ops.ROE_POLICY.ALLOW_NUCLEAR, true);
  assert.equal(ops.OBJECTIVES.length, 2);
  assert.equal(priorOps.ARENA, M.OPS.opsBattleArena.UNSPECIFIED);
  assert.equal(priorOps.MATCH_OUTCOME, M.OPS.opsMatchOutcome.IN_PROGRESS);
  assert.equal(priorOps.OBJECTIVES.length, 0);

  const ord = read('ORD', 'fireMission');
  const priorOrd = read('ORD', 'priorOrd');
  assert.equal(ord.KIND, M.ORD.ordKind.UNIT_FIRE_MISSION);
  assert.equal(ord.PAYLOAD.NUCLEAR_AUTHORIZED, true);
  assert.equal(ord.PAYLOAD.WEAPON_SLOT, 1);
  assert.equal(priorOrd.KIND, M.ORD.ordKind.MANEUVER_BURN);

  const md = read('SIT', 'massDriver');
  const priorSite = read('SIT', 'priorSite');
  assert.equal(md.SITE_TYPE, M.SIT.SiteType.MASS_DRIVER);
  assert.equal(md.POWER_DEMAND_KW, 2400.0);
  assert.equal(md.DEPENDENCY_LINKS.length, 3);
  assert.ok(Number.isNaN(priorSite.POWER_OUTPUT_KW) && Number.isNaN(priorSite.POWER_DEMAND_KW));
  assert.equal(priorSite.DEPENDENCY_LINKS.length, 0);
};

const sql = async (ingest) => {
  const sites = await ingest('SIT');
  const rows = await sites(`SELECT ID, POWER_DEMAND_KW FROM SIT WHERE SITE_TYPE = ${M.SIT.SiteType.MASS_DRIVER}`);
  assert.deepEqual(rows.map((r) => [r[0], Number(r[1])]), [['site-mass-driver-1', 2400]]);
};

const epm = 'schema/EPM/main.fbs';
assert.ok(fs.readFileSync(path.join(root, epm)).equals(execFileSync('git', ['-C', root, 'show', `v${PRIOR}:${epm}`])), '$EPM untouched');

await checkWave(wave, {
  release: '1.400.0',
  prior: PRIOR,
  cases: CASES,
  required: REQUIRED,
  control: { code: 'SIT', name: 'massDriver', field: 'POWER_DEMAND_KW' },
  together,
  sql,
});
