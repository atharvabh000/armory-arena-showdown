// @ts-nocheck
/* eslint-disable */
// Volt Arena (Arena Strike 3D) — game logic, rendering and UI.
// Recovered from the published build of the original project, so local names
// are short. Library imports below are aliased to the names this code uses.
import * as Oe from "react";
import * as T from "react/jsx-runtime";
import {
  Vector3 as B,
  Mesh as Tt,
  Group as tn,
  MeshStandardMaterial as so,
  SphereGeometry as ms,
  WebGLRenderer as Kc,
  Scene as Hc,
  PerspectiveCamera as ln,
  HemisphereLight as Zc,
  DirectionalLight as Jc,
  MeshBasicMaterial as ba,
  Box3 as Qn,
  Ray as no,
  BoxGeometry as Gi,
  CylinderGeometry as io,
  Color as ot,
  ACESFilmicToneMapping as to,
  FogExp2 as Fa,
  InstancedMesh as uf,
  Line as pf,
  Shape as Bh,
  ExtrudeGeometry as qc,
  DataTexture as kc,
  RepeatWrapping as La,
  LinearFilter as Qt,
  LinearMipmapLinearFilter as Ni,
  Object3D as $t,
  CapsuleGeometry as Xc,
  BufferGeometry as sn,
  BufferAttribute as Jn,
  LineBasicMaterial as Rh,
  IcosahedronGeometry as _c,
} from "three";
import {
  SlidersHorizontal as Kd,
  X as eo,
  RotateCcw as $d,
  Coins as wl,
  Lock as Cm,
  ArrowRight as ri,
  Vote as Dm,
  Map as Om,
  Shirt as eh,
  Zap as yo,
  Radio as Lm,
  VolumeX as Nm,
  Volume2 as Im,
  Target as Um,
  Focus as Bm,
  Users as zm,
  Crosshair as Cu,
  Activity as Fm,
  Pause as Hm,
  ChevronUp as km,
  Shield as Gm,
} from "lucide-react";
import "./volt.css";
import { attachHuman, GEAR_NAMES, FABRIC_NAMES, FIGHTER_SCALE } from "./humans";
import { createGun } from "./guns";
import { SOUND_URLS } from "./sounds";

const mt = (n, e, t) => {
  const k = typeof e != "symbol" ? e + "" : e;
  return (
    k in n ? Object.defineProperty(n, k, { enumerable: !0, configurable: !0, writable: !0, value: t }) : (n[k] = t),
    t
  );
};

const ua = (n, e, t) => n.flatMap((i, r) => e.map((s, a) => t(i, s, r + a))),
  wb = [
    [-15, -8, 5, 4, 3.5],
    [13, -5, 5, 5, 4],
    [-7, 3, 3, 6, 2.8],
    [7, 5, 3, 5, 3.2],
    [0, -8, 5, 3, 2.5],
    [-16, 11, 5, 3, 3.2],
    [14, 14, 5, 4, 2.8],
    [-4, 19, 3, 2, 2.4],
    [-12, -17, 4, 3, 2.8],
    [11, -17, 4, 3, 3.5],
    [-27, -17, 10, 5, 4.7],
    [-27, 8, 6, 11, 4.2],
    [-29, 25, 8, 6, 4],
    [-16, 29, 10, 4, 3.9],
    [25, -22, 7, 8, 4.8],
    [28, -1, 8, 6, 4.2],
    [28, 22, 9, 5, 4.8],
    [18, 29, 7, 4, 3.2],
    [-18, -30, 8, 5, 4.6],
    [15, -30, 8, 5, 4.6],
    [-5, -26, 3, 6, 3],
    [5, -26, 3, 6, 3],
    [4, 28, 5, 3, 1.25],
  ],
  Ab = [
    {
      id: "foundry",
      name: "The Foundry",
      description: "Reactor halls and wide industrial lanes.",
      limit: 64,
      sky: 2437693,
      ground: 5002325,
      color: 5698524,
      accent: 11757121,
      cover: [
        ...wb.map(([n, e, t, i, r]) => [n * 1.46, e * 1.46, t * 1.32, i * 1.32, r]),
        [-48, 2, 8, 18, 6],
        [48, 1, 10, 22, 7],
        [-44, -47, 13, 10, 5],
        [44, 45, 13, 14, 5],
      ],
      sectors: ["Reactor Core", "Turbine Hall", "Freight Yard", "South Dock", "Transfer Concourse"],
    },
    {
      id: "city",
      name: "City",
      description: "Downtown towers, a central boulevard, and narrow cross streets.",
      limit: 80,
      sky: 3422280,
      ground: 3554888,
      color: 11968767,
      accent: 7499920,
      cover: [
        ...ua([-59, -35, -13, 13, 35, 59], [-55, -29, 2, 33, 58], (n, e, t) => [n, e, 12 + (t % 3) * 2, 14 + (t % 2) * 3, 8 + (t % 6) * 4]),
        [-3, 12, 2, 6, 1.35],
        [2, -13, 2, 6, 1.35],
        [24, 15, 6, 2, 1.35],
      ],
      sectors: ["North Avenue", "West Blocks", "Market District", "South Station", "Central Boulevard"],
    },
    {
      id: "harbour",
      name: "Harbour",
      description: "Container stacks, cargo cranes, and an exposed quayside.",
      limit: 76,
      sky: 4350065,
      ground: 5003613,
      color: 7522559,
      accent: 12809286,
      cover: [
        ...ua([-57, -37, -17, 18, 40, 59], [-48, -25, 1, 27, 48], (n, e, t) => [n, e, 7 + (t % 3) * 2, 13, 3 + (t % 3) * 2.4]),
        [-20, -62, 24, 5, 4],
        [29, 60, 24, 6, 4],
      ],
      sectors: ["North Pier", "Container Yard", "Crane Row", "South Quay", "Cargo Crossing"],
    },
    {
      id: "quarry",
      name: "Redstone Quarry",
      description: "Rock corridors and exposed stretches of red desert.",
      limit: 82,
      sky: 8743513,
      ground: 9660231,
      color: 16761479,
      accent: 10834740,
      cover: [
        ...ua([-61, -35, -9, 19, 48, 65], [-59, -34, -7, 20, 47, 62], (n, e, t) => [
          n + ((t % 4) - 1.5) * 3,
          e + (t % 3) * 2,
          8 + (t % 4) * 3,
          7 + (t % 3) * 3,
          2 + (t % 5) * 2,
        ]),
        [-2, 30, 8, 4, 1.25],
      ],
      sectors: ["Rim Road", "West Cut", "East Pit", "Loading Camp", "Red Basin"],
    },
    {
      id: "outpost",
      name: "Frostline Outpost",
      description: "Snowfields, field shelters, and a remote communications station.",
      limit: 78,
      sky: 7506844,
      ground: 10464435,
      color: 11859967,
      accent: 4815244,
      cover: [
        ...ua([-55, -27, 0, 26, 55], [-54, -29, 3, 28, 54], (n, e, t) => [n, e, 7 + (t % 4) * 4, 7 + (t % 3) * 3, 2.5 + (t % 3) * 2]),
        [-14, 13, 3, 11, 1.25],
        [37, -13, 12, 3, 1.25],
      ],
      sectors: ["Relay Ridge", "West Barracks", "Generator Field", "Snowfield", "Outpost Crossing"],
    },
  ],
  Ti = Ab.map((n) => {
    const e = [];
    for (let t = -n.limit + 8; t <= n.limit - 8; t += 8)
      for (let i = -n.limit + 8; i <= n.limit - 8; i += 8)
        n.cover.some(([r, s, a, o]) => Math.abs(i - r) < a / 2 + 1.5 && Math.abs(t - s) < o / 2 + 1.5) || e.push([i, t]);
    return { ...n, spawns: e };
  }),
  Tb = Ti[0];
function Pb(n, e, t) {
  const i = n.limit;
  return n.sectors[t < -0.48 * i ? 0 : e < -0.5 * i ? 1 : e > 0.5 * i ? 2 : t > 0.59 * i ? 3 : 4];
}
function Rb(n, e = Math.random) {
  const t = { foundry: 0, city: 0, harbour: 0, quarry: 0, outpost: 0 };
  t[n]++;
  for (let s = 0; s < 5; s++) t[Ti[Math.floor(e() * Ti.length)].id]++;
  const i = Math.max(...Object.values(t)),
    r = t[n] === i ? n : Ti.find((s) => t[s.id] === i).id;
  return { ballots: t, map: Ti.find((s) => s.id === r) };
}
const bi = {
    forward: "Move forward",
    back: "Move back",
    left: "Strafe left",
    right: "Strafe right",
    jump: "Jump",
    slide: "Slide / Crouch",
    focus: "Focus aim",
    fire: "Fire",
    reload: "Recharge",
  },
  Pi = Object.keys(bi),
  ai = {
    sensitivity: 100,
    fov: 77,
    motion: !0,
    aimAssist: !0,
    quality: "detail",
    bindings: {
      forward: "KeyW",
      back: "KeyS",
      left: "KeyA",
      right: "KeyD",
      jump: "Space",
      slide: "KeyC",
      focus: "Mouse2",
      fire: "Mouse0",
      reload: "KeyR",
    },
  },
  ip = "volt-arena-settings-v2",
  Cb = {
    Space: "Space",
    ShiftLeft: "Left Shift",
    ShiftRight: "Right Shift",
    ControlLeft: "Left Ctrl",
    ControlRight: "Right Ctrl",
    AltLeft: "Left Alt",
    AltRight: "Right Alt",
    Mouse0: "LMB",
    Mouse1: "MMB",
    Mouse2: "RMB",
    Mouse3: "Mouse 4",
    Mouse4: "Mouse 5",
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→",
    Escape: "Esc",
  },
  Tn = (n) => Cb[n] ?? n.replace(/^(Key|Digit|Numpad)/, n.startsWith("Numpad") ? "Num " : ""),
  $c = (n) =>
    /^(Key[A-Z]|Digit[0-9]|Numpad[0-9]|Arrow(Up|Down|Left|Right)|Space|Backspace|Enter|(Shift|Control|Alt)(Left|Right)|Minus|Equal|Bracket(Left|Right)|Backslash|Semicolon|Quote|Comma|Period|Slash|Backquote|Mouse[0-4])$/.test(
      n,
    ),
  Jf = (n, e, t, i) => (typeof n == "number" && Number.isFinite(n) ? Math.max(e, Math.min(t, n)) : i);
function Db(n, e, t) {
  if (!$c(t)) return n;
  const i = { ...n.bindings },
    r = Pi.find((s) => s !== e && i[s] === t);
  return (r && (i[r] = i[e]), (i[e] = t), { ...n, bindings: i });
}
function Ob() {
  try {
    const n = JSON.parse(localStorage.getItem(ip) ?? "null");
    if (!n || typeof n != "object") return ai;
    const e = n.bindings,
      t = e && Pi.every((i) => typeof e[i] == "string" && $c(e[i])) && new Set(Pi.map((i) => e[i])).size === Pi.length;
    return {
      aimAssist: n.aimAssist !== !1,
      sensitivity: Jf(n.sensitivity, 20, 220, ai.sensitivity),
      fov: Jf(n.fov, 60, 100, ai.fov),
      motion: typeof n.motion == "boolean" ? n.motion : ai.motion,
      quality: n.quality === "smooth" ? "smooth" : "detail",
      bindings: t ? Object.fromEntries(Pi.map((i) => [i, e[i]])) : ai.bindings,
    };
  } catch {
    return ai;
  }
}
function Lb(n) {
  try {
    localStorage.setItem(ip, JSON.stringify(n));
  } catch {}
}
const rp = ["SMG", "AR", "Shotgun", "Sniper", "Melee"],
  // name, category, model, damage, interval (s), magazine, range, pellets, spread, reload (s), shot sound, reload sound
  GUNS = [
    ["MP40", "SMG", "0-0", 20, 0.115, 32, 28, 1, 0.028, 1.7, "mp40", "smg"],
    ["UMP", "SMG", "0-7", 22, 0.1, 25, 30, 1, 0.027, 1.7, "ump", "smg"],
    ["Thompson", "SMG", "0-6", 21, 0.085, 50, 27, 1, 0.036, 1.7, "thompson", "smg"],
    ["Skorpion", "SMG", "0-1", 15, 0.07, 20, 22, 1, 0.038, 1.7, "skorpion", "smg"],
    ["MP5", "SMG", "0-5", 18, 0.075, 30, 30, 1, 0.026, 1.7, "mp5", "smg"],
    ["AN94", "AR", "1-0", 27, 0.1, 30, 58, 1, 0.016, 1.7, "an94", "rifle"],
    ["AK47", "AR", "1-8", 33, 0.1, 30, 54, 1, 0.024, 1.7, "ak47", "rifle"],
    ["XM8", "AR", "1-7", 26, 0.08, 30, 56, 1, 0.017, 1.7, "xm8", "rifle"],
    ["PARAFAL", "AR", "1-10", 36, 0.13, 20, 62, 1, 0.018, 1.7, "parafal", "rifle"],
    ["Kar98k", "Sniper", "3-0", 82, 1.15, 5, 95, 1, 0.004, 2.4, "kar98k", "bolt"],
    ["AWM", "Sniper", "3-1", 100, 1.35, 5, 110, 1, 0.003, 2.4, "awm", "bolt"],
    ["M82B", "Sniper", "3-9", 95, 0.75, 10, 120, 1, 0.006, 2.4, "m82b", "bolt"],
    ["M1887", "Shotgun", "2-10", 20, 0.85, 5, 22, 7, 0.11, 1.9, "m1887", "lever"],
    ["M1014", "Shotgun", "2-2", 15, 0.38, 7, 24, 7, 0.1, 2.6, "m1014", "shells"],
    ["Trogon", "Shotgun", "2-8", 17, 0.5, 6, 30, 7, 0.07, 2.3, "trogon", "magshotgun"],
    ["MAG-7", "Shotgun", "2-4", 14, 0.55, 5, 20, 7, 0.12, 2.3, "mag7", "magshotgun"],
  ],
  MELEE = ["Combat Knife", "Telescopic Baton", "Bowie Knife", "Bayonet", "Tomahawk", "Fire Axe", "Machete", "Straight Sword", "Sledgehammer", "Curved Sword"],
  Yf = [6083773, 15376504, 10598615, 10787798, 12309632, 13596788, 14399874, 9422555, 13224126, 14799747],
  zi = [
    ...GUNS.map(([name, category, id, damage, interval, capacity, range, pellets, spread, reload, sound, reloadSound], i) => ({
      id,
      name,
      category,
      damage,
      interval,
      capacity,
      range,
      pellets,
      spread,
      reload,
      price: name === "AK47" ? 0 : 150 + i * 25,
      tint: Yf[i % Yf.length],
      variant: i % 10,
      sound: "shot-" + sound,
      reloadSound: "reload-" + reloadSound,
    })),
    ...MELEE.map((name, i) => ({
      id: `4-${i}`,
      name,
      category: "Melee",
      damage: 52 + (i % 4) * 4,
      interval: 0.53 * (1 + (i % 4) * 0.07 - (i % 2) * 0.12),
      capacity: 0,
      range: 2.85 * (1 + (i % 3) * 0.08),
      pellets: 1,
      spread: 0,
      reload: 0,
      price: 75 + i * 40,
      tint: Yf[(i + 8) % Yf.length],
      variant: i,
    })),
  ],
  BOT_NAMES = ["AYUSH", "RUDRA", "ANSH", "ARJUN", "KABIR", "VIHAAN", "AARAV", "ISHAAN", "DHRUV", "KARAN", "ROHAN", "YASH", "ADITYA", "VEER", "DEV", "RAGHAV", "KUNAL", "NIKHIL", "SAHIL", "TANISH"],
  pick = (n) => Math.floor(Math.random() * n),
  shuffled = (a) => {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = pick(i + 1);
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  },
  gs = zi.find((n) => n.price === 0),
  Va = (n) => zi.find((e) => e.id === n) ?? gs,
  Ub = [160, 115, 85, 60, 40, 25],
  Qf = { coins: 0, owned: zi.filter((n) => n.price === 0).map((n) => n.id), equipped: gs.id },
  sp = "volt-arena-arsenal-v1";
function Bb() {
  try {
    const n = JSON.parse(localStorage.getItem(sp) ?? "null");
    if (!n || !Array.isArray(n.owned)) return FREE_GUNS ? { ...Qf, owned: zi.map((t) => t.id) } : Qf;
    const e = zi.filter((t) => FREE_GUNS || t.price === 0 || n.owned.includes(t.id)).map((t) => t.id);
    return {
      coins: Number.isSafeInteger(n.coins) && n.coins >= 0 ? n.coins : 0,
      owned: e,
      equipped: e.includes(n.equipped) ? n.equipped : gs.id,
    };
  } catch {
    return FREE_GUNS ? { ...Qf, owned: zi.map((t) => t.id) } : Qf;
  }
}
function zb(n) {
  try {
    localStorage.setItem(sp, JSON.stringify(n));
  } catch {}
}
function Fb(n, e) {
  return n.owned.includes(e.id) || e.price > n.coins ? n : { ...n, coins: n.coins - e.price, owned: [...n.owned, e.id] };
}
const Hb = 300,
  ci = ["YOU", "AYUSH", "RUDRA", "ANSH", "ARJUN", "KABIR"],
  eu = ["#56f3dc", "#ff8464", "#b9a4ff", "#fcd472", "#77baff", "#fd9eca"],
  Wr = 1.05,
  BOT_RELOAD = 1.7,
  kb = 18, // everyone always runs; there is no sprint key
  FREE_GUNS = !0, // testing: every weapon is unlocked
  ap = 21.6,
  Mi = (n, e, t, i, r, s) => new Qn(new B(n, e, t), new B(i, r, s)),
  Kf = (n, e, t, i) => e > n.min.x - i && e < n.max.x + i && t > n.min.z - i && t < n.max.z + i,
  Ei = new B(),
  $f = new no(),
  Kr = (n, e = n.eye) => n.pos.clone().add(new B(0, e, 0)),
  ed = (n, e, t) => {
    const i = e.distanceTo(t);
    return ($f.set(e, t.clone().sub(e).normalize()), !n.some((r) => $f.intersectBox(r, Ei) && Ei.distanceTo(e) < i - 0.15));
  },
  td = (n, e = 0) => new B(-Math.sin(n) * Math.cos(e), Math.sin(e), -Math.cos(n) * Math.cos(e)),
  jr = (n, e) => 1 - Math.exp(-n * e),
  nd = (n, e) => Math.atan2(Math.sin(e - n), Math.cos(e - n)),
  $o = (n) => Kr(n, n.eye * 0.8);
class id {
  constructor(e = gs, t = Tb) {
    mt(
      this,
      "actors",
      ci.map((e, t) => ({
        id: t,
        pos: new B(),
        yaw: 0,
        hp: 100,
        kills: 0,
        deaths: 0,
        damage: 0,
        respawn: 0,
        shield: 0,
        cooldown: 0,
        eye: 1.76,
        vy: 0,
        lift: 0,
        shots: 0,
        reloading: 0,
        pace: 0,
        sliding: 0,
        recoil: 0,
      })),
    );
    mt(this, "beams", []);
    mt(this, "time", Hb);
    mt(this, "elapsed", 0);
    mt(this, "pitch", 0);
    mt(this, "ammo", 24);
    mt(this, "reload", 0);
    mt(this, "hit", 0);
    mt(this, "hurt", 0);
    mt(this, "recoil", 0);
    mt(this, "velocityY", 0);
    mt(this, "velocity", new B());
    mt(this, "slide", 0);
    mt(this, "sprint", !1);
    mt(this, "crouch", !1);
    mt(this, "focus", !1);
    mt(this, "winner", null);
    mt(this, "feed", []);
    mt(this, "jumpHeld", !1);
    mt(this, "slideHeld", !1);
    mt(this, "slideCooldown", 0);
    mt(this, "grounded", !0);
    mt(this, "slideDirection", new B());
    mt(this, "weapon");
    mt(this, "damageEvents", []);
    mt(this, "shotCount", 0);
    mt(this, "hitCount", 0);
    mt(this, "map");
    mt(this, "covers");
    mt(this, "solids");
    mt(this, "impacts", []);
    ((this.weapon = e),
      (this.map = t),
      (this.covers = t.cover.map(([s, a, o, l, c]) => Mi(s - o / 2, 0, a - l / 2, s + o / 2, c, a + l / 2))));
    const i = t.limit,
      r = i + 2;
    ((this.solids = [
      ...this.covers,
      Mi(-r, 0, -r, -i, 14, r),
      Mi(i, 0, -r, r, 14, r),
      Mi(-i, 0, -r, i, 14, -i),
      Mi(-i, 0, i, i, 14, r),
      Mi(-r, -1, -r, r, 0, r),
    ]),
      this.actors.forEach((s) => this.spawn(s, !0)));
    // Each match the rivals get new names, looks and guns.
    const names = shuffled(BOT_NAMES),
      ops = shuffled(vs.map((s, a) => a)),
      guns = zi.filter((s) => s.capacity);
    this.actors.forEach((s) => {
      s.id &&
        ((ci[s.id] = names[s.id]),
        (s.look = { operator: ops[s.id], suit: pick(xr.length), trim: pick(Ss.length), gear: pick(tu.length), fabric: pick(FABRIC_NAMES.length) }),
        (s.weapon = guns[pick(guns.length)]));
    });
  }
  accessible(e, t, i = 0, r = 0.42) {
    return (
      Math.abs(e) < this.map.limit - r &&
      Math.abs(t) < this.map.limit - r &&
      !this.covers.some((s) => i < s.max.y - 0.001 && Kf(s, e, t, r))
    );
  }
  support(e, t, i) {
    return this.covers.reduce((r, s) => (s.max.y <= i + 0.002 && Kf(s, e, t, 0.35) ? Math.max(r, s.max.y) : r), 0);
  }
  get player() {
    return this.actors[0];
  }
  get rows() {
    return [...this.actors].sort((e, t) => t.kills - e.kills || e.deaths - t.deaths || t.damage - e.damage || e.id - t.id);
  }
  snapshot() {
    return {
      time: this.time,
      health: this.player.hp,
      ammo: this.ammo,
      reload: this.reload > 0,
      respawn: this.player.respawn,
      hit: this.hit,
      hurt: this.hurt,
      rows: this.rows.map(({ id: e, kills: t, deaths: i, damage: r }) => ({ id: e, kills: t, deaths: i, damage: r })),
      feed: [...this.feed],
      winner: this.winner,
      sector: Pb(this.map, this.player.pos.x, this.player.pos.z),
      impacts: this.impacts.map((e) => ({
        id: e.id,
        angle: Math.atan2(e.x - this.player.pos.x, -(e.z - this.player.pos.z)) + this.player.yaw,
        opacity: Math.min(1, 1.55 - (this.elapsed - e.time) * 1.55),
      })),
      stance: this.slide > 0 ? "SLIDING" : this.sprint ? "RUNNING" : this.crouch ? "CROUCHED" : this.focus ? "FOCUSED" : "READY",
    };
  }
  spawn(e, t = !1) {
    const i = this.map.spawns.map((a) => ({ p: a, room: this.room(a, e) })).sort((a, o) => o.room - a.room),
      [r, s] = i[Math.floor(Math.random() * Math.min(12, i.length))].p;
    (e.pos.set(r, 0, s),
      (e.yaw = Math.atan2(r, s)),
      (e.hp = 100),
      (e.respawn = 0),
      (e.shield = t ? 0 : 1.2),
      (e.cooldown = 0.25 + Math.random() * 0.5),
      (e.eye = 1.76),
      (e.vy = 0),
      (e.lift = 0),
      (e.shots = 0),
      (e.reloading = 0),
      (e.pace = 0),
      (e.sliding = 0),
      (e.recoil = 0),
      e.id ||
        ((this.ammo = this.weapon.capacity),
        (this.damageEvents = []),
        (this.impacts = []),
        (this.reload = 0),
        (this.velocityY = 0),
        this.velocity.set(0, 0, 0),
        (this.pitch = 0),
        (this.slide = 0),
        (this.slideCooldown = 0),
        (this.sprint = !1),
        (this.crouch = !1),
        (this.focus = !1),
        (this.grounded = !0),
        (this.recoil = 0)));
  }
  room([e, t], i) {
    return Math.min(
      ...this.actors.filter((r) => r !== i && r.hp > 0 && r.pos.lengthSq() > 0).map((r) => Math.hypot(e - r.pos.x, t - r.pos.z)),
    );
  }
  move(e, t, i) {
    const { pos: r } = e,
      s = this.accessible(r.x + t, r.z, r.y);
    s && (r.x += t);
    const a = this.accessible(r.x, r.z + i, r.y);
    return (a && (r.z += i), { canX: s, canZ: a });
  }
  fire(e, t) {
    const i = Kr(e),
      r = this.weapon,
      s = e.id === 0,
      a = s && r.category === "Melee",
      o = new Map(),
      l = s ? r.pellets : 1;
    s && this.shotCount++;
    for (let c = 0; c < l; c++) {
      const u = t.clone();
      if (s && !a && (c > 0 || l === 1)) {
        const m = r.spread * (this.focus ? 0.7 : 1);
        ((u.x += (Math.random() - 0.5) * m * 2), (u.y += (Math.random() - 0.5) * m * 2), (u.z += (Math.random() - 0.5) * m * 2));
      }
      const h = new no(i, u.normalize());
      let d = s ? r.range : 68;
      for (const m of this.solids) h.intersectBox(m, Ei) && (d = Math.min(d, Ei.distanceTo(i)));
      let f;
      for (const m of this.actors) {
        if (m === e || m.hp <= 0) continue;
        const { x, y: g, z: p } = m.pos,
          y = a ? 0.78 : 0.54;
        h.intersectBox(Mi(x - y, g + 0.05, p - y, x + y, g + m.eye + 0.36, p + y), Ei) &&
          Ei.distanceTo(i) < d &&
          ((f = m), (d = Ei.distanceTo(i)));
      }
      (!a && (c === 0 || c < 4) && this.beams.push({ from: i, to: h.at(d, new B()), age: 0.14, color: eu[e.id], owner: e.id }),
        f &&
          f.shield <= 0 &&
          o.set(
            f,
            (o.get(f) ?? 0) + (s ? Math.max(1, Math.round(r.damage * (r.category === "Shotgun" ? Math.max(0.35, 1 - d / 30) : 1))) : 13),
          ));
    }
    for (const [c, u] of o) {
      const h = Math.min(u, c.hp);
      ((c.hp -= h),
        (e.damage += h),
        s &&
          ((this.hit = 0.19), this.damageEvents.push({ id: ++this.hitCount, amount: h, position: Kr(c, c.eye + 0.7), time: this.elapsed })),
        c.id ||
          ((this.hurt = 0.26),
          (this.impacts = [...this.impacts.filter((d) => d.id !== e.id), { id: e.id, x: e.pos.x, z: e.pos.z, time: this.elapsed }])),
        c.hp || (e.kills++, c.deaths++, (c.respawn = 2.5), (this.feed = [`${ci[e.id]}  ›  ${ci[c.id]}`, ...this.feed].slice(0, 4))));
    }
  }
  bot(e, t) {
    const i = Kr(e),
      r = this.actors.filter((m) => m !== e && m.hp > 0).sort((m, x) => e.pos.distanceToSquared(m.pos) - e.pos.distanceToSquared(x.pos)),
      s = r.find((m) => ed(this.covers, i, $o(m))),
      a = s ?? r[0];
    if (!a) {
      e.pace = 0;
      return;
    }
    const o = a.pos.clone().sub(e.pos);
    o.y = 0;
    const l = o.length();
    if (l < 0.1) {
      e.pace = 0;
      return;
    }
    const c = Math.atan2(-o.x, -o.z);
    if (((e.yaw += nd(e.yaw, c) * jr(12, t)), (e.reloading = Math.max(0, e.reloading - t)), s && l < 34 && e.cooldown <= 0 && e.reloading <= 0)) {
      const m = $o(s).sub(i),
        x = 0.04 * l + 0.25;
      ((m.x += (Math.random() - 0.5) * x),
        (m.y += (Math.random() - 0.5) * x),
        (m.z += (Math.random() - 0.5) * x),
        this.fire(e, m.normalize()),
        (e.recoil = 1),
        (e.cooldown = 0.26 + Math.random() * 0.42),
        ++e.shots >= 12 && ((e.shots = 0), (e.reloading = BOT_RELOAD)));
    }
    o.normalize();
    let u = o.clone().multiplyScalar(s ? (l > 12 ? 0.85 : l < 4 ? -0.5 : 0.18) : 1);
    if (
      (u.add(new B(-o.z, 0, o.x).multiplyScalar(Math.sin(this.elapsed * 1.7 + e.id * 1.7) * (s ? 0.65 : 0.21))),
      !this.accessible(e.pos.x + u.x * 1.45, e.pos.z + u.z * 1.45))
    ) {
      const m = Math.atan2(u.z, u.x);
      for (let x = 1; x <= 7; x++) {
        const g = m + x * 0.43 * (e.id % 2 ? 1 : -1),
          p = Math.cos(g),
          y = Math.sin(g);
        if (this.accessible(e.pos.x + p * 1.65, e.pos.z + y * 1.65)) {
          u = new B(p, 0, y);
          break;
        }
      }
    }
    e.sliding <= 0 && l > 10 && l < 22 && e.pace > 8 && Math.random() < t * 0.34 && (e.sliding = Wr);
    const h = e.sliding > 0 ? 10.4 + (17.2 * e.sliding) / Wr : s ? 10.7 : 18,
      d = e.pos.x,
      f = e.pos.z;
    const grounded = e.lift <= 0.001;
    grounded && e.sliding <= 0 && e.pace > 8 && Math.random() < t * 0.22 && (e.vy = 7.1);
    this.move(e, u.x * t * h, u.z * t * h);
    const floor = this.support(e.pos.x, e.pos.z, e.pos.y);
    ((e.vy -= 19 * t), (e.pos.y = Math.max(floor, e.pos.y + e.vy * t)), (e.lift = e.pos.y - floor), e.lift <= 0 && (e.vy = 0));
    ((e.eye += ((e.sliding > 0 ? 1.02 : 1.76) - e.eye) * jr(14, t)),
      (e.pace = t > 0 ? Math.hypot(e.pos.x - d, e.pos.z - f) / t : 0));
  }
  assist(e, t, lock) {
    const i = this.player,
      r = Kr(i);
    let s = lock ? 0.62 : 0.34,
      a = 0,
      o = 0;
    for (const c of this.actors) {
      if (!c.id || !c.hp || c.shield > 0) continue;
      const u = $o(c),
        h = u.clone().sub(r);
      if (h.length() > Math.min(this.weapon.range, 65)) continue;
      const d = nd(i.yaw, Math.atan2(-h.x, -h.z)),
        f = Math.atan2(h.y, Math.hypot(h.x, h.z)) - this.pitch,
        m = Math.hypot(d, f);
      m >= s || !ed(this.covers, r, u) || ((s = m), (a = d), (o = f));
    }
    const l = jr(lock ? 22 : t ? 10 : 7, e);
    ((i.yaw += a * l), (this.pitch += o * l));
  }
  updatePlayer(e, t, i) {
    const r = this.player,
      s = (p) => {
        var y;
        return ((y = t.actions) == null ? void 0 : y.has(p)) || t.keys.has(i.bindings[p]);
      },
      a = i.sensitivity * 22e-6 * (this.focus ? 0.64 : 1);
    ((r.yaw -= t.dx * a),
      (this.pitch = Math.max(-1.42, Math.min(1.42, this.pitch - t.dy * a))),
      i.aimAssist && this.assist(e, !!t.touch, s("focus") || s("fire")));
    const o = Math.max(-1, Math.min(1, Number(s("forward")) - Number(s("back")) + (t.moveY ?? 0))),
      l = Math.max(-1, Math.min(1, Number(s("right")) - Number(s("left")) + (t.moveX ?? 0))),
      c = td(r.yaw)
        .multiplyScalar(o)
        .addScaledVector(new B(Math.cos(r.yaw), 0, -Math.sin(r.yaw)), l)
        .normalize()
        .multiplyScalar(Math.min(1, Math.hypot(o, l))),
      u = s("jump"),
      h = s("slide");
    ((this.slide = Math.max(0, this.slide - e)),
      (this.slideCooldown = Math.max(0, this.slideCooldown - e)),
      h &&
        !this.slideHeld &&
        this.velocity.length() > 2.5 &&
        this.grounded &&
        this.slideCooldown === 0 &&
        ((this.slide = Wr), (this.slideCooldown = Wr + 0.16), this.slideDirection.copy(this.velocity).normalize()),
      u && !this.jumpHeld && this.grounded && ((this.velocityY = 7.1), (this.grounded = !1), (this.slide = 0)),
      (this.slideHeld = h),
      (this.jumpHeld = u),
      (this.crouch = h || this.slide > 0),
      (this.focus = s("focus") && this.slide <= 0),
      (this.sprint = !this.crouch && !this.focus && !s("fire") && this.reload <= 0 && this.velocity.length() > 11));
    const d = this.crouch ? 6.2 : this.focus ? 8.2 : kb;
    this.slide > 0
      ? this.velocity.copy(this.slideDirection).multiplyScalar(10.4 + (17.2 * this.slide) / Wr)
      : this.velocity.lerp(c.multiplyScalar(d), jr(this.grounded ? (o || l ? 13 : 17) : 4, e));
    const f = this.move(r, this.velocity.x * e, this.velocity.z * e);
    (f.canX || (this.velocity.x = 0), f.canZ || (this.velocity.z = 0), this.slide > 0 && !f.canX && !f.canZ && (this.slide = 0));
    const m = this.support(r.pos.x, r.pos.z, r.pos.y);
    ((this.velocityY -= 19 * e),
      (r.pos.y = Math.max(m, r.pos.y + this.velocityY * e)),
      (this.grounded = r.pos.y === m),
      this.grounded && (this.velocityY = 0),
      (r.eye += ((this.slide > 0 ? 0.84 : this.crouch ? 1.04 : 1.76) - r.eye) * jr(15, e)),
      (r.pace = this.velocity.length()));
    const x = this.weapon;
    this.reload > 0 && ((this.reload -= e), this.reload <= 0 && (this.ammo = x.capacity));
    const g = s("fire");
    (x.capacity && this.reload <= 0 && this.ammo < x.capacity && (s("reload") || (g && !this.ammo)) && (this.reload = x.reload),
      g &&
        this.reload <= 0 &&
        (this.ammo || !x.capacity) &&
        !r.cooldown &&
        (x.capacity && this.ammo--, (r.cooldown = x.interval), (this.recoil = 1), this.fire(r, td(r.yaw, this.pitch))));
  }
  advanceClock(e) {
    this.winner === null && ((this.time = Math.max(0, this.time - e)), this.time === 0 && (this.winner = this.rows[0].id));
  }
  step(e, t, i = ai) {
    if (this.winner === null) {
      ((e = Math.min(e, this.time)),
        (this.elapsed += e),
        (this.time = Math.max(0, this.time - e)),
        (this.impacts = this.impacts.filter((r) => this.elapsed - r.time < 1)),
        (this.hit = Math.max(0, this.hit - e)),
        (this.hurt = Math.max(0, this.hurt - e)),
        (this.recoil *= Math.exp(-13 * e)),
        (this.damageEvents = this.damageEvents.filter((r) => this.elapsed - r.time < 0.8)),
        (this.beams = this.beams.filter((r) => (r.age -= e) > 0)));
      for (const r of this.actors)
        ((r.sliding = Math.max(0, r.sliding - e)),
          (r.recoil *= Math.exp(-16 * e)),
          (r.cooldown = Math.max(0, r.cooldown - e)),
          (r.shield = Math.max(0, r.shield - e)),
          !r.hp && (r.respawn -= e) <= 0 && this.spawn(r));
      this.player.hp > 0 && this.updatePlayer(e, t, i);
      for (let r = 1; r < this.actors.length && this.winner === null; r++) this.actors[r].hp && this.bot(this.actors[r], e);
      this.advanceClock(0);
    }
  }
}
const vs = ["Reed", "Vale", "Atlas", "Morrow", "Sable", "North", "Rook", "Nyx", "Kestrel", "Juno", "Dax", "Wren", "Orion", "Lark", "Brandt", "Ivy"],
  op = [12750189, 11038805, 7687224, 14000776, 9461059, 14858134, 6833202, 12289645],
  xr = [
    ["Graphite", 3753033],
    ["Olive", 5399619],
    ["Sand", 10653298],
    ["Marine", 3627123],
    ["Crimson", 7947594],
    ["Frost", 10136500],
    ["Violet", 6641784],
    ["Ochre", 9725507],
    ["Glacier", 4946304],
    ["Cinder", 5919053],
  ],
  Ss = [
    ["Slate", 3490379],
    ["Copper", 12418384],
    ["Teal", 5883323],
    ["Ivory", 13487296],
    ["Amber", 14265952],
    ["Plum", 9468071],
    ["Ice", 8759771],
    ["Scarlet", 12146517],
  ],
  tu = GEAR_NAMES,
  vc = { operator: 0, suit: 0, trim: 2, gear: 0, fabric: 0 },
  lp = "volt-operator-look-v1",
  fa = (n, e) => (typeof n == "number" && Number.isInteger(n) && n >= 0 && n < e ? n : 0);
function Gb() {
  try {
    const n = JSON.parse(localStorage.getItem(lp) ?? "null");
    return n
      ? { operator: fa(n.operator, vs.length), suit: fa(n.suit, xr.length), trim: fa(n.trim, Ss.length), gear: fa(n.gear, tu.length), fabric: fa(n.fabric, FABRIC_NAMES.length) }
      : vc;
  } catch {
    return vc;
  }
}
function Xb(n) {
  try {
    localStorage.setItem(lp, JSON.stringify(n));
  } catch {}
}
const Vb = (n) => ({ operator: (n * 3 + 1) % vs.length, suit: (n * 3) % xr.length, trim: (n + 2) % Ss.length, gear: (n * 2 + 3) % tu.length, fabric: n % FABRIC_NAMES.length }),
  Yt = (n, e = 0.12, t = 0.57) => new so({ color: n, metalness: e, roughness: t });
function el(n, e, t, i, r) {
  const s = new Tt(e, t);
  return (s.position.set(i[0], i[1], i[2]), r && s.scale.set(r[0], r[1], r[2]), n.add(s), s);
}
function cp() {
  const n = new ms(1, 16, 12),
    e = new Gi(1, 1, 1),
    t = new io(1, 1, 1, 14);
  return {
    box: (i, r, s, a, o, l, c, u) => el(i, e, r, [s, a, o], [l, c, u]),
    oval: (i, r, s, a, o, l, c, u) => el(i, n, r, [s, a, o], [l, c, u]),
    tube: (i, r, s, a, o) => {
      const l = new B(s[0], s[1], s[2]),
        u = new B(a[0], a[1], a[2]).clone().sub(l),
        h = el(i, t, r, l.addScaledVector(u, 0.5).toArray(), [o, u.length(), o]);
      return (h.quaternion.setFromUnitVectors(new B(0, 1, 0), u.normalize()), h);
    },
    disposeUnused: (i) => {
      const r = new Set();
      i.traverse((s) => {
        s instanceof Tt && r.add(s.geometry);
      });
      for (const s of [n, e, t]) r.has(s) || s.dispose();
    },
  };
}
function nu(n) {
  const e = new tn(),
    { box: t, tube: i, disposeUnused: r } = cp(),
    s = Yt(2106923, 0.65),
    a = Yt(9016989, 0.83, 0.31),
    o = Yt(n.tint, 0.35),
    l = Yt(3290425, 0.06),
    c = Yt(12558971, 0.7),
    u = Yt(6538686, 0.64, 0.19);
  if (n.category === "Melee") {
    const h = n.variant,
      d = [0.38, 0.66, 0.49, 0.45, 0.62, 0.67, 0.74, 0.56, 0.81, 0.95][h];
    i(e, l, [0, -0.28, 0.13], [0, -0.02, 0.13], 0.048);
    for (let f = 0; f < 7; f++) i(e, s, [0, -0.26 + f * 0.033, 0.13], [0, -0.247 + f * 0.033, 0.13], 0.052);
    if (h === 1 || h === 8)
      if ((i(e, a, [0, -0.02, 0.13], [0, d - 0.19, 0.13], 0.034), h === 8))
        (t(e, s, 0, d - 0.17, 0.13, 0.34, 0.14, 0.13),
          t(e, a, 0.14, d - 0.17, 0.13, 0.07, 0.15, 0.14),
          t(e, a, -0.14, d - 0.17, 0.13, 0.07, 0.15, 0.14));
      else for (let f = 0; f < 5; f++) i(e, f % 2 ? o : s, [0, 0.16 + f * 0.068, 0.13], [0, 0.2 + f * 0.068, 0.13], 0.048);
    else {
      const f = new Bh();
      (f.moveTo(-0.037, 0),
        f.lineTo(-0.049, d * 0.52),
        f.quadraticCurveTo(h === 2 || h === 4 ? -0.2 : -0.042, d * 0.83, h === 4 ? -0.23 : h === 5 ? 0.18 : -0.015, d),
        f.quadraticCurveTo(h === 4 ? 0.11 : 0.072, d * 0.93, 0.054, d * 0.55),
        f.lineTo(0.037, 0),
        f.closePath());
      const m = new Tt(
        new qc(f, { depth: 0.021, bevelEnabled: !0, bevelThickness: 0.008, bevelSize: 0.01, bevelSegments: 2, steps: 1 }),
        a,
      );
      if (
        ((m.position.z = 0.12),
        e.add(m),
        t(e, o, 0, 0.014, 0.13, 0.19 + h * 0.009, 0.036, 0.066),
        t(e, s, 0, d * 0.36, 0.145, 0.023, d * 0.53, 0.009),
        h === 7)
      ) {
        const x = new Tt(m.geometry, a);
        (x.position.set(0.15, 0.04, 0.12), x.scale.set(0.65, 0.7, 1), e.add(x));
      }
    }
    for (const f of [c, u]) f.dispose();
  } else {
    const h = n.variant,
      d = n.category === "Sniper",
      f = n.category === "Shotgun",
      m = n.category === "SMG",
      x = (d ? 1.01 : f ? 0.87 : m ? 0.55 : 0.75) + h * 0.014,
      g = f ? 0.044 : d ? 0.027 : 0.031;
    (t(e, s, 0, 0, -0.17, 0.23, 0.17, 0.53),
      t(e, o, 0, 0.021, -0.16, 0.239, 0.088, 0.45),
      t(e, a, 0, 0.083, -0.26, 0.111, 0.039, 0.44),
      t(e, l, 0, -0.037, 0.19, 0.17, 0.15, 0.28));
    const p = t(e, l, 0, -0.172, 0.035, 0.093, 0.245, 0.101);
    p.rotation.x = -0.27;
    const y = t(e, s, 0, -0.142, -0.198, f || d ? 0.08 : 0.105, f || d ? 0.115 : 0.228, 0.126 + (h % 4) * 0.012);
    ((y.rotation.x = h % 2 ? 0.17 : 0.04),
      i(e, a, [0, 0.027, -0.38], [0, 0.027, -x], g),
      i(e, s, [0, 0.027, -x + 0.077], [0, 0.027, -x - 0.024], g + 0.018),
      i(e, l, [0, 0.027, -x - 0.024], [0, 0.027, -x - 0.025], g * 0.82),
      f && i(e, s, [0, -0.044, -0.39], [0, -0.044, -x + 0.105], 0.035),
      t(e, f ? o : s, 0, -0.01, -0.465, 0.176, 0.12, 0.18 + (h % 3) * 0.025));
    for (let S = 0; S < 7 + (h % 4); S++)
      if ((t(e, l, 0, 0.107, -0.17 - S * 0.034, 0.084, 0.014, 0.019), S < 5))
        for (const b of [-1, 1]) t(e, a, b * 0.118, 0.038, -0.07 - S * 0.045, 0.009, 0.015, 0.021);
    t(e, c, 0.123, 0.005, -0.14, 0.007, 0.036, 0.108);
    for (const S of [-1, 1])
      (t(e, a, S * 0.054, -0.115, 0.015, 0.014, 0.096, 0.152), t(e, s, S * 0.058, -0.168, -0.038, 0.014, 0.019, 0.09));
    (d || h % 3 === 2
      ? (i(e, s, [0, 0.181, -0.045], [0, 0.181, d ? -0.53 : -0.27], d ? 0.066 : 0.051),
        i(e, o, [0, 0.181, -0.04], [0, 0.181, -0.074], d ? 0.073 : 0.055),
        i(e, u, [0, 0.181, -0.038], [0, 0.181, -0.041], d ? 0.056 : 0.039),
        d && i(e, a, [0, 0.181, -0.46], [0, 0.181, -0.565], 0.076))
      : (t(e, s, 0, 0.141, -0.055, 0.091, 0.055, 0.037),
        t(e, u, 0, 0.138, -0.052, 0.023, 0.025, 0.039),
        t(e, a, 0, 0.136, -Math.min(x - 0.12, 0.64), 0.024, 0.065, 0.038)),
      h % 3 === 1 && i(e, o, [0, 0.028, -x - 0.001], [0, 0.028, -x - 0.125], g + 0.024));
  }
  r(e);
  for (const h of [s, a, o, l, c, u]) {
    let d = !1;
    (e.traverse((f) => {
      f instanceof Tt && f.material === h && (d = !0);
    }),
      d || h.dispose());
  }
  return e;
}
function rd(n, e) {
  const i = new Uint8Array(9216);
  let r = n + 17;
  for (let a = 0; a < 48; a++)
    for (let o = 0; o < 48; o++) {
      r = (Math.imul(r, 1664525) + 1013904223) >>> 0;
      const l = (a * 48 + o) * 4,
        c = e ? 159 + (r >>> 27) * 2 + ((o + a) % 2) * 21 : 183 + (r >>> 27) * 2;
      i.set([c, c, c, 255], l);
    }
  const s = new kc(i, 48, 48);
  return (
    (s.wrapS = s.wrapT = La),
    s.repeat.set(e ? 4 : 2, e ? 5 : 2),
    (s.magFilter = Qt),
    (s.minFilter = Ni),
    (s.generateMipmaps = !0),
    (s.needsUpdate = !0),
    s
  );
}
function up(n, e, fp) {
  const { operator: t, suit: i, trim: r, gear: s, fabric: fb } = n,
    a = new tn(),
    o = new tn();
  a.add(o);
  const N = [new tn(), new tn()],
    z = [new tn(), new tn()],
    I = e ? createGun(e) : null;
  I && (I.position.set(0.1, 1.26, -0.11), o.add(I));
  const rig = { root: a, torso: o, legs: N, arms: z, held: I, phase: 0, air: 0 };
  attachHuman(rig, {
    model: t,
    suit: xr[i][1],
    trim: Ss[r][1],
    gear: s,
    fabric: fb ?? 0,
    hold: e ? (e.category === "Melee" ? "melee" : "gun") : "none",
    fp: !!fp,
  });
  return rig;
}
function fr(n) {
  n.userData.dead = !0;
  const e = new Set(),
    t = new Set();
  (n.traverse((r) => {
    if (r instanceof Tt) {
      (r.userData.shared || e.add(r.geometry), r.skeleton && r.skeleton.dispose());
      for (const s of Array.isArray(r.material) ? r.material : [r.material]) t.add(s);
    }
  }),
    e.forEach((r) => r.dispose()));
  const i = new Set();
  (t.forEach((r) => {
    if (r instanceof so && !r.userData.shared) for (const s of [r.map, r.bumpMap, r.normalMap]) s && i.add(s);
    r.userData.keep || r.dispose();
  }),
    i.forEach((r) => r.dispose()));
}
function Wb(n) {
  const e = new Kc({ antialias: !0, powerPreference: "high-performance" });
  (e.setClearColor(2437693), (e.toneMapping = to), (e.toneMappingExposure = 1.17), n.appendChild(e.domElement));
  const t = new Hc();
  t.fog = new Fa(2437693, 0.012);
  const i = new ln(77, 1, 0.04, 145);
  ((i.rotation.order = "YXZ"), t.add(i), t.add(new Zc(11853311, 7497560, 1.65)));
  const r = new Jc(16767682, 2.5);
  (r.position.set(-22, 31, 16),
    (r.castShadow = !0),
    Object.assign(r.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 105 }),
    r.shadow.mapSize.set(1536, 1536),
    (r.shadow.normalBias = 0.06),
    t.add(r));
  const s = ($, H = 0.23, Q = 0.68) => new so({ color: $, metalness: H, roughness: Q }),
    a = ($) => new ba({ color: $, toneMapped: !1 }),
    o = new Gi(1, 1, 1),
    l = new $t();
  let c, u;
  function h() {
    if (!u) return;
    const $ = new Set();
    (u.traverse((H) => {
      var Q;
      if (H instanceof Tt) {
        (H instanceof uf && H.dispose(), H.geometry !== o && H.geometry.dispose());
        const ce = H.material;
        (ce instanceof ba && ((Q = ce.map) == null || Q.dispose()), $.add(ce));
      }
    }),
      $.forEach((H) => H.dispose()),
      t.remove(u),
      (u = void 0));
  }
  function d($) {
    (h(), (c = $));
    const H = new tn();
    ((u = H), t.add(H), e.setClearColor($.sky), (t.fog = new Fa($.sky, 0.0065)));
    const Q = $.limit,
      ce = 2 * Q;
    (Object.assign(r.shadow.camera, { left: -Q - 8, right: Q + 8, top: Q + 8, bottom: -Q - 8, far: 200 }),
      r.shadow.camera.updateProjectionMatrix());
    const xe = s(2370609),
      ye = s($.ground),
      Ie = s($.accent),
      _e = s($.id === "quarry" ? 9259832 : $.id === "outpost" ? 6585742 : 4216676),
      Le = s(7964813),
      We = s(12559229),
      Ze = a($.color),
      se = new Map(),
      ee = (V, ie, te, De, be, He, Je, Z = 0) => {
        (l.position.set(ie, te, De), l.scale.set(be, He, Je), l.rotation.set(0, Z, 0), l.updateMatrix());
        const L = se.get(V) ?? [];
        (L.push(l.matrix.clone()), se.set(V, L));
      };
    ee(ye, 0, -0.22, 0, ce, 0.44, ce);
    for (let V = -Q + 3; V < Q; V += 5) for (const ie of [-0.2, 4.1, -4.1]) ee(We, ie, 0.012, V, 0.08, 0.024, 2.6);
    for (const V of [-1, 1]) {
      const ie = $.id === "foundry" ? 10 : 2.5;
      (ee(_e, V * (Q + 0.5), ie / 2, 0, 1, ie, ce + 2), ee(_e, 0, ie / 2, V * (Q + 0.5), ce, ie, 1));
      for (let te = -Q + 5; te < Q; te += 10)
        (ee(Le, V * Q, ie * 0.46, te, 0.22, ie, 0.43), ee(Ze, V * (Q - 0.15), ie * 0.72, te, 0.07, 0.16, 1.04));
    }
    if (
      ($.cover.forEach(([V, ie, te, De, be], He) => {
        const Je = He % 3 ? _e : Ie;
        if ((ee(Je, V, be * 0.5, ie, te, be, De), ee(Le, V, be - 0.085, ie, te, 0.17, De), $.id === "city"))
          for (let Z = 2.6; Z < be - 0.4; Z += 2.8)
            for (let L = -te * 0.36; L <= te * 0.41; L += 2.15) {
              const ft = (Math.round(Z + L) + He) % 4 === 0 ? Ze : xe;
              (ee(ft, V + L, Z, ie + De / 2 + 0.018, 1.05, 0.92, 0.04), ee(ft, V + L, Z, ie - De / 2 - 0.018, 1.05, 0.92, 0.04));
            }
        else if ($.id === "quarry")
          for (let Z = 1; Z <= 3; Z++) ee(Z % 2 ? Ie : _e, V, be - (Z * be) / 4, ie, te + 0.055, 0.08, De + 0.065);
        else {
          for (let Z = -0.4; Z < 0.44; Z += 0.18)
            (ee(xe, V + Z * te, be * 0.5, ie + De / 2, 0.1, be * 0.9, 0.11),
              ee(xe, V + Z * te, be * 0.5, ie - De / 2, 0.1, be * 0.9, 0.11));
          (ee(Ze, V, be - 0.33, ie + De / 2 + 0.056, te * 0.28, 0.07, 0.04), $.id === "outpost" && ee(ye, V, be + 0.035, ie, te, 0.07, De));
        }
      }),
      $.id === "harbour")
    ) {
      const V = s(2640740, 0.2, 0.28);
      ee(V, 0, -1, 0, ce + 170, 0.1, ce + 170);
      for (const ie of [-Q - 5, Q + 5])
        for (const te of [-34, 32])
          (ee(Ie, ie, 11, te, 1.4, 22, 1.4), ee(Ie, ie, 21, te, 24, 1.2, 1.7), ee(xe, ie * 0.88, 17, te, 0.12, 8, 0.12));
    } else if ($.id === "foundry")
      for (let V = -Q + 10; V < Q; V += 16) {
        ee(xe, 0, 12, V, ce, 0.68, 0.5);
        for (let ie = -Q + 8; ie < Q; ie += 14) ee(Ze, ie, 11.6, V, 0.13, 0.055, 2.25);
      }
    else if ($.id === "outpost")
      (ee(Le, 0, 12, -Q - 2, 0.8, 24, 0.8), ee(Ze, 0, 23, -Q - 2, 8, 0.21, 0.23), ee(Le, 0, 21, -Q - 2, 4, 0.35, 0.35));
    else if ($.id === "quarry")
      for (const V of [-1, 1]) for (let ie = -Q; ie < Q; ie += 13) ee(Ie, V * (Q + 9), 3, ie, 14, 8 + (Math.abs(ie) % 13), 13);
    for (const [V, ie] of se) {
      const te = new uf(o, V, ie.length);
      (ie.forEach((De, be) => te.setMatrixAt(be, De)),
        (te.instanceMatrix.needsUpdate = !0),
        (te.castShadow = V !== ye && V !== Ze && V !== We),
        (te.receiveShadow = V !== Ze),
        H.add(te));
    }
  }
  const f = [],
    mkBots = ($) => {
      (f.forEach((Q) => (t.remove(Q.root), fr(Q.root))), (f.length = 0));
      $.actors.slice(1).forEach((H) => {
        const Q = up(H.look ?? Vb(H.id), H.weapon ?? gs);
        (Q.root.scale.setScalar(FIGHTER_SCALE), t.add(Q.root), f.push(Q));
      });
    },
    m = new tn();
  i.add(m);
  const R = new tn();
  i.add(R);
  let w, v;
  const M = document.createElement("div");
  ((M.className = "volt-damage-layer"), n.appendChild(M));
  const O = new Map(),
    P = new B(),
    N = Array.from({ length: 34 }, () => {
      const $ = new sn();
      $.setAttribute("position", new Jn(new Float32Array(6), 3));
      const H = new pf($, new Rh({ transparent: !0, toneMapped: !1, depthWrite: !1 }));
      ((H.frustumCulled = !1), t.add(H));
      const Q = new Tt(new _c(0.075, 0), new ba({ transparent: !0, toneMapped: !1, depthWrite: !1 }));
      return (t.add(Q), { line: H, particle: Q });
    });
  let z,
    I = 0,
    k = 0,
    U = 0,
    j = 0,
    G = 0,
    ae,
    X = -1,
    runK = 0,
    fpRig,
    fpKey;
  const hr = new B(),
    hl = new B(),
    ht2 = new B(),
    ease = (a) => a * a * (3 - 2 * a),
    seg = (p, a, b) => ease(Math.max(0, Math.min(1, (p - a) / (b - a)))),
    // Hand targets in the gun's own space: grip, fore-end, magazine well, spare magazine at the belt, bolt.
    GRIP = [0.012, -0.085, 0.04],
    FORE = [-0.012, -0.045, -0.27],
    MAG = [0, -0.2, -0.1],
    BELT = [-0.2, -0.52, 0.2],
    BOLT = [0.06, 0.03, 0.03],
    PORT = [0, -0.07, -0.06];
  const Y = new B(),
    he = () => {
      !n.clientWidth ||
        !n.clientHeight ||
        ((i.aspect = n.clientWidth / n.clientHeight), i.updateProjectionMatrix(), e.setSize(n.clientWidth, n.clientHeight, !1));
    },
    fe = new ResizeObserver(he);
  return (
    fe.observe(n),
    he(),
    {
      canvas: e.domElement,
      render($, H, Q, ce, xe) {
        (c !== $.map && d($.map),
          z !== ce.quality &&
            ((z = ce.quality),
            e.setPixelRatio(Math.min(devicePixelRatio, z === "detail" ? 1.6 : 1)),
            (e.shadowMap.enabled = z === "detail"),
            (r.shadow.needsUpdate = !0),
            he()));
        const ye = I ? Math.min(0.06, (Q - I) * 0.001) : 0;
        I = Q;
        const Ie = ae === $ && X !== $.elapsed;
        (ae !== $ && (mkBots($), O.forEach((ee) => ee.remove()), O.clear()), (ae = $), (X = $.elapsed));
        const _e = $.player;
        if (H) {
          const ee = ce.motion ? Math.sin(Q * 18e-5) * 1.7 : 0;
          (i.position.set(-11 + ee, 7.2, $.map.limit - 5), i.rotation.set(-0.095, -0.25, 0), (i.fov = 67), (j = 0), (U = 0), (G = 0));
        } else {
          if (Ie) {
            const ee = ce.motion && _e.hp > 0;
            ee && _e.pos.y < 0.06 && $.slide <= 0 && (k += ye * (6.9 + _e.pace * 0.56));
            const V = 1 - Math.exp(-13 * ye);
            j +=
              ((ee && _e.pos.y < 0.06 && $.slide <= 0 ? (Math.sin(k) + Math.sin(k * 2) * 0.17) * Math.min(0.074, _e.pace * 0.006) : 0) -
                j) *
              V;
            const ie = _e.yaw === 0 ? $.velocity.x : $.velocity.x * Math.cos(_e.yaw) - $.velocity.z * Math.sin(_e.yaw);
            ((U += ((ee ? ($.slide > 0 ? -0.064 : ie * -0.0032) : 0) - U) * V), (G += (($.focus && _e.hp ? 1 : 0) - G) * V));
          }
          (i.position.copy(_e.pos),
            (i.position.y += _e.hp ? _e.eye + j : 0.82),
            i.rotation.set($.pitch + (ce.motion ? $.recoil * 0.016 : 0), _e.yaw, ce.motion ? U : 0),
            (i.fov =
              ce.fov - G * ($.weapon.category === "Sniper" ? 38 : 18) + (ce.motion ? Math.min(8, Math.max(0, _e.pace - 8) * 0.44) : 0)));
        }
        (i.updateProjectionMatrix(), w !== $.weapon && (v && (R.remove(v), fr(v)), (w = $.weapon), (v = createGun(w)), R.add(v)));
        const Le = $.weapon.category === "Melee";
        R.visible = !H && _e.hp > 0;
        const We = $.reload > 0 ? Math.sin(($.reload / $.weapon.reload) * Math.PI) : 0,
          Ze = (runK += (($.sprint && !H ? 1 : 0) - runK) * (1 - Math.exp(-9 * ye))),
          Ae = Math.max(-1, Math.min(1, $.velocityY / 7));
        v && v.userData.reload && v.userData.reload(We);
        (R.position.set(0.32 * (1 - G) + 0.11 * Ze, -0.275 + 0.145 * G - j * 0.5 - 0.22 * We - 0.08 * Ze - 0.05 * Ae + Math.abs(Math.sin(k)) * 0.022 * Ze, -0.62 + $.recoil * 0.105),
          R.rotation.set(-0.07 + 0.3 * We - 0.19 * Ze + 0.09 * Ae, 0.065 * (1 - G), -0.085 - 0.2 * Ze),
          Le &&
            (R.position.set(0.39, -0.36, -0.78), R.rotation.set(-0.38 - $.recoil * 1.43, 0.13 - $.recoil * 0.47, -0.25 - $.recoil * 1.19)),
          (m.visible = R.visible),
          m.position.copy(R.position),
          (m.position.x += ce.motion ? Math.sin(k * 0.5) * Math.min(0.019, _e.pace * 0.0015) : 0),
          m.rotation.copy(R.rotation),
          i.updateMatrixWorld(!0),
          (() => {
            const key = JSON.stringify(xe ?? 0);
            (fpKey !== key && (fpRig && (i.remove(fpRig.root), fr(fpRig.root)), (fpKey = key), (fpRig = up(xe ?? Vb(0), null, !0)), i.add(fpRig.root)),
              (fpRig.root.visible = R.visible));
            if (!R.visible || !fpRig.hands) return;
            const p = $.reload > 0 ? 1 - $.reload / $.weapon.reload : 0,
              kind = $.weapon.reloadSound,
              mix = (a, b, k) => ht2.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
            if (Le) (hr.set(0.02, -0.2, 0.13), hl.set(-0.42, -0.6, 0.35));
            else {
              let rk = 0;
              if (!p) hl.fromArray(FORE);
              else if (kind === "reload-shells" || kind === "reload-lever") {
                // Shells go in one at a time from the belt.
                const n = kind === "reload-lever" ? 2 : 3,
                  c = Math.min(n - 0.001, (p / 0.78) * n),
                  f = c - Math.floor(c);
                (p < 0.78 ? hl.copy(mix(BELT, PORT, f < 0.5 ? seg(f, 0, 0.5) : 1 - seg(f, 0.6, 1))) : hl.copy(mix(PORT, FORE, seg(p, 0.78, 0.9))),
                  (rk = kind === "reload-lever" ? seg(p, 0.8, 0.9) - seg(p, 0.9, 1) : 0));
              } else {
                // Old magazine out and down to the belt, new one up and in, then back to the fore-end.
                const a = kind === "reload-bolt" ? 0.2 : 0.04,
                  b = kind === "reload-bolt" ? 0.74 : 0.86,
                  q = (p - a) / (b - a);
                (q <= 0 ? hl.fromArray(FORE) : q < 0.16 ? hl.copy(mix(FORE, MAG, seg(q, 0, 0.16))) : q < 0.42 ? hl.copy(mix(MAG, BELT, seg(q, 0.18, 0.42))) : q < 0.56 ? hl.fromArray(BELT) : q < 0.8 ? hl.copy(mix(BELT, MAG, seg(q, 0.56, 0.8))) : hl.copy(mix(MAG, FORE, seg(q, 0.84, 1))),
                  (rk = kind === "reload-bolt" ? seg(p, 0, 0.1) - seg(p, 0.14, 0.22) + seg(p, 0.76, 0.86) - seg(p, 0.9, 1) : 0));
              }
              hr.copy(mix(GRIP, BOLT, rk));
              rk && (hr.z += 0.07 * Math.sin(p * Math.PI * 8) * rk);
            }
            (R.localToWorld(hr), R.localToWorld(hl), fpRig.hands(hr, hl));
          })(),
          Y.set(0, 0.023, -0.69),
          R.localToWorld(Y),
          f.forEach(({ root: ee, torso: V, legs: ie, arms: te, held: De }, be) => {
            const He = $.actors[be + 1],
              Je = f[be];
            (ee.position.copy(He.pos), (ee.rotation.y = He.yaw), (ee.visible = He.hp > 0), Ie && (Je.phase += ye * (6.5 + He.pace * 0.54)));
            const Z = He.sliding > 0,
              run = Math.min(1, He.pace / 14),
              L = Math.sin(Je.phase) * Math.min(0.83, He.pace * 0.075),
              rl = He.reloading > 0 ? Math.sin((He.reloading / BOT_RELOAD) * Math.PI) : 0;
            Je.air += (Math.min(1, He.lift * 2.4) - Je.air) * (1 - Math.exp(-14 * ye));
            ((V.position.y = Z ? -0.42 : Math.abs(L) * 0.06),
              (V.rotation.x = Z ? 0.26 : -He.recoil * 0.075 - 0.13 * run),
              (V.rotation.y = Z ? 0 : Math.sin(Je.phase) * 0.07 * run),
              (ie[0].rotation.x = Z ? -1.04 : L),
              (ie[1].rotation.x = Z ? 0.78 : -L),
              (ie[0].position.y = ie[1].position.y = Z ? 0.57 : 0.89),
              (te[0].rotation.x = te[1].rotation.x = -He.recoil * 0.085),
              De && (De.position.z = -0.11 + He.recoil * 0.085),
              Je.sync && Je.sync(Z, Je.air, rl));
          }),
          N.forEach(({ line: ee, particle: V }, ie) => {
            const te = $.beams[ie];
            if (((ee.visible = V.visible = !!te && !H), !te || H)) return;
            const De = ee.geometry.getAttribute("position"),
              be = te.owner === 0 ? Y : te.from;
            (De.setXYZ(0, be.x, be.y, be.z),
              De.setXYZ(1, te.to.x, te.to.y, te.to.z),
              (De.needsUpdate = !0),
              ee.material.color.set(te.color),
              (ee.material.opacity = Math.min(1, te.age * 10)),
              V.position.copy(te.to),
              V.scale.setScalar(1 + (0.14 - te.age) * 8),
              V.material.color.set(te.color),
              (V.material.opacity = te.age * 5));
          }));
        const se = new Set();
        if (!H)
          for (const ee of $.damageEvents) {
            const V = $.elapsed - ee.time;
            if (
              V > 0.77 ||
              (P.copy(ee.position), (P.y += V * 1.05), P.project(i), P.z > 1 || P.z < -1 || Math.abs(P.x) > 1 || Math.abs(P.y) > 1)
            )
              continue;
            se.add(ee.id);
            let ie = O.get(ee.id);
            (ie || ((ie = document.createElement("span")), (ie.textContent = String(ee.amount)), M.appendChild(ie), O.set(ee.id, ie)),
              (ie.style.left = `${(P.x * 0.5 + 0.5) * 100}%`),
              (ie.style.top = `${(0.5 - P.y * 0.5) * 100}%`),
              (ie.style.opacity = String(Math.min(1, (0.77 - V) * 4))));
          }
        (O.forEach((ee, V) => {
          se.has(V) || (ee.remove(), O.delete(V));
        }),
          e.render(t, i));
      },
      dispose() {
        (fe.disconnect(),
          h(),
          o.dispose(),
          f.forEach(({ root: Q }) => {
            (t.remove(Q), fr(Q));
          }));
        const $ = new Set(),
          H = new Set();
        (t.traverse((Q) => {
          if (Q instanceof Tt || Q instanceof pf) {
            $.add(Q.geometry);
            for (const ce of Array.isArray(Q.material) ? Q.material : [Q.material]) H.add(ce);
          }
        }),
          $.forEach((Q) => Q.dispose()),
          H.forEach((Q) => Q.dispose()),
          r.shadow.dispose(),
          e.dispose(),
          e.domElement.remove(),
          M.remove());
      },
    }
  );
}
function jb({ settings: n, onChange: e, onClose: t }) {
  const i = Oe.useRef(null),
    r = Oe.useRef({}),
    [s, a] = Oe.useState(null),
    [o, l] = Oe.useState("Choose an action, then press a key or mouse button.");
  (Oe.useEffect(() => {
    const u = i.current;
    return (
      u == null || u.showModal(),
      () => {
        u != null && u.open && u.close();
      }
    );
  }, []),
    Oe.useEffect(() => {
      if (!s) return;
      const u = (f) => {
          var x;
          if (!$c(f)) {
            l("That key is reserved or unavailable. Try another key.");
            return;
          }
          const m = Pi.find((g) => g !== s && n.bindings[g] === f);
          (e(Db(n, s, f)),
            l(m ? `Swapped ${bi[s]} and ${bi[m]}.` : `${bi[s]} is now ${Tn(f)}.`),
            a(null),
            (x = r.current[s]) == null || x.focus());
        },
        h = (f) => {
          var m;
          if ((f.preventDefault(), f.stopImmediatePropagation(), !f.repeat)) {
            if (f.code === "Escape") {
              (a(null), l("Binding canceled."), (m = r.current[s]) == null || m.focus());
              return;
            }
            u(f.code);
          }
        },
        d = (f) => {
          (f.preventDefault(), f.stopImmediatePropagation(), u(`Mouse${f.button}`));
        };
      return (
        window.addEventListener("keydown", h, !0),
        window.addEventListener("pointerdown", d, !0),
        () => {
          (window.removeEventListener("keydown", h, !0), window.removeEventListener("pointerdown", d, !0));
        }
      );
    }, [s, e, n]));
  const c = () => {
    (e(ai), l("Default settings restored."));
  };
  return T.jsxs("dialog", {
    ref: i,
    className: "volt-settings",
    "aria-labelledby": "volt-settings-title",
    onCancel: (u) => {
      (u.preventDefault(), t());
    },
    onContextMenu: (u) => u.preventDefault(),
    children: [
      T.jsxs("header", {
        className: "volt-settings-head",
        children: [
          T.jsxs("div", {
            children: [
              T.jsxs("span", { children: [T.jsx(Kd, { size: 14 }), " OPERATOR CONFIGURATION"] }),
              T.jsxs("h2", { id: "volt-settings-title", children: ["Settings", T.jsx("span", { children: "." })] }),
            ],
          }),
          T.jsx("button", { className: "volt-icon", "aria-label": "Close settings", onClick: t, children: T.jsx(eo, { size: 20 }) }),
        ],
      }),
      T.jsxs("div", {
        className: "volt-settings-body",
        children: [
          T.jsxs("section", {
            className: "volt-settings-panel",
            "aria-label": "Aim and display",
            children: [
              T.jsx("h3", { children: "AIM & DISPLAY" }),
              T.jsxs("label", {
                className: "volt-slider",
                children: [
                  T.jsxs("span", { children: ["Mouse sensitivity ", T.jsxs("b", { children: [n.sensitivity, "%"] })] }),
                  T.jsx("input", {
                    type: "range",
                    min: "20",
                    max: "220",
                    step: "5",
                    value: n.sensitivity,
                    onChange: (u) => e({ ...n, sensitivity: +u.target.value }),
                  }),
                ],
              }),
              T.jsxs("label", {
                className: "volt-slider",
                children: [
                  T.jsxs("span", { children: ["Field of view ", T.jsxs("b", { children: [n.fov, "°"] })] }),
                  T.jsx("input", {
                    type: "range",
                    min: "60",
                    max: "100",
                    value: n.fov,
                    onChange: (u) => e({ ...n, fov: +u.target.value }),
                  }),
                ],
              }),
              T.jsxs("label", {
                className: "volt-config-line",
                children: [
                  "Graphics ",
                  T.jsxs("select", {
                    value: n.quality,
                    onChange: (u) => e({ ...n, quality: u.target.value === "smooth" ? "smooth" : "detail" }),
                    children: [
                      T.jsx("option", { value: "detail", children: "Detail" }),
                      T.jsx("option", { value: "smooth", children: "Performance" }),
                    ],
                  }),
                ],
              }),
              T.jsxs("label", {
                className: "volt-config-line",
                children: [
                  "Aim assist ",
                  T.jsx("input", { type: "checkbox", checked: n.aimAssist, onChange: (u) => e({ ...n, aimAssist: u.target.checked }) }),
                ],
              }),
              T.jsxs("label", {
                className: "volt-config-line",
                children: [
                  "Camera motion ",
                  T.jsx("input", { type: "checkbox", checked: n.motion, onChange: (u) => e({ ...n, motion: u.target.checked }) }),
                ],
              }),
            ],
          }),
          T.jsxs("section", {
            className: "volt-settings-panel",
            "aria-label": "Key bindings",
            children: [
              T.jsxs("h3", { children: ["HOTKEYS ", T.jsx("small", { children: "KEYBOARD / MOUSE" })] }),
              T.jsx("div", {
                className: "volt-bindings",
                children: Pi.map((u) =>
                  T.jsxs(
                    "div",
                    {
                      children: [
                        T.jsx("span", { children: bi[u] }),
                        T.jsx("button", {
                          ref: (h) => {
                            h && (r.current[u] = h);
                          },
                          className: s === u ? "listening" : "",
                          onClick: () => {
                            (a(u), l(`Press a key or mouse button for ${bi[u]}. Esc cancels.`));
                          },
                          "aria-label": `Change ${bi[u]} binding, currently ${Tn(n.bindings[u])}`,
                          children: s === u ? "…" : Tn(n.bindings[u]),
                        }),
                      ],
                    },
                    u,
                  ),
                ),
              }),
              T.jsx("p", { className: "volt-bind-help", "aria-live": "polite", children: o }),
            ],
          }),
        ],
      }),
      T.jsxs("footer", {
        className: "volt-settings-footer",
        children: [
          T.jsxs("button", { className: "volt-utility", onClick: c, children: [T.jsx($d, { size: 15 }), " Reset defaults"] }),
          T.jsx("button", { className: "volt-primary", onClick: t, children: "DONE" }),
        ],
      }),
    ],
  });
}
function qb({ weapon: n }) {
  const e = Oe.useRef(null);
  return (
    Oe.useEffect(() => {
      const t = e.current;
      if (!t) return;
      let i;
      try {
        i = new Kc({ antialias: !0, alpha: !0 });
      } catch {
        return;
      }
      const r = new Hc(),
        s = new ln(34, 1, 0.05, 30);
      (s.position.set(2.4, 1.05, 2.1), s.lookAt(0, 0, 0), r.add(new Zc(13232895, 6582919, 2.8)));
      for (const [g, p, y, S] of [
        [2, 3, 2, 16769213],
        [-2, 1, -3, 7667685],
      ]) {
        const b = new Jc(S, 3);
        (b.position.set(g, p, y), r.add(b));
      }
      const a = createGun(n),
        c = new tn();
      (c.add(a), r.add(c));
      a.userData.ready.then(() => {
        const o = new Qn().setFromObject(a),
          l = o.getCenter(new B());
        (a.position.sub(l), c.scale.setScalar(1.75 / Math.max(0.3, o.getSize(new B()).length())));
      });
      ( t.appendChild(i.domElement), i.setPixelRatio(Math.min(1.6, devicePixelRatio)));
      const h = () => {
          const g = t.clientWidth,
            p = t.clientHeight;
          g && p && ((s.aspect = g / p), s.updateProjectionMatrix(), i.setSize(g, p, !1));
        },
        d = new ResizeObserver(h);
      (d.observe(t), h());
      let f = 0;
      const m = matchMedia("(prefers-reduced-motion: reduce)").matches,
        x = (g) => {
          ((c.rotation.y = m ? 0.78 : g * 54e-5), i.render(r, s), (f = requestAnimationFrame(x)));
        };
      return (
        (f = requestAnimationFrame(x)),
        () => {
          (cancelAnimationFrame(f), d.disconnect(), fr(a), i.dispose(), i.domElement.remove());
        }
      );
    }, [n]),
    T.jsx("div", { className: "volt-weapon-showcase", ref: e, "aria-label": `3D model of ${n.name}` })
  );
}
function _b({ profile: n, onClose: e, onUnlock: t, onEquip: i }) {
  const r = Oe.useRef(null),
    [s, a] = Oe.useState(() => Va(n.equipped).category),
    [o, l] = Oe.useState(n.equipped),
    c = Va(o),
    u = n.owned.includes(c.id),
    h = n.equipped === c.id,
    d = (f) => {
      (a(f), l(zi.find((m) => m.category === f).id));
    };
  return (
    Oe.useEffect(() => {
      const f = r.current;
      return (
        f == null || f.showModal(),
        () => {
          f != null && f.open && f.close();
        }
      );
    }, []),
    T.jsxs("dialog", {
      ref: r,
      className: "volt-settings volt-armory",
      "aria-labelledby": "armory-title",
      onCancel: (f) => {
        (f.preventDefault(), e());
      },
      children: [
        T.jsxs("header", {
          className: "volt-settings-head",
          children: [
            T.jsxs("div", {
              children: [
                T.jsx("span", { children: "OFFLINE INVENTORY / 50 ITEMS" }),
                T.jsxs("h2", { id: "armory-title", children: ["Armory", T.jsx("span", { children: "." })] }),
              ],
            }),
            T.jsxs("div", {
              className: "volt-armory-head-actions",
              children: [
                T.jsxs("b", { className: "volt-coins", children: [T.jsx(wl, { size: 16 }), n.coins] }),
                T.jsx("button", { className: "volt-icon", "aria-label": "Close armory", onClick: e, children: T.jsx(eo, { size: 20 }) }),
              ],
            }),
          ],
        }),
        T.jsx("nav", {
          className: "volt-class-tabs",
          "aria-label": "Weapon classes",
          children: rp.map((f) =>
            T.jsxs("button", { "aria-pressed": f === s, onClick: () => d(f), children: [f, " ", T.jsx("small", { children: "10" })] }, f),
          ),
        }),
        T.jsxs("div", {
          className: "volt-armory-body",
          children: [
            T.jsx("div", {
              className: "volt-weapon-list",
              "aria-label": `${s} weapons`,
              children: zi
                .filter((f) => f.category === s)
                .map((f, m) =>
                  T.jsxs(
                    "button",
                    {
                      "aria-pressed": o === f.id,
                      onClick: () => l(f.id),
                      children: [
                        T.jsx("small", { children: `${m + 1}`.padStart(2, "0") }),
                        T.jsx("b", { children: f.name }),
                        n.owned.includes(f.id)
                          ? T.jsx("span", { children: n.equipped === f.id ? "Equipped" : "Owned" })
                          : T.jsxs("span", { children: [T.jsx(Cm, { size: 11 }), f.price] }),
                      ],
                    },
                    f.id,
                  ),
                ),
            }),
            T.jsxs("section", {
              className: "volt-weapon-detail",
              "aria-label": "Selected weapon",
              children: [
                T.jsx(qb, { weapon: c }),
                T.jsxs("div", {
                  className: "volt-weapon-copy",
                  children: [
                    T.jsxs("small", { children: [c.category.toUpperCase(), " / ", u ? "IN INVENTORY" : "LOCKED"] }),
                    T.jsx("h3", { children: c.name }),
                    T.jsxs("div", {
                      className: "volt-weapon-stats",
                      children: [
                        T.jsxs("span", {
                          children: ["POWER ", T.jsxs("b", { children: [c.damage, c.pellets > 1 ? ` × ${c.pellets}` : ""] })],
                        }),
                        T.jsxs("span", { children: ["RANGE ", T.jsxs("b", { children: [Number(c.range.toFixed(1)), " m"] })] }),
                        T.jsxs("span", {
                          children: [
                            c.capacity ? "MAG" : "ATTACK",
                            " ",
                            T.jsx("b", { children: c.capacity || `${c.interval.toFixed(2)}s` }),
                          ],
                        }),
                      ],
                    }),
                    T.jsxs("button", {
                      className: "volt-primary",
                      disabled: h || (!u && n.coins < c.price),
                      onClick: () => (u ? i(c.id) : t(c)),
                      children: [
                        h
                          ? "EQUIPPED"
                          : u
                            ? "EQUIP FOR NEXT MATCH"
                            : n.coins < c.price
                              ? `${c.price - n.coins} MORE COINS`
                              : `UNLOCK · ${c.price}`,
                        T.jsx(ri, { size: 14 }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function Zb() {
  let n,
    e,
    t,
    i = 0,
    r = 0,
    s = !1,
    loading = !1;
  const bufs = {},
    voices = [];
  // Recorded shots and reloads; returns false until the recording has loaded.
  function sample(k, gain, rate = 1) {
    const b = bufs[k];
    if (!n || !e || !b) return !1;
    const src = n.createBufferSource(),
      g = n.createGain();
    ((src.buffer = b), (src.playbackRate.value = rate), (g.gain.value = gain), src.connect(g).connect(e), src.start());
    src.onended = () => {
      const i = voices.indexOf(src);
      i >= 0 && voices.splice(i, 1);
    };
    if ((voices.push(src), voices.length > 14))
      try {
        voices.shift().stop();
      } catch {}
    return !0;
  }
  function a() {
    try {
      if (!n) {
        n = new AudioContext();
        const ctx = n;
        loading ||
          ((loading = !0),
          Object.entries(SOUND_URLS).forEach(([k, url]) =>
            fetch(url)
              .then((b) => b.arrayBuffer())
              .then((b) => ctx.decodeAudioData(b))
              .then((b) => (bufs[k] = b))
              .catch(() => {}),
          ));
      }
      if (!e) {
        e = n.createGain();
        e.gain.value = s ? 0 : 0.5;
        const lim = n.createDynamicsCompressor();
        ((lim.threshold.value = -8), (lim.ratio.value = 12), (lim.attack.value = 0.002), (lim.release.value = 0.12), e.connect(lim).connect(n.destination));
      }
      if (!t) {
        t = n.createBuffer(1, n.sampleRate * 1.2, n.sampleRate);
        const c = t.getChannelData(0);
        for (let u = 0; u < c.length; u++) c[u] = Math.random() * 2 - 1;
      }
      n.resume().catch(() => {});
    } catch {}
  }
  function o(c, u, h, d, f = "sine", m = 0) {
    if (!n || !e) return;
    const x = n.currentTime + m,
      g = n.createOscillator(),
      p = n.createGain();
    ((g.type = f),
      g.frequency.setValueAtTime(c, x),
      g.frequency.exponentialRampToValueAtTime(u, x + h),
      p.gain.setValueAtTime(d, x),
      p.gain.exponentialRampToValueAtTime(1e-4, x + h),
      g.connect(p).connect(e),
      g.start(x),
      g.stop(x + h));
  }
  function l(c, u, h) {
    if (!n || !e || !t) return;
    const d = n.currentTime,
      f = n.createBufferSource(),
      m = n.createBiquadFilter(),
      x = n.createGain();
    ((f.buffer = t),
      (m.type = "lowpass"),
      m.frequency.setValueAtTime(u, d),
      m.frequency.exponentialRampToValueAtTime(120, d + c),
      x.gain.setValueAtTime(h, d),
      x.gain.exponentialRampToValueAtTime(1e-4, d + c),
      f.connect(m).connect(x).connect(e),
      f.start(d, Math.random() * 0.18),
      f.stop(d + c));
  }
  return {
    start: a,
    mute(c) {
      ((s = c), n && e && e.gain.setTargetAtTime(c ? 0 : 0.5, n.currentTime, 0.025));
    },
    fire(c, u = 1) {
      if (c.sound && sample(c.sound, 1.5 * u, 0.97 + Math.random() * 0.06)) return;
      const h = {
          SMG: [0.105, 2900, 0.36, 155],
          AR: [0.17, 2350, 0.48, 96],
          Shotgun: [0.24, 3400, 0.66, 69],
          Sniper: [0.28, 5200, 0.67, 88],
          Melee: [0.19, 2900, 0.22, 235],
        }[c.category],
        d = c.variant,
        f = h[0] * (0.82 + d * 0.043);
      (l(f, h[1] * (0.73 + d * 0.074), h[2] * u),
        o(h[3] * (0.78 + d * 0.062), 38 + d * 2, f, (c.capacity ? 0.2 : 0.05) * u, "triangle"),
        o(820 + d * 146, 225 + d * 31, 0.042 + d * 0.003, 0.08 * u, d % 2 ? "triangle" : "sine", 0.014 + (d % 5) * 0.007));
    },
    hit() {
      (o(690, 510, 0.09, 0.21, "triangle"), o(1060, 800, 0.07, 0.1, "sine", 0.03));
    },
    reload(c) {
      if (c && c.reloadSound && sample(c.reloadSound, 1.1)) return;
      (l(0.08, 4600, 0.2), o(470, 210, 0.065, 0.12, "triangle"));
    },
    step(c, u = 1) {
      const [h, d, f, m] = c === "walk" ? [0.088, 490, 0.14, 71] : c === "run" ? [0.075, 800, 0.22, 91] : [0.055, 1200, 0.28, 114];
      (l(h, d * (0.86 + Math.random() * 0.28), f * u), o(m, 42, h, 0.09 * u, "sine"));
    },
    slide(c = 1) {
      (l(0.86, 1350, 0.29 * c), o(112, 49, 0.28, 0.13 * c, "triangle"));
    },
    finish() {
      [220, 330, 440, 660].forEach((c, u) => o(c, c * 0.997, 0.42, 0.12, "sine", u * 0.105));
    },
    music(c) {
      if (!n || n.state !== "running") return;
      const u = n.currentTime;
      if (!c) {
        i = u;
        return;
      }
      if ((i < u - 0.3 && (i = u), i > u + 0.12)) return;
      const h = Math.max(0, i - u),
        d = Math.floor(r / 16) % 4,
        f = [55, 49, 65.41, 43.65][d];
      (r % 4 === 0 && o(106, 39, 0.22, 0.19, "sine", h),
        r % 2 === 0 && o(f * (r % 8 === 6 ? 1.5 : 1), f, 0.24, 0.07, "triangle", h),
        r % 4 === 2 && o(2880, 1050, 0.042, 0.023, "square", h),
        r % 8 === 4 && o(f * 4, f * 3.99, 0.7, 0.025, "triangle", h),
        r++,
        (i = Math.max(u, i) + 0.129));
    },
    dispose() {
      (n && n.close().catch(() => {}), (n = void 0), (e = void 0), (t = void 0), (i = 0), (r = 0));
    },
  };
}
function Jb({ onClose: n, onStart: e }) {
  const t = Oe.useRef(null),
    [i, r] = Oe.useState("foundry"),
    [s, a] = Oe.useState(null);
  return (
    Oe.useEffect(() => {
      const o = t.current;
      return (
        o == null || o.showModal(),
        () => {
          o != null && o.open && o.close();
        }
      );
    }, []),
    T.jsxs("dialog", {
      ref: t,
      className: "volt-settings volt-vote",
      "aria-labelledby": "ballot-title",
      onCancel: (o) => {
        (o.preventDefault(), n());
      },
      children: [
        T.jsxs("header", {
          className: "volt-settings-head",
          children: [
            T.jsxs("div", {
              children: [
                T.jsxs("span", { children: [T.jsx(Dm, { size: 16 }), " PRE-MATCH LOBBY"] }),
                T.jsxs("h2", { id: "ballot-title", children: ["Map vote", T.jsx("span", { children: "." })] }),
              ],
            }),
            T.jsx("button", { className: "volt-icon", onClick: n, "aria-label": "Close map vote", children: T.jsx(eo, { size: 20 }) }),
          ],
        }),
        T.jsxs("div", {
          className: "volt-vote-content",
          children: [
            T.jsx("p", {
              children: s
                ? `${s.map.name} won the vote.`
                : "Choose an arena. Five bots also vote, and your choice wins if it ties for first.",
            }),
            T.jsx("div", {
              className: "volt-vote-options",
              children: Ti.map((o, l) =>
                T.jsxs(
                  "button",
                  {
                    disabled: !!s,
                    "aria-pressed": i === o.id,
                    "data-winner": (s == null ? void 0 : s.map.id) === o.id,
                    onClick: () => r(o.id),
                    children: [
                      T.jsx(Om, { size: 19 }),
                      T.jsxs("span", { children: [T.jsx("b", { children: o.name }), T.jsx("small", { children: o.description })] }),
                      T.jsx("strong", { children: s ? `${s.ballots[o.id]} VOTES` : `${o.limit * 2} × ${o.limit * 2} M` }),
                      T.jsxs("small", { className: "volt-vote-number", children: ["0", l + 1] }),
                    ],
                  },
                  o.id,
                ),
              ),
            }),
          ],
        }),
        T.jsxs("footer", {
          className: "volt-settings-footer",
          children: [
            T.jsx("span", { className: "volt-vote-rule", children: "5 MINUTES · SOLO FFA" }),
            T.jsxs("button", {
              className: "volt-primary",
              onClick: () => (s ? e(s.map) : a(Rb(i))),
              children: [s ? "START MATCH" : "CAST VOTE", " ", T.jsx(ri, { size: 16 })],
            }),
          ],
        }),
      ],
    })
  );
}
const Yb = [
  ["jump", "Jump"],
  ["slide", "Slide"],
  ["reload", "Reload"],
  ["focus", "Aim"],
  ["fire", "Fire"],
];
function Qb({ move: n, look: e, action: t }) {
  const i = Oe.useRef(null),
    r = Oe.useRef(null),
    [s, a] = Oe.useState({ x: 0, y: 0 }),
    o = Oe.useRef(new Map()),
    l = (d) => {
      const f = d.currentTarget.getBoundingClientRect(),
        m = d.clientX - f.left - f.width / 2,
        x = d.clientY - f.top - f.height / 2,
        g = Math.hypot(m, x),
        p = f.width * 0.37,
        y = Math.min(1, p / (g || 1));
      (a({ x: m * y, y: x * y }), n((m * y) / p, (-x * y) / p));
    },
    c = (d) => {
      i.current === d.pointerId && ((i.current = null), a({ x: 0, y: 0 }), n(0, 0));
    },
    u = (d) => {
      var f;
      ((f = r.current) == null ? void 0 : f.id) === d.pointerId && (r.current = null);
    },
    h = (d) => {
      const f = o.current.get(d.pointerId);
      f && (o.current.delete(d.pointerId), [...o.current.values()].includes(f) || t(f, !1));
    };
  return T.jsxs("div", {
    className: "volt-touch",
    "aria-label": "Touch controls",
    children: [
      T.jsx("div", {
        className: "volt-touch-look",
        "aria-label": "Drag to look",
        onPointerDown: (d) => {
          r.current || ((r.current = { id: d.pointerId, x: d.clientX, y: d.clientY }), d.currentTarget.setPointerCapture(d.pointerId));
        },
        onPointerMove: (d) => {
          const f = r.current;
          (f == null ? void 0 : f.id) === d.pointerId && (e(d.clientX - f.x, d.clientY - f.y), (f.x = d.clientX), (f.y = d.clientY));
        },
        onPointerUp: u,
        onPointerCancel: u,
        onLostPointerCapture: u,
      }),
      T.jsx("div", {
        className: "volt-touch-stick",
        "aria-label": "Movement joystick",
        onPointerDown: (d) => {
          i.current === null && ((i.current = d.pointerId), d.currentTarget.setPointerCapture(d.pointerId), l(d));
        },
        onPointerMove: (d) => {
          i.current === d.pointerId && l(d);
        },
        onPointerUp: c,
        onPointerCancel: c,
        onLostPointerCapture: c,
        children: T.jsx("i", { style: { transform: `translate(${s.x}px,${s.y}px)` } }),
      }),
      T.jsx("div", {
        className: "volt-touch-actions",
        children: Yb.map(([d, f]) =>
          T.jsx(
            "button",
            {
              "data-action": d,
              onPointerDown: (m) => {
                (m.currentTarget.setPointerCapture(m.pointerId), o.current.set(m.pointerId, d), t(d, !0));
              },
              onPointerUp: h,
              onPointerCancel: h,
              onLostPointerCapture: h,
              children: f,
            },
            d,
          ),
        ),
      }),
    ],
  });
}
function Kb({ look: n, save: e, close: t }) {
  const i = Oe.useRef(null),
    r = Oe.useRef(null),
    [s, a] = Oe.useState(n),
    [o, l] = Oe.useState(!0),
    c = Oe.useRef(null);
  (Oe.useEffect(() => {
    const d = i.current;
    return (
      d == null || d.showModal(),
      () => {
        d != null && d.open && d.close();
      }
    );
  }, []),
    Oe.useEffect(() => {
      const d = r.current;
      if (!d) return;
      let f;
      try {
        f = new Kc({ antialias: !0, alpha: !0 });
      } catch {
        l(!1);
        return;
      }
      (f.setPixelRatio(Math.min(devicePixelRatio, 1.65)), (f.shadowMap.enabled = !0), (f.toneMapping = to));
      const m = new Hc(),
        x = { scene: m };
      c.current = x;
      const g = new ln(37, 1, 0.03, 20);
      (g.position.set(2.2, 1.36, -2.65), g.lookAt(0, 0.94, 0), m.add(new Zc(13232383, 6510407, 2.4)));
      const p = new Jc(16769987, 3);
      (p.position.set(2, 4, -3), (p.castShadow = !0), p.shadow.mapSize.set(1024, 1024), m.add(p));
      const y = new Tt(new io(0.75, 0.85, 0.1, 40), new so({ color: 2439234, roughness: 0.78 }));
      ((y.position.y = -0.055), (y.receiveShadow = !0), m.add(y), d.append(f.domElement));
      const S = () => {
          !d.clientWidth ||
            !d.clientHeight ||
            ((g.aspect = d.clientWidth / d.clientHeight), g.updateProjectionMatrix(), f.setSize(d.clientWidth, d.clientHeight, !1));
        },
        b = new ResizeObserver(S);
      (b.observe(d), S());
      const R = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      let w = 0;
      const v = (M) => {
        (x.rig &&
          ((x.rig.root.rotation.y = R ? Math.sin(M * 7e-4) * 1.15 : 0), (x.rig.torso.position.y = R ? Math.sin(M * 0.0022) * 0.008 : 0)),
          f.render(m, g),
          (w = requestAnimationFrame(v)));
      };
      return (
        (w = requestAnimationFrame(v)),
        () => {
          (cancelAnimationFrame(w),
            b.disconnect(),
            x.rig && fr(x.rig.root),
            fr(y),
            p.shadow.dispose(),
            f.dispose(),
            f.domElement.remove(),
            (c.current = null));
        }
      );
    }, []),
    Oe.useEffect(() => {
      const d = c.current;
      d && (d.rig && (d.scene.remove(d.rig.root), fr(d.rig.root)), (d.rig = up(s)), d.scene.add(d.rig.root));
    }, [s]));
  const u = (d, f) => a((m) => ({ ...m, [d]: f })),
    h = [
      ["operator", "Operator", vs],
      ["suit", "Uniform", xr.map((d) => d[0])],
      ["trim", "Armor trim", Ss.map((d) => d[0])],
      ["fabric", "Pattern", FABRIC_NAMES],
      ["gear", "Headgear", tu],
    ];
  return T.jsxs("dialog", {
    ref: i,
    className: "volt-settings volt-wardrobe",
    "aria-labelledby": "wardrobe-title",
    onCancel: (d) => {
      (d.preventDefault(), t());
    },
    children: [
      T.jsxs("header", {
        className: "volt-settings-head",
        children: [
          T.jsxs("div", {
            children: [
              T.jsxs("span", { children: [T.jsx(eh, { size: 15 }), " OPERATOR CUSTOMIZATION"] }),
              T.jsxs("h2", { id: "wardrobe-title", children: ["Wardrobe", T.jsx("span", { children: "." })] }),
            ],
          }),
          T.jsx("button", { className: "volt-icon", "aria-label": "Close wardrobe", onClick: t, children: T.jsx(eo, { size: 20 }) }),
        ],
      }),
      T.jsxs("div", {
        className: "volt-wardrobe-body",
        children: [
          T.jsxs("div", {
            className: "volt-wardrobe-preview",
            children: [
              T.jsx("div", { ref: r, className: "volt-operator-model" }),
              !o && T.jsx("p", { children: "3D preview is unavailable on this device." }),
              T.jsx("b", { children: vs[s.operator] }),
            ],
          }),
          T.jsx("div", {
            className: "volt-wardrobe-options",
            children: h.map(([d, f, m]) =>
              T.jsxs(
                "fieldset",
                {
                  children: [
                    T.jsx("legend", { children: f }),
                    T.jsx("div", {
                      children: m.map((x, g) => T.jsx("button", { "aria-pressed": s[d] === g, onClick: () => u(d, g), children: x }, x)),
                    }),
                  ],
                },
                d,
              ),
            ),
          }),
        ],
      }),
      T.jsxs("footer", {
        className: "volt-settings-footer",
        children: [
          T.jsx("button", { className: "volt-utility", onClick: () => a(vc), children: "Reset look" }),
          T.jsx("button", {
            className: "volt-primary",
            onClick: () => {
              (e(s), t());
            },
            children: "SAVE LOOK",
          }),
        ],
      }),
    ],
  });
}
const sd = () => ({ keys: new Set(), dx: 0, dy: 0, actions: new Set(), moveX: 0, moveY: 0 }),
  $b = (n) => {
    const e = Math.ceil(n);
    return `${Math.floor(e / 60)
      .toString()
      .padStart(2, "0")}:${(e % 60).toString().padStart(2, "0")}`;
  };
export default function VoltArena() {
  const n = Oe.useRef(null),
    e = Oe.useRef(null),
    t = Oe.useRef(null);
  t.current || (t.current = new id());
  const i = t,
    r = Oe.useRef(sd()),
    s = Oe.useRef("briefing"),
    [a, o] = Oe.useState("briefing"),
    [l, c] = Oe.useState(() => i.current.snapshot()),
    [u, h] = Oe.useState(""),
    [d, f] = Oe.useState(!1),
    [m, x] = Oe.useState(!1),
    [g, p] = Oe.useState(Ob),
    y = Oe.useRef(g),
    [S, b] = Oe.useState(!1),
    [R, w] = Oe.useState(() => window.matchMedia("(pointer: coarse)").matches),
    v = Oe.useRef(R),
    M = Oe.useRef(new Set());
  Oe.useEffect(() => {
    const Z = window.matchMedia("(pointer: coarse)"),
      L = () => {
        ((v.current = Z.matches), w(Z.matches));
      };
    return (Z.addEventListener("change", L), () => Z.removeEventListener("change", L));
  }, []);
  const [O, P] = Oe.useState(!1),
    [N, z] = Oe.useState(Gb),
    I = Oe.useRef(N),
    k = (Z) => {
      ((I.current = Z), z(Z), Xb(Z));
    },
    [U, j] = Oe.useState(!1),
    [G, ae] = Oe.useState(Bb),
    X = Oe.useRef(G),
    [Y, he] = Oe.useState(0),
    [fe, $] = Oe.useState(!1),
    [H] = Oe.useState(Zb),
    Q = Oe.useRef(null),
    ce = Oe.useCallback((Z) => {
      ((X.current = Z), ae(Z), zb(Z));
    }, []),
    xe = (Z) => ce(Fb(X.current, Z)),
    ye = (Z) => {
      X.current.owned.includes(Z) && ce({ ...X.current, equipped: Z });
    },
    Ie = () => {
      (H.start(), H.mute(!fe), $(!fe));
    },
    _e = Oe.useCallback((Z) => {
      ((y.current = Z), p(Z), Lb(Z));
    }, []),
    Le = Oe.useCallback(
      (Z) => {
        ((s.current = Z),
          o(Z),
          c(i.current.snapshot()),
          (r.current = sd()),
          M.current.clear(),
          Z !== "playing" && e.current && document.pointerLockElement === e.current.canvas && document.exitPointerLock());
      },
      [i],
    );
  function We() {
    var L, ft, je;
    const Z = (L = e.current) == null ? void 0 : L.canvas;
    Z == null || Z.focus();
    try {
      (je = (ft = Z == null ? void 0 : Z.requestPointerLock) == null ? void 0 : ft.call(Z)) == null || je.catch(() => {});
    } catch {}
  }
  function Ze(Z) {
    !e.current || u || (Z && ((i.current = new id(Va(X.current.equipped), Z)), he(0), b(!1)), H.start(), Le("playing"), v.current || We());
  }
  Oe.useEffect(() => {
    if (!n.current) return;
    let Z;
    try {
      Z = Wb(n.current);
    } catch {
      h("3D rendering is unavailable here. Open the game in a desktop browser with WebGL enabled.");
      return;
    }
    ((Z.canvas.tabIndex = 0), Z.canvas.setAttribute("aria-label", "3D arena"), (e.current = Z));
    let L = 0,
      ft = 0,
      je = 0,
      lt = !1,
      Me = 0;
    const St = new Map(),
      ke = () => s.current === "playing",
      Ye = () => {
        ke() && Le("paused");
      },
      C = () => {
        const D = document.pointerLockElement === Z.canvas;
        (f(D), lt && !D && Ye(), (lt = D));
      },
      E = (D) => {
        if (ke()) {
          if (D.code === "Escape") {
            Ye();
            return;
          }
          Object.values(y.current.bindings).includes(D.code) && (D.preventDefault(), r.current.keys.add(D.code));
        }
      },
      q = (D) => {
        r.current.keys.delete(D.code);
      },
      ge = (D) => {
        !v.current &&
          ke() &&
          (document.pointerLockElement === Z.canvas || (D.target === Z.canvas && D.buttons !== 0)) &&
          ((r.current.dx += D.movementX), (r.current.dy += D.movementY));
      },
      ue = (D) => {
        !v.current && ke() && (D.preventDefault(), r.current.keys.add(`Mouse${D.button}`));
      },
      Ee = (D) => {
        r.current.keys.delete(`Mouse${D.button}`);
      },
      Te = (D) => D.preventDefault(),
      oe = () => {
        document.hidden && Ye();
      },
      le = (D) => {
        (D.preventDefault(), Ye(), h("The 3D renderer lost its connection. Reload the page to try again."));
      },
      we = (D) => {
        var de, ve;
        const re = ft ? (D - ft) / 1e3 : 0,
          K = Math.min(0.1, re);
        if (((ft = D), ke() && K > 0)) {
          const Se = Math.ceil(K / 0.011111111111111112),
            { keys: Ge, dx: pe, dy: Ke, moveX: Ue, moveY: Ae, actions: nt } = r.current,
            Dt = new Set([...(nt ?? []), ...M.current]);
          M.current.clear();
          const it = i.current,
            Rs = it.shotCount,
            Nr = (de = it.damageEvents.at(-1)) == null ? void 0 : de.id,
            xo = it.reload > 0,
            Cs = it.slide > 0,
            Ir = it.actors.map((ht) => ({ slide: ht.sliding, shot: ht.recoil }));
          for (let ht = 0; ht < Se; ht++)
            it.step(K / Se, { keys: Ge, dx: pe / Se, dy: Ke / Se, moveX: Ue, moveY: Ae, touch: v.current, actions: Dt }, y.current);
          if (
            (it.advanceClock(Math.max(0, re - K)),
            (r.current.dx = 0),
            (r.current.dy = 0),
            it.shotCount !== Rs && H.fire(it.weapon),
            it.damageEvents.length && ((ve = it.damageEvents.at(-1)) == null ? void 0 : ve.id) !== Nr && H.hit(),
            it.reload > 0 && !xo && H.reload(it.weapon),
            it.elapsed < Me && ((Me = 0), St.clear()),
            it.slide > 0 && !Cs && H.slide(),
            it.player.hp && it.player.pace > 1.5 && it.slide <= 0 && it.player.pos.y < 0.04)
          ) {
            const ht = it.sprint ? "sprint" : it.player.pace >= 9 ? "run" : "walk";
            it.elapsed - Me > (ht === "sprint" ? 0.21 : ht === "run" ? 0.28 : 0.43) && ((Me = it.elapsed), H.step(ht));
          }
          for (const ht of it.actors.slice(1)) {
            if (!ht.hp) continue;
            const Kn = ht.pos.distanceTo(it.player.pos),
              Bn = Math.max(0, 1 - Kn / 43) * 0.34;
            Bn &&
              (ht.recoil > Ir[ht.id].shot && H.fire(ht.weapon ?? gs, Bn),
              ht.sliding > Ir[ht.id].slide && H.slide(Bn),
              ht.sliding <= 0 &&
                ht.pace > 2 &&
                it.elapsed - (St.get(ht.id) ?? 0) > 0.3 &&
                (St.set(ht.id, it.elapsed), H.step(ht.pace >= 13 ? "sprint" : ht.pace >= 8 ? "run" : "walk", Bn)));
          }
          if (it.winner !== null) {
            if (Q.current !== it) {
              Q.current = it;
              const ht = it.rows.findIndex((Bn) => Bn.id === 0),
                Kn = Ub[ht] ?? 0;
              (ce({ ...X.current, coins: X.current.coins + Kn }), he(Kn), H.finish());
            }
            Le("results");
          }
          D - je > 54 && ((je = D), c(i.current.snapshot()));
        }
        (H.music(ke()), Z.render(i.current, s.current === "briefing", D, y.current, I.current), (L = requestAnimationFrame(we)));
      },
      ze = [
        ["keydown", E],
        ["keyup", q],
        ["mousemove", ge],
        ["mouseup", Ee],
        ["blur", Ye],
      ];
    return (
      ze.forEach(([D, re]) => window.addEventListener(D, re)),
      Z.canvas.addEventListener("mousedown", ue),
      Z.canvas.addEventListener("contextmenu", Te),
      Z.canvas.addEventListener("webglcontextlost", le),
      document.addEventListener("pointerlockchange", C),
      document.addEventListener("visibilitychange", oe),
      (L = requestAnimationFrame(we)),
      () => {
        (cancelAnimationFrame(L),
          ze.forEach(([D, re]) => window.removeEventListener(D, re)),
          document.removeEventListener("pointerlockchange", C),
          document.removeEventListener("visibilitychange", oe),
          document.pointerLockElement === Z.canvas && document.exitPointerLock(),
          Z.dispose(),
          H.dispose(),
          (e.current = null));
      }
    );
  }, [H, Le, i, ce]);
  const se = a === "playing",
    ee = l.rows.find((Z) => Z.id === 0),
    V = l.rows[0],
    ie = i.current.map,
    te = g.bindings,
    De = [
      [["forward", "left", "back", "right"].map((Z) => Tn(te[Z])).join(" "), "Move"],
      [Tn(te.fire), "Fire"],
      [Tn(te.focus), "Focus"],
      [Tn(te.reload), "Recharge"],
      [Tn(te.jump), "Jump"],
      [Tn(te.slide), "Slide / Crouch"],
      ["Esc", "Pause"],
    ],
    be = Va(G.equipped),
    He = i.current.weapon,
    Je = T.jsxs("div", {
      className: "volt-menu-actions",
      children: [
        T.jsxs("button", {
          className: "volt-menu-button",
          onClick: () => j(!0),
          children: [T.jsx(Cu, { size: 16 }), " ARMORY ", T.jsx(ri, { size: 14 })],
        }),
        T.jsxs("button", {
          className: "volt-menu-button",
          onClick: () => x(!0),
          children: [T.jsx(Kd, { size: 16 }), " SETTINGS ", T.jsx(ri, { size: 15 })],
        }),
        T.jsxs("button", {
          className: "volt-menu-button volt-wardrobe-button",
          onClick: () => P(!0),
          children: [T.jsx(eh, { size: 16 }), " WARDROBE ", T.jsx(ri, { size: 14 })],
        }),
      ],
    });
  return T.jsxs("main", {
    className: `volt ${R && se ? "volt-touch-game" : ""}`,
    children: [
      T.jsxs("div", {
        className: "volt-shell",
        children: [
          T.jsxs("header", {
            className: "volt-header",
            children: [
              T.jsxs("div", {
                className: "volt-brand",
                children: [
                  T.jsx("span", { className: "volt-brand-icon", children: T.jsx(yo, { size: 20, fill: "currentColor" }) }),
                  T.jsxs("span", { children: ["VOLT", T.jsx("span", { className: "volt-light", children: "ARENA" })] }),
                  T.jsx("span", { className: "volt-build", children: "// SIM BUILD 05" }),
                ],
              }),
              T.jsxs("div", {
                className: "volt-local",
                children: [T.jsx("i", {}), " OFFLINE SYSTEM ", T.jsx("span", { children: "•" }), " LOCAL MATCH"],
              }),
            ],
          }),
          T.jsxs("div", {
            className: "volt-rail",
            children: [
              T.jsxs("span", { children: [T.jsx("span", { className: "volt-index", children: "02" }), " MATCH CONSOLE"] }),
              T.jsxs("span", {
                className: "volt-dock",
                children: [T.jsx(Lm, { size: 14 }), " ", a === "briefing" ? "5 ARENAS / MAP VOTE" : ie.name.toUpperCase()],
              }),
            ],
          }),
          T.jsxs("section", {
            className: `volt-arena ${se ? "is-playing" : ""}`,
            "aria-label": "Volt Arena match console",
            children: [
              T.jsx("div", { className: "volt-canvas", ref: n }),
              !se && T.jsx("div", { className: "volt-shade" }),
              ["tl", "tr", "bl", "br"].map((Z) => T.jsx("span", { className: `volt-corner ${Z}` }, Z)),
              T.jsx("button", {
                className: `volt-pause volt-audio ${se ? "" : "volt-audio-menu"}`,
                onClick: Ie,
                "aria-label": fe ? "Unmute audio" : "Mute audio",
                "aria-pressed": fe,
                children: fe ? T.jsx(Nm, { size: 18 }) : T.jsx(Im, { size: 18 }),
              }),
              a === "briefing" &&
                T.jsxs(T.Fragment, {
                  children: [
                    T.jsxs("div", {
                      className: "volt-briefing",
                      children: [
                        T.jsxs("div", { className: "volt-kicker", children: [T.jsx("span", {}), " SIMULATION ONLINE"] }),
                        T.jsxs("h1", {
                          children: ["VOLT", T.jsx("br", {}), T.jsxs("em", { children: ["ARENA", T.jsx("span", { children: "." })] })],
                        }),
                        T.jsxs("div", {
                          className: "volt-mode",
                          children: [T.jsx(Um, { size: 16 }), " FREE-FOR-ALL ", T.jsx("b", { children: "/" }), " SOLO"],
                        }),
                        T.jsx("p", { children: "Vote on five large arenas, outscore five rivals, and earn coins for your next loadout." }),
                        T.jsxs("button", {
                          className: "volt-primary",
                          disabled: !!u,
                          onClick: () => b(!0),
                          children: [T.jsx(yo, { size: 17, fill: "currentColor" }), " ENTER ARENA ", T.jsx(ri, { size: 18 })],
                        }),
                        Je,
                        T.jsxs("div", {
                          className: "volt-loadout",
                          children: [
                            T.jsxs("span", { children: [vs[N.operator].toUpperCase(), " / ", be.name.toUpperCase()] }),
                            T.jsxs("b", { className: "volt-coins", children: [T.jsx(wl, { size: 13 }), G.coins] }),
                          ],
                        }),
                        T.jsxs("div", {
                          className: "volt-note",
                          children: [T.jsx(Bm, { size: 13 }), " ", R ? "MOBILE · TOUCH CONTROLS" : "DESKTOP · KEYBOARD + MOUSE"],
                        }),
                      ],
                    }),
                    T.jsxs("aside", {
                      className: "volt-objective",
                      children: [
                        T.jsxs("span", { children: ["FIELD BRIEF ", T.jsx("b", { children: "02" })] }),
                        T.jsxs("div", { children: [T.jsx(zm, { size: 15 }), " 6 COMBATANTS"] }),
                        T.jsxs("div", { children: [T.jsx(Cu, { size: 15 }), " ", Ti.length, " LARGE MAPS"] }),
                        T.jsxs("div", { children: [T.jsx(Fm, { size: 15 }), " 5-MINUTE MATCH"] }),
                        T.jsx("div", { className: "volt-map-size", children: "KILLS · DEATHS · DAMAGE" }),
                      ],
                    }),
                  ],
                }),
              se &&
                T.jsxs(T.Fragment, {
                  children: [
                    T.jsxs("div", {
                      className: "volt-hud-top",
                      children: [
                        T.jsxs("div", {
                          className: "volt-timer",
                          children: [
                            T.jsx("small", { children: "TIME LEFT" }),
                            T.jsx("strong", { children: $b(l.time) }),
                            T.jsxs("small", { children: [ci[V.id], " · ", V.kills, " KO"] }),
                          ],
                        }),
                        T.jsx("button", {
                          className: "volt-pause",
                          onClick: () => Le("paused"),
                          "aria-label": "Pause match",
                          children: T.jsx(Hm, { size: 19 }),
                        }),
                      ],
                    }),
                    T.jsx("div", { className: "volt-current-sector", children: l.sector }),
                    T.jsxs("div", {
                      className: "volt-board",
                      children: [
                        T.jsxs("div", {
                          className: "volt-board-heading",
                          children: ["LIVE STANDINGS ", T.jsx("span", { children: "KO" })],
                        }),
                        l.rows.map((Z, L) =>
                          T.jsxs(
                            "div",
                            {
                              className: `volt-row ${Z.id ? "" : "self"}`,
                              children: [
                                T.jsx("span", { children: L + 1 }),
                                T.jsx("i", { style: { background: eu[Z.id] } }),
                                T.jsx("b", { children: ci[Z.id] }),
                                T.jsx("strong", { children: Z.kills }),
                              ],
                            },
                            Z.id,
                          ),
                        ),
                      ],
                    }),
                    T.jsx("div", { className: "volt-feed", children: l.feed.map((Z, L) => T.jsx("div", { children: Z }, `${Z}-${L}`)) }),
                    !!l.health &&
                      T.jsxs("div", {
                        className: `volt-crosshair ${l.stance === "FOCUSED" ? "focused" : ""} ${l.hit > 0 ? "hit" : ""}`,
                        "aria-hidden": "true",
                        children: [T.jsx("i", {}), T.jsx("b", {})],
                      }),
                    l.impacts.map((Z) =>
                      T.jsx(
                        "div",
                        {
                          className: "volt-impact",
                          style: { transform: `rotate(${Z.angle}rad)`, opacity: Z.opacity },
                          "aria-label": "Direction of incoming damage",
                          children: T.jsx(km, { size: 26 }),
                        },
                        Z.id,
                      ),
                    ),
                    l.hurt > 0 && T.jsx("div", { className: "volt-hurt", style: { opacity: l.hurt / 0.26 } }),
                    !l.health &&
                      T.jsxs("div", {
                        className: "volt-respawning",
                        children: [
                          T.jsx("strong", { children: "OFFLINE" }),
                          T.jsxs("span", { children: ["REBOOT IN ", Math.max(1, Math.ceil(l.respawn))] }),
                        ],
                      }),
                    !d &&
                      !R &&
                      T.jsxs("div", {
                        className: "volt-fallback",
                        children: [
                          T.jsx("button", { onClick: We, children: "Capture mouse" }),
                          T.jsx("span", { children: "or drag in arena to look" }),
                        ],
                      }),
                    !!l.health && l.stance !== "READY" && T.jsx("div", { className: "volt-stance", children: l.stance }),
                    T.jsxs("div", {
                      className: "volt-hud-bottom",
                      children: [
                        T.jsxs("div", {
                          className: "volt-stat",
                          children: [
                            T.jsx(Gm, { size: 21 }),
                            T.jsxs("div", {
                              children: [
                                T.jsx("small", { children: "SHIELD" }),
                                T.jsx("strong", { children: l.health }),
                                T.jsx("span", { className: "volt-health-bar", children: T.jsx("i", { style: { width: `${l.health}%` } }) }),
                              ],
                            }),
                          ],
                        }),
                        T.jsxs("div", {
                          className: "volt-stat",
                          children: [
                            T.jsx(yo, { size: 21 }),
                            T.jsxs("div", {
                              children: [
                                T.jsx("small", { children: l.reload ? "RECHARGING" : He.capacity ? "AMMO" : "MELEE" }),
                                T.jsx("strong", {
                                  children: He.capacity
                                    ? T.jsxs(T.Fragment, { children: [l.ammo, T.jsxs("sub", { children: [" / ", He.capacity] })] })
                                    : T.jsx(T.Fragment, { children: "∞" }),
                                }),
                                T.jsx("span", { className: "volt-weapon-hud", children: He.name }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    R &&
                      T.jsx(Qb, {
                        move: (Z, L) => {
                          ((r.current.moveX = Z), (r.current.moveY = L));
                        },
                        look: (Z, L) => {
                          ((r.current.dx += Z * 2.3), (r.current.dy += L * 2.3));
                        },
                        action: (Z, L) => {
                          var ft, je;
                          L
                            ? ((ft = r.current.actions) == null || ft.add(Z), M.current.add(Z))
                            : (je = r.current.actions) == null || je.delete(Z);
                        },
                      }),
                  ],
                }),
              a === "paused" &&
                T.jsxs("div", {
                  className: "volt-briefing volt-state",
                  children: [
                    T.jsxs("div", { className: "volt-kicker", children: [T.jsx("span", {}), " SIMULATION SUSPENDED"] }),
                    T.jsxs("h2", { children: ["Paused", T.jsx("span", { children: "." })] }),
                    T.jsx("p", { children: "The clock and combat stop until you return." }),
                    T.jsxs("button", {
                      className: "volt-primary",
                      disabled: !!u,
                      onClick: () => Ze(),
                      children: ["RESUME MATCH ", T.jsx(ri, { size: 18 })],
                    }),
                    Je,
                    T.jsx("button", { className: "volt-secondary", onClick: () => Le("briefing"), children: "Back to briefing" }),
                  ],
                }),
              a === "results" &&
                T.jsxs("div", {
                  className: "volt-briefing volt-state",
                  children: [
                    T.jsxs("div", { className: "volt-kicker", children: [T.jsx("span", {}), " MATCH COMPLETE"] }),
                    T.jsxs("h2", { children: [l.winner === 0 ? "Victory" : "Debrief", T.jsx("span", { children: "." })] }),
                    T.jsxs("p", {
                      children: [
                        l.winner === 0 ? "You won the round." : `${ci[l.winner ?? 0]} won the round.`,
                        " You placed #",
                        l.rows.findIndex((Z) => Z.id === 0) + 1,
                        " with ",
                        ee.kills,
                        " knockouts.",
                      ],
                    }),
                    T.jsxs("div", {
                      className: "volt-reward",
                      children: [T.jsx(wl, { size: 15 }), " +", Y, " COINS · ", G.coins, " TOTAL"],
                    }),
                    T.jsx("div", {
                      className: "volt-podium",
                      "aria-label": "Top three",
                      children: l.rows
                        .slice(0, 3)
                        .map((Z, L) =>
                          T.jsxs(
                            "div",
                            {
                              children: [
                                T.jsx("small", { children: ["1ST", "2ND", "3RD"][L] }),
                                T.jsx("b", { children: ci[Z.id] }),
                                T.jsxs("span", { children: [Z.kills, " K · ", Z.deaths, " D"] }),
                                T.jsxs("span", { children: [Z.damage, " DMG"] }),
                              ],
                            },
                            Z.id,
                          ),
                        ),
                    }),
                    T.jsxs("div", {
                      className: "volt-results volt-rankings",
                      children: [
                        T.jsxs("div", {
                          children: [
                            T.jsx("span", { children: "RANK" }),
                            T.jsx("span", { children: "K" }),
                            T.jsx("span", { children: "D" }),
                            T.jsx("span", { children: "DMG" }),
                          ],
                        }),
                        l.rows.map((Z, L) =>
                          T.jsxs(
                            "div",
                            {
                              children: [
                                T.jsxs("span", { children: [L + 1, ". ", ci[Z.id]] }),
                                T.jsx("b", { children: Z.kills }),
                                T.jsx("span", { children: Z.deaths }),
                                T.jsx("span", { children: Z.damage }),
                              ],
                            },
                            Z.id,
                          ),
                        ),
                      ],
                    }),
                    T.jsxs("button", {
                      className: "volt-primary",
                      disabled: !!u,
                      onClick: () => b(!0),
                      children: [T.jsx($d, { size: 17 }), " PLAY AGAIN ", T.jsx(ri, { size: 18 })],
                    }),
                    Je,
                    T.jsx("button", { className: "volt-secondary", onClick: () => Le("briefing"), children: "Back to briefing" }),
                  ],
                }),
              u && T.jsx("div", { className: "volt-error", role: "alert", children: u }),
            ],
          }),
          T.jsxs("footer", {
            className: "volt-footer",
            children: [
              T.jsx("div", { className: "volt-footer-title", children: "FIELD CONTROLS" }),
              T.jsx("div", {
                className: "volt-keys",
                children: De.map(([Z, L]) => T.jsxs("span", { children: [T.jsx("kbd", { children: Z }), L] }, L)),
              }),
              T.jsxs("div", { className: "volt-footer-status", children: [T.jsx("i", {}), " ", se ? "MATCH LIVE" : "LOCAL SIM"] }),
            ],
          }),
        ],
      }),
      O && T.jsx(Kb, { look: N, save: k, close: () => P(!1) }),
      S && T.jsx(Jb, { onClose: () => b(!1), onStart: Ze }),
      U && T.jsx(_b, { profile: G, onClose: () => j(!1), onUnlock: xe, onEquip: ye }),
      m && T.jsx(jb, { settings: g, onChange: _e, onClose: () => x(!1) }),
    ],
  });
}
