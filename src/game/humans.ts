// Real human bodies for the fighters. Each operator is a rigged, textured human model
// (MakeHuman output, CC0 — see src/assets/models/CREDITS.md). The models ship without
// animation clips, so walking, sliding and weapon holds are posed on the bones here.
import {
  Box3,
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  SkinnedMesh,
  SRGBColorSpace,
  Vector3,
  type Texture,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import m0 from "@/assets/models/hq-human-0.glb.asset.json";
import m1 from "@/assets/models/hq-human-1.glb.asset.json";
import m2 from "@/assets/models/hq-human-2.glb.asset.json";
import m3 from "@/assets/models/hq-human-3.glb.asset.json";
import m4 from "@/assets/models/hq-human-4.glb.asset.json";
import m5 from "@/assets/models/hq-human-5.glb.asset.json";
import m6 from "@/assets/models/hq-human-6.glb.asset.json";
import m7 from "@/assets/models/hq-human-7.glb.asset.json";
import m8 from "@/assets/models/hq-human-8.glb.asset.json";
import m9 from "@/assets/models/hq-human-9.glb.asset.json";
import m10 from "@/assets/models/hq-human-10.glb.asset.json";
import m11 from "@/assets/models/hq-human-11.glb.asset.json";
import m12 from "@/assets/models/hq-human-12.glb.asset.json";
import m13 from "@/assets/models/hq-human-13.glb.asset.json";
import m14 from "@/assets/models/hq-human-14.glb.asset.json";
import m15 from "@/assets/models/hq-human-15.glb.asset.json";
import gear0 from "@/assets/gear/gear-glasses.glb.asset.json";
import gear1 from "@/assets/gear/gear-round_spectacles.glb.asset.json";
import gear2 from "@/assets/gear/gear-fishermans_hat.glb.asset.json";
import gear3 from "@/assets/gear/gear-beanie.glb.asset.json";
import gear4 from "@/assets/gear/gear-cap.glb.asset.json";
import gear5 from "@/assets/gear/gear-helmet.glb.asset.json";
import gear6 from "@/assets/gear/gear-goggles.glb.asset.json";
import gear7 from "@/assets/gear/gear-balaclava.glb.asset.json";

/** One entry per operator, in the order of the operator list in VoltArena. */
const HUMANS = [
  { url: m0.url, height: 1.82 },
  { url: m1.url, height: 1.7 },
  { url: m2.url, height: 1.86 },
  { url: m3.url, height: 1.78 },
  { url: m4.url, height: 1.72 },
  { url: m5.url, height: 1.76 },
  { url: m6.url, height: 1.84 },
  { url: m7.url, height: 1.68 },
  { url: m8.url, height: 1.8 },
  { url: m9.url, height: 1.66 },
  { url: m10.url, height: 1.85 },
  { url: m11.url, height: 1.64 },
  { url: m12.url, height: 1.83 },
  { url: m13.url, height: 1.69 },
  { url: m14.url, height: 1.77 },
  { url: m15.url, height: 1.74 },
] as const;

/** Names shown in the Wardrobe, in the same order as the gear models below (after "None"). */
export const GEAR_NAMES = ["None", "Glasses", "Round Spectacles", "Bucket Hat", "Beanie", "Hard Cap", "Helmet", "Goggles", "Balaclava"];
/**
 * How each headgear model sits on a 1.78 m person: `w` is its width on the head, `sy` squashes its height,
 * `top` is where its highest point sits relative to the top of the head, `front` (when set) is how far its
 * front sits ahead of the head centre, `z` shifts it forward, `hide` says which hair it covers.
 */
const GEAR: readonly { url: string; w: number; sy: number; top: number; front?: number; z: number; hide: string; trim: boolean }[] = [
  { url: gear0.url, w: 0.146, sy: 1, top: -0.098, front: 0.106, z: 0, hide: "none", trim: false },
  { url: gear1.url, w: 0.15, sy: 1, top: -0.1, front: 0.106, z: 0, hide: "none", trim: false },
  { url: gear2.url, w: 0.3, sy: 1, top: 0.03, z: 0, hide: "hair", trim: false },
  { url: gear3.url, w: 0.2, sy: 0.72, top: 0.03, z: 0, hide: "hair", trim: true },
  { url: gear4.url, w: 0.225, sy: 1, top: 0.04, z: 0, hide: "hair", trim: true },
  { url: gear5.url, w: 0.23, sy: 1, top: 0.05, z: 0, hide: "hair", trim: true },
  { url: gear6.url, w: 0.2, sy: 1, top: -0.075, z: 0, hide: "none", trim: false },
  { url: gear7.url, w: 0.19, sy: 1, top: 0.012, z: 0, hide: "all", trim: true },
];

/** Fabric patterns for clothes: name and the four colours of the pattern. */
export const FABRIC_NAMES = ["Plain", "Woodland", "Desert", "Urban", "Arctic", "Tiger", "Night"];
const FABRICS: readonly (readonly string[] | null)[] = [
  null,
  ["#5b6b3a", "#3f4a2a", "#7a6a48", "#23281b"],
  ["#c9b48a", "#a88f63", "#e0d2b0", "#8a7350"],
  ["#8a8f96", "#5c6168", "#b8bcc2", "#33363b"],
  ["#e8ecef", "#c3cad1", "#9aa5b0", "#f8fafb"],
  ["#8a7a3c", "#2a2a1c", "#5c5a2e", "#16160f"],
  ["#23272e", "#15181d", "#343a44", "#0c0e11"],
];
const TIGER = 5;

/** Bots and fighters are drawn this much larger than life. */
export const FIGHTER_SCALE = 1.22;
/** Fighters are drawn a little heavier than the source models: wider and deeper, same height. */
const BUILD = { x: 1.17, z: 1.22 };
/** First-person body: how far the camera sits behind and above the eyes of the model. */
const FP = { eye: 0.9, back: -0.14 };

// Feel constants for the bone poses.
const KNEE_BASE = 0.1;
const KNEE_BACK = 0.95;
const KNEE_FRONT = 0.45;
const SLIDE = { frontThigh: 1.35, frontKnee: 0.25, backThigh: 1.5, backKnee: 2.0 };
const JUMP = { thigh: [0.95, 0.3], knee: [1.5, 0.95] } as const; // legs tucked in the air
const RELOAD_TILT = 0.2; // the gun tips up while the magazine is changed

export type Hold = "none" | "gun" | "melee";
export interface HumanRig {
  root: Object3D;
  torso: Object3D;
  legs: Object3D[];
  arms: Object3D[];
  held: Object3D | null;
  /** `air` and `reload` run from 0 to 1. */
  sync?: (sliding: boolean, air: number, reload: number) => void;
  /** First-person body only: put the hands on these world-space points. */
  hands?: (right: Vector3, left: Vector3) => void;
}
export interface HumanLook {
  model: number;
  suit: number;
  trim: number;
  /** Index into GEAR_NAMES. */
  gear: number;
  /** Index into FABRIC_NAMES. */
  fabric: number;
  hold: Hold;
  /** The player's own body, seen from its eyes: no head, arms follow the gun every frame. */
  fp?: boolean;
}

interface Source {
  scene: Object3D;
  height: number;
  minY: number;
}
interface GearSource {
  scene: Object3D;
  box: Box3;
}

const newLoader = () => {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  return loader;
};

const cache = new Map<number, Promise<Source>>();
function load(index: number): Promise<Source> {
  let p = cache.get(index);
  if (!p) {
    const entry = HUMANS[index] ?? HUMANS[0];
    p = newLoader()
      .loadAsync(entry.url)
      .then((gltf) => {
        const box = new Box3().setFromObject(gltf.scene);
        return { scene: gltf.scene, height: Math.max(0.01, box.max.y - box.min.y), minY: box.min.y };
      });
    cache.set(index, p);
  }
  return p;
}

const gearCache = new Map<number, Promise<GearSource>>();
function loadGear(index: number): Promise<GearSource | null> {
  const entry = GEAR[index - 1];
  if (!entry) return Promise.resolve(null);
  let p = gearCache.get(index);
  if (!p) {
    p = newLoader()
      .loadAsync(entry.url)
      .then((gltf) => {
        gltf.scene.updateMatrixWorld(true);
        gltf.scene.traverse((o) => {
          if (o instanceof Mesh) o.userData["shared"] = true;
        });
        return { scene: gltf.scene, box: new Box3().setFromObject(gltf.scene) };
      });
    gearCache.set(index, p);
  }
  return p;
}

const tint = (hex: number) => {
  const c = new Color(hex);
  const max = Math.max(c.r, c.g, c.b, 0.001);
  return c.multiplyScalar(Math.min(2.6, 1 / max));
};

const kind = (name: string) =>
  /body/i.test(name)
    ? "skin"
    : /iris/i.test(name)
      ? "eye"
      : /suit|skirt|shirt/i.test(name)
        ? "clothes"
        : /shoe|sandal|sneaker|boot/i.test(name)
          ? "shoes"
          : /beard|moustache/i.test(name)
            ? "beard"
            : "hair";

const fabricCache = new Map<string, Texture>();
/** The garment's own texture with a printed pattern laid under its folds and shading. */
function fabricTexture(base: Texture, fabric: number): Texture | null {
  const colors = FABRICS[fabric];
  const image = base.image as CanvasImageSource | undefined;
  if (!colors || !image) return null;
  const key = `${base.uuid}:${fabric}`;
  const hit = fabricCache.get(key);
  if (hit) return hit;
  const size = 512;
  const make = () => {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    return c;
  };
  const canvas = make();
  const g = canvas.getContext("2d");
  const shade = make();
  const sg = shade.getContext("2d");
  if (!g || !sg) return null;
  try {
    // Folds and seams of the garment, without its colour.
    sg.drawImage(image, 0, 0, size, size);
    sg.globalCompositeOperation = "saturation";
    sg.fillStyle = "#808080";
    sg.fillRect(0, 0, size, size);

    let seed = 97 + fabric * 131;
    const rnd = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    g.fillStyle = colors[0] ?? "#666";
    g.fillRect(0, 0, size, size);
    for (let layer = 1; layer < colors.length; layer++) {
      g.fillStyle = colors[layer] ?? "#333";
      for (let n = 0; n < 46; n++) {
        const cx = rnd() * size;
        const cy = rnd() * size;
        for (let k = 0; k < 4; k++) {
          const stripe = fabric === TIGER;
          g.beginPath();
          g.ellipse(
            cx + (rnd() - 0.5) * 34,
            cy + (rnd() - 0.5) * (stripe ? 8 : 34),
            stripe ? 30 + rnd() * 46 : 7 + rnd() * 17,
            stripe ? 3 + rnd() * 5 : 6 + rnd() * 14,
            stripe ? (rnd() - 0.5) * 0.5 : rnd() * Math.PI,
            0,
            Math.PI * 2,
          );
          g.fill();
        }
      }
    }
    g.globalCompositeOperation = "soft-light";
    g.drawImage(shade, 0, 0);
    g.globalCompositeOperation = "destination-in";
    g.drawImage(image, 0, 0, size, size);
  } catch {
    return null;
  }
  const tex = new CanvasTexture(canvas);
  tex.flipY = base.flipY;
  tex.wrapS = base.wrapS;
  tex.wrapT = base.wrapT;
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  fabricCache.set(key, tex);
  return tex;
}

const v1 = new Vector3();
const v2 = new Vector3();
const X_AXIS = new Vector3(1, 0, 0);

/** Rotate `bone` so that the line to `child` points along `dir` (world space). */
function aim(bone: Object3D, child: Object3D, dir: Vector3) {
  const from = child.getWorldPosition(v2).sub(bone.getWorldPosition(v1)).normalize();
  const delta = new Quaternion().setFromUnitVectors(from, dir);
  const world = bone.getWorldQuaternion(new Quaternion());
  const parent = bone.parent ? bone.parent.getWorldQuaternion(new Quaternion()).invert() : new Quaternion();
  bone.quaternion.copy(parent.multiply(delta).multiply(world));
  bone.updateWorldMatrix(false, true);
}

/** Two-bone reach: bend the arm so the hand lands on `target`, elbow leaning toward `hint`. */
function reach(upper: Object3D, lower: Object3D, hand: Object3D, target: Vector3, hint: Vector3) {
  const s = upper.getWorldPosition(new Vector3());
  const e = lower.getWorldPosition(new Vector3());
  const h = hand.getWorldPosition(new Vector3());
  const l1 = e.distanceTo(s);
  const l2 = h.distanceTo(e);
  const d = target.clone().sub(s);
  const dist = Math.max(0.05, Math.min(d.length(), (l1 + l2) * 0.98));
  d.normalize();
  const along = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
  const out = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  const perp = hint.clone().addScaledVector(d, -hint.dot(d)).normalize();
  const elbow = s.clone().addScaledVector(d, along).addScaledVector(perp, out);
  aim(upper, lower, elbow.clone().sub(s).normalize());
  aim(lower, hand, s.clone().addScaledVector(d, dist).sub(elbow).normalize());
}

/** Builds the headgear model, sized and placed around the origin at the top of the head, facing -Z. */
function buildGear(index: number, src: GearSource, trim: number, f: number): Object3D {
  const spec = GEAR[index - 1];
  const holder = new Group();
  if (!spec) return holder;
  const model = src.scene.clone(true);
  const size = src.box.getSize(new Vector3());
  const s = (spec.w * f) / Math.max(0.001, size.x);
  model.scale.set(s, s * spec.sy, s);
  const cx = (src.box.min.x + src.box.max.x) / 2;
  model.position.set(
    -cx * s,
    spec.top * f - src.box.max.y * s * spec.sy,
    spec.front === undefined ? spec.z * f : spec.front * f - src.box.max.z * s,
  );
  model.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    o.castShadow = true;
    if (!spec.trim) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material;
    if (!(m instanceof MeshStandardMaterial)) return;
    const hsl = { h: 0, s: 0, l: 0 };
    m.color.getHSL(hsl);
    if (hsl.l < 0.12 || m.transparent) return;
    const mat = m.clone();
    mat.userData["shared"] = true;
    mat.color.set(trim);
    o.material = mat;
  });
  holder.rotation.y = Math.PI; // models face +Z
  holder.add(model);
  return holder;
}

/** Loads the operator's body and mounts it on the rig once it arrives. */
export function attachHuman(rig: HumanRig, look: HumanLook) {
  const entry = HUMANS[look.model] ?? HUMANS[0];
  Promise.all([load(look.model), loadGear(look.gear)])
    .then(([src, gearSrc]) => {
      if (rig.root.userData["dead"]) return;
      const body = cloneSkinned(src.scene);
      const k = entry.height / src.height;
      const wrap = new Group();
      wrap.rotation.y = Math.PI; // models face +Z, the game faces -Z
      wrap.scale.set(k * BUILD.x, k, k * BUILD.z);
      wrap.position.y = -src.minY * k;
      if (look.fp) wrap.position.set(0, -src.minY * k - entry.height * FP.eye, FP.back);
      wrap.add(body);

      const hide = GEAR[look.gear - 1]?.hide ?? "none";
      const suit = tint(look.suit);
      const trim = tint(look.trim);
      body.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.castShadow = true;
        o.receiveShadow = true;
        o.userData["shared"] = true;
        if (o instanceof SkinnedMesh) o.frustumCulled = false;
        const src0 = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!(src0 instanceof MeshStandardMaterial)) return;
        const mat = src0.clone();
        mat.userData["shared"] = true;
        const what = kind(src0.name);
        if (what === "clothes") {
          const printed = mat.map ? fabricTexture(mat.map, look.fabric) : null;
          if (printed) {
            mat.map = printed;
            mat.color.set(0xffffff).lerp(suit, 0.18);
          } else mat.color.copy(suit);
        } else if (what === "shoes") mat.color.copy(trim).lerp(new Color(0xffffff), 0.35);
        else if (what === "skin") {
          mat.metalness = 0;
          mat.roughness = Math.max(mat.roughness, 0.62);
        } else if ((what === "hair" && hide !== "none") || (what === "beard" && hide === "all")) o.visible = false;
        o.material = mat;
      });

      // Pose in character space (wrap has no parent yet, so world space is character space).
      wrap.updateMatrixWorld(true);
      const bone = (name: string) => body.getObjectByName(name);
      const side = (s: "l" | "r") => ({
        thigh: bone(`thigh_${s}`),
        calf: bone(`calf_${s}`),
        upper: bone(`upperarm_${s}`),
        lower: bone(`lowerarm_${s}`),
        hand: bone(`hand_${s}`),
      });
      const sides = [side("l"), side("r")] as const; // left is -X after the turn, like legs[0]
      const head = bone("head");
      if (head && look.fp) {
        head.scale.setScalar(0.001);
        bone("neck_01")?.scale.setScalar(0.001);
      } else if (head) {
        // Keep the face its natural width on the heavier body.
        const q = head.getWorldQuaternion(new Quaternion());
        const axis = (x: number, y: number, z: number) => {
          const d = new Vector3(x, y, z).applyQuaternion(q);
          return 1 / Math.hypot(d.x * BUILD.x, d.y, d.z * BUILD.z);
        };
        head.scale.set(axis(1, 0, 0) * BUILD.x * 0.94, axis(0, 1, 0), axis(0, 0, 1) * BUILD.z * 0.9);
      }
      if (look.fp) {
        const arms = sides.map((b) =>
          b.upper && b.lower && b.hand
            ? { upper: b.upper, lower: b.lower, hand: b.hand, rest: [b.upper.quaternion.clone(), b.lower.quaternion.clone()] as const }
            : null,
        );
        const hints = [new Vector3(-0.7, -1, 0.2), new Vector3(0.8, -1, 0.3)];
        const rq = new Quaternion();
        const hint = new Vector3();
        rig.hands = (right, left) => {
          rig.root.getWorldQuaternion(rq);
          arms.forEach((a, i) => {
            if (!a) return;
            a.upper.quaternion.copy(a.rest[0]);
            a.lower.quaternion.copy(a.rest[1]);
            a.upper.updateWorldMatrix(true, true);
            reach(a.upper, a.lower, a.hand, i === 1 ? right : left, hint.copy(hints[i] ?? hints[0]!).applyQuaternion(rq));
          });
        };
      }

      // The support arm has two poses: on the foregrip, and down at the magazine while reloading.
      let support: { upper: Object3D; lower: Object3D; hold: [Quaternion, Quaternion]; mag: [Quaternion, Quaternion] } | undefined;
      sides.forEach((b, i) => {
        if (look.fp || !b.upper || !b.lower || !b.hand) return;
        const sign = i === 0 ? -1 : 1;
        const s = b.upper.getWorldPosition(new Vector3());
        const gunY = s.y - 0.08;
        if (rig.held) {
          rig.held.position.x = 0.1;
          rig.held.position.y = gunY;
        }
        if (look.hold === "gun" && i === 1) {
          reach(b.upper, b.lower, b.hand, new Vector3(0.11, gunY - 0.1, -0.06), new Vector3(0.7, -1, 0.5));
        } else if (look.hold === "gun") {
          const rest: [Quaternion, Quaternion] = [b.upper.quaternion.clone(), b.lower.quaternion.clone()];
          reach(b.upper, b.lower, b.hand, new Vector3(0.1, gunY - 0.24, -0.2), new Vector3(-0.6, -1, 0.1));
          const mag: [Quaternion, Quaternion] = [b.upper.quaternion.clone(), b.lower.quaternion.clone()];
          b.upper.quaternion.copy(rest[0]);
          b.lower.quaternion.copy(rest[1]);
          b.upper.updateWorldMatrix(false, true);
          reach(b.upper, b.lower, b.hand, new Vector3(0.09, gunY - 0.05, -0.36), new Vector3(-0.6, -1, 0.1));
          support = { upper: b.upper, lower: b.lower, hold: [b.upper.quaternion.clone(), b.lower.quaternion.clone()], mag };
        } else if (look.hold === "melee" && i === 1) {
          reach(b.upper, b.lower, b.hand, new Vector3(0.12, gunY - 0.2, -0.02), new Vector3(0.6, -1, 0.6));
        } else {
          aim(b.upper, b.lower, new Vector3(sign * 0.13, -1, 0.03).normalize());
          aim(b.lower, b.hand, new Vector3(sign * 0.07, -1, -0.14).normalize());
        }
      });

      // Headgear rides on the head bone.
      if (head && gearSrc) {
        const hp = head.getWorldPosition(new Vector3());
        const f = entry.height / 1.78;
        const holder = buildGear(look.gear, gearSrc, look.trim, f);
        holder.position.set(hp.x, entry.height - 0.015 * f, hp.z - 0.012 * f);
        holder.updateMatrixWorld(true);
        head.attach(holder);
      }

      // Legs swing about the character's left-right axis.
      const hinge = (b: Object3D | undefined) => {
        if (!b || !b.parent) return null;
        const axis = X_AXIS.clone().applyQuaternion(b.parent.getWorldQuaternion(new Quaternion()).invert());
        return { b, axis, rest: b.quaternion.clone() };
      };
      const legs = sides.map((b) => ({ thigh: hinge(b.thigh), calf: hinge(b.calf) }));
      const q = new Quaternion();
      const turn = (h: ReturnType<typeof hinge>, angle: number) => {
        if (h) h.b.quaternion.copy(q.setFromAxisAngle(h.axis, angle)).multiply(h.rest);
      };
      let lastReload = -1;
      rig.sync = (sliding, air, reload) => {
        legs.forEach((leg, i) => {
          const a = rig.legs[i]?.rotation.x ?? 0;
          if (sliding) {
            turn(leg.thigh, i === 0 ? SLIDE.frontThigh : SLIDE.backThigh);
            turn(leg.calf, -(i === 0 ? SLIDE.frontKnee : SLIDE.backKnee));
          } else {
            const knee = KNEE_BASE + (a < 0 ? KNEE_BACK : KNEE_FRONT) * Math.abs(a);
            turn(leg.thigh, a + ((JUMP.thigh[i] ?? 0) - a) * air);
            turn(leg.calf, -(knee + ((JUMP.knee[i] ?? 0) - knee) * air));
          }
        });
        if (reload !== lastReload) {
          lastReload = reload;
          if (support) {
            support.upper.quaternion.slerpQuaternions(support.hold[0], support.mag[0], reload);
            support.lower.quaternion.slerpQuaternions(support.hold[1], support.mag[1], reload);
          }
          if (rig.held) {
            rig.held.rotation.x = RELOAD_TILT * reload;
            const open = rig.held.userData["reload"] as ((k: number) => void) | undefined;
            open?.(reload);
          }
        }
      };
      rig.torso.add(wrap);
    })
    .catch((err) => console.error("Could not load fighter model", err));
}
