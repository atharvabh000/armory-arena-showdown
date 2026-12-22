// Weapon models. Each of the 50 weapons is a detailed CC0 model (see
// src/assets/models/CREDITS.md) loaded on demand and placed where the game expects
// a weapon: barrel along -Z, grip near the origin. Melee weapons point up.
import {
  AnimationMixer,
  Box3,
  CanvasTexture,
  EquirectangularReflectionMapping,
  Group,
  Mesh,
  MeshStandardMaterial,
  SRGBColorSpace,
  type AnimationAction,
  type AnimationClip,
  type Object3D,
  type Texture,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GUN_MODELS } from "./gunModels";

const STOCK_Z = 0.3; // where the back of a gun sits behind the grip
const BORE_Y = 0.027; // barrel height the game aims along
const MELEE_GRIP_Y = -0.28;
const MELEE_Z = 0.13;

interface Source {
  scene: Object3D;
  clips: AnimationClip[];
  box: Box3;
}

let studio: Texture | undefined;
/** A soft studio reflection so bare metal reads as metal instead of black. */
export function studioReflection(): Texture {
  if (studio) return studio;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const g = c.getContext("2d");
  if (g) {
    const sky = g.createLinearGradient(0, 0, 0, 128);
    sky.addColorStop(0, "#dfe9f2");
    sky.addColorStop(0.45, "#8d9aa6");
    sky.addColorStop(0.55, "#4a4f55");
    sky.addColorStop(1, "#1b1d20");
    g.fillStyle = sky;
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = "#ffffff";
    for (const [x, y, w, h] of [
      [20, 18, 46, 20],
      [120, 10, 60, 16],
      [200, 26, 34, 22],
    ] as const)
      g.fillRect(x, y, w, h);
  }
  studio = new CanvasTexture(c);
  studio.mapping = EquirectangularReflectionMapping;
  studio.colorSpace = SRGBColorSpace;
  return studio;
}

const cache = new Map<string, Promise<Source>>();
function load(id: string): Promise<Source> {
  let p = cache.get(id);
  if (!p) {
    const entry = GUN_MODELS[id] ?? GUN_MODELS["1-0"];
    if (!entry) return Promise.reject(new Error("No weapon models"));
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    p = loader.loadAsync(entry.url).then((gltf) => {
      gltf.scene.traverse((o) => {
        if (!(o instanceof Mesh)) return;
        o.userData["shared"] = true;
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          m.userData["keep"] = true;
          m.userData["shared"] = true;
          if (m instanceof MeshStandardMaterial) {
            m.envMap = studioReflection();
            m.envMapIntensity = 0.9;
          }
        }
      });
      gltf.scene.updateMatrixWorld(true);
      return { scene: gltf.scene, clips: gltf.animations, box: new Box3().setFromObject(gltf.scene) };
    });
    cache.set(id, p);
  }
  return p;
}

export interface WeaponInfo {
  id: string;
  category: string;
}

/**
 * Returns a group at once; the model appears in it when loaded.
 * `userData.ready` resolves then, and `userData.reload(k)` opens the magazine or action (k from 0 to 1).
 */
export function createGun(weapon: WeaponInfo): Group {
  const group = new Group();
  const bore = GUN_MODELS[weapon.id]?.bore ?? 0.16;
  group.userData["ready"] = load(weapon.id)
    .then((src) => {
      if (group.userData["dead"]) return;
      const model = src.scene.clone(true);
      model.traverse((o) => {
        if (o instanceof Mesh) o.castShadow = true;
      });
      if (weapon.category === "Melee") {
        model.rotation.x = -Math.PI / 2;
        model.position.set(0, MELEE_GRIP_Y - src.box.min.z, MELEE_Z + src.box.max.y / 2);
      } else {
        model.rotation.y = Math.PI;
        model.position.set(0, BORE_Y - bore, STOCK_Z + src.box.min.z);
      }
      group.add(model);

      const clip =
        src.clips.find((c) => c.name === "magazine-open") ??
        src.clips.find((c) => c.name === "open") ??
        src.clips.find((c) => c.name === "bolt-open");
      if (clip) {
        const mixer = new AnimationMixer(model);
        let action: AnimationAction | undefined;
        let last = 0;
        group.userData["reload"] = (k: number) => {
          if (k === last) return;
          last = k;
          if (!action) {
            action = mixer.clipAction(clip);
            action.play();
            action.paused = true;
          }
          action.time = clip.duration * Math.min(1, Math.max(0, k)) * 0.999;
          mixer.update(0);
        };
      }
    })
    .catch((err) => console.error("Could not load weapon model", err));
  return group;
}
