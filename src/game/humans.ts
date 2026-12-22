// Real human bodies for the fighters. Each operator is a rigged, textured human model
// (MakeHuman output, CC0 — see src/assets/models/CREDITS.md). The models ship without
// animation clips, so walking, sliding and weapon holds are posed on the bones here.
import { Box3, Color, Group, Mesh, MeshStandardMaterial, Object3D, Quaternion, SkinnedMesh, Vector3 } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";
import m0 from "@/assets/models/human-0.glb.asset.json";
import m1 from "@/assets/models/human-1.glb.asset.json";
import m2 from "@/assets/models/human-2.glb.asset.json";
import m3 from "@/assets/models/human-3.glb.asset.json";
import m4 from "@/assets/models/human-4.glb.asset.json";
import m5 from "@/assets/models/human-5.glb.asset.json";
import m6 from "@/assets/models/human-6.glb.asset.json";
import m7 from "@/assets/models/human-7.glb.asset.json";
import m8 from "@/assets/models/human-8.glb.asset.json";
import m9 from "@/assets/models/human-9.glb.asset.json";
import m10 from "@/assets/models/human-10.glb.asset.json";
import m11 from "@/assets/models/human-11.glb.asset.json";
import m12 from "@/assets/models/human-12.glb.asset.json";
import m13 from "@/assets/models/human-13.glb.asset.json";
import m14 from "@/assets/models/human-14.glb.asset.json";
import m15 from "@/assets/models/human-15.glb.asset.json";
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
export const GEAR_NAMES = ["None", "Glasses", "Round Spectacles", "Bucket Hat", "Beanie", "Cap", "Helmet", "Goggles", "Balaclava"];
/**
 * How each headgear model sits on a 1.78 m person: `scale`, `drop` (model origin below the top of the head),
 * `forward` (toward the face), which hair it covers and whether it takes the trim colour.
 */
const GEAR = [
  { url: gear0.url, scale: 1.02, drop: 0.142, forward: 0.088, hide: "none", trim: false },
  { url: gear1.url, scale: 0.88, drop: 0.118, forward: 0.09, hide: "none", trim: false },
  { url: gear2.url, scale: 0.98, drop: 0.085, forward: 0.0, hide: "hair", trim: false },
  { url: gear3.url, scale: 0.86, drop: 0.15, forward: 0.0, hide: "hair", trim: true },
  { url: gear4.url, scale: 0.72, drop: 0.165, forward: 0.0, hide: "hair", trim: true },
  { url: gear5.url, scale: 0.76, drop: 0.175, forward: 0.0, hide: "hair", trim: true },
  { url: gear6.url, scale: 0.8, drop: 0.16, forward: 0.0, hide: "none", trim: false },
  { url: gear7.url, scale: 0.92, drop: 0.275, forward: 0.0, hide: "all", trim: true },
] as const;

/** Fabric patterns for clothes: name and the three blotch colours laid over the base. */
export const FABRIC_NAMES = ["Plain", "Woodland", "Desert", "Urban", "Arctic", "Tiger", "Night"];
const FABRICS = [
  null,
  ["#5b6b3a", "#3f4a2a", "#7a6a48", "#23281b"],
  ["#c9b48a", "#a88f63", "#e0d2b0", "#8a7350"],
  ["#8a8f96", "#5c6168", "#b8bcc2", "#33363b"],
  ["#e8ecef", "#c3cad1", "#9aa5b0", "#f8fafb"],
  ["#8a7a3c", "#2a2a1c", "#5c5a2e", "#16160f"],
  ["#23272e", "#15181d", "#343a44", "#0c0e11"],
] as const;

/** Bots and fighters are drawn this much larger than life. */
export const FIGHTER_SCALE = 1.12;
const HEAD_BACK = 0.02; // head centre sits this far in front of the head bone

// Feel constants for the bone poses.
const KNEE_BASE = 0.1;
const KNEE_BACK = 0.95;
const KNEE_FRONT = 0.45;
const SLIDE = { frontThigh: 1.35, frontKnee: 0.25, backThigh: 1.5, backKnee: 2.0 };
const GEAR_SCALE = new Vector3(0.78, 0.76, 0.9);

export type Hold = "none" | "gun" | "melee";
export interface HumanRig {
  root: Object3D;
  torso: Object3D;
  legs: Object3D[];
  arms: Object3D[];
  held: Object3D | null;
  sync?: (sliding: boolean) => void;
}
export interface HumanLook {
  model: number;
  suit: number;
  trim: number;
  gear: Object3D;
  hideHair: boolean;
  hold: Hold;
}

interface Source {
  scene: Object3D;
  height: number;
  minY: number;
}

const cache = new Map<number, Promise<Source>>();
function load(index: number): Promise<Source> {
  let p = cache.get(index);
  if (!p) {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const entry = HUMANS[index] ?? HUMANS[0];
    p = loader.loadAsync(entry.url).then((gltf) => {
      const box = new Box3().setFromObject(gltf.scene);
      return { scene: gltf.scene, height: Math.max(0.01, box.max.y - box.min.y), minY: box.min.y };
    });
    cache.set(index, p);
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

function disposeTree(o: Object3D) {
  o.traverse((m) => {
    if (m instanceof Mesh) {
      m.geometry.dispose();
      for (const mat of Array.isArray(m.material) ? m.material : [m.material]) mat.dispose();
    }
  });
}

/** Loads the operator's body and mounts it on the rig once it arrives. */
export function attachHuman(rig: HumanRig, look: HumanLook) {
  const entry = HUMANS[look.model] ?? HUMANS[0];
  load(look.model)
    .then((src) => {
      if (rig.root.userData["dead"]) {
        disposeTree(look.gear);
        return;
      }
      const body = cloneSkinned(src.scene);
      const k = entry.height / src.height;
      const wrap = new Group();
      wrap.rotation.y = Math.PI; // models face +Z, the game faces -Z
      wrap.scale.setScalar(k);
      wrap.position.y = -src.minY * k;
      wrap.add(body);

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
        if (what === "clothes") mat.color.copy(suit);
        else if (what === "shoes") mat.color.copy(trim).lerp(new Color(0xffffff), 0.35);
        else if (what === "skin") {
          mat.metalness = 0;
          mat.roughness = Math.max(mat.roughness, 0.62);
        } else if (what === "hair" && look.hideHair) o.visible = false;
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

      let shoulderY = entry.height * 0.8;
      sides.forEach((b, i) => {
        if (!b.upper || !b.lower || !b.hand) return;
        const sign = i === 0 ? -1 : 1;
        const s = b.upper.getWorldPosition(new Vector3());
        shoulderY = s.y;
        const gunY = s.y - 0.08;
        if (rig.held) {
          rig.held.position.x = 0.1;
          rig.held.position.y = gunY;
        }
        if (look.hold === "gun" && i === 1) {
          reach(b.upper, b.lower, b.hand, new Vector3(0.11, gunY - 0.1, -0.06), new Vector3(0.7, -1, 0.5));
        } else if (look.hold === "gun") {
          reach(b.upper, b.lower, b.hand, new Vector3(0.09, gunY - 0.05, -0.36), new Vector3(-0.6, -1, 0.1));
        } else if (look.hold === "melee" && i === 1) {
          reach(b.upper, b.lower, b.hand, new Vector3(0.12, gunY - 0.2, -0.02), new Vector3(0.6, -1, 0.6));
        } else {
          aim(b.upper, b.lower, new Vector3(sign * 0.13, -1, 0.03).normalize());
          aim(b.lower, b.hand, new Vector3(sign * 0.07, -1, -0.14).normalize());
        }
      });

      // Headgear rides on the head bone.
      if (head && look.gear.children.length) {
        const hp = head.getWorldPosition(new Vector3());
        const f = entry.height / 1.78;
        const holder = new Group();
        holder.position.set(hp.x, entry.height - 0.142 * f, hp.z - 0.012 * f);
        look.gear.position.set(0, 0, 0);
        look.gear.scale.copy(GEAR_SCALE).multiplyScalar(f);
        holder.add(look.gear);
        holder.updateMatrixWorld(true);
        head.attach(holder);
      } else disposeTree(look.gear);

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
      rig.sync = (sliding) => {
        legs.forEach((leg, i) => {
          const a = rig.legs[i]?.rotation.x ?? 0;
          if (sliding) {
            turn(leg.thigh, i === 0 ? SLIDE.frontThigh : SLIDE.backThigh);
            turn(leg.calf, -(i === 0 ? SLIDE.frontKnee : SLIDE.backKnee));
          } else {
            turn(leg.thigh, a);
            turn(leg.calf, -(KNEE_BASE + (a < 0 ? KNEE_BACK : KNEE_FRONT) * Math.abs(a)));
          }
        });
      };
      void shoulderY;
      rig.torso.add(wrap);
    })
    .catch((err) => console.error("Could not load fighter model", err));
}
