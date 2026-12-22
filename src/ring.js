import * as THREE from 'three';

export function heroRing(canvas, files) {
  const small = matchMedia('(max-width: 760px)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return { run() {} }; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
  camera.position.set(0, 0, 5.5);
  const ring = new THREE.Group();
  scene.add(ring);

  const R = 10, N = small ? 6 : 8, span = (Math.PI * 2 / N) * 0.82, h = (R * span) * 9 / 16;
  const videos = [];
  for (let i = 0; i < N; i++) {
    const file = files[i % files.length];
    const geo = new THREE.CylinderGeometry(R, R, h, 32, 1, true, (i / N) * Math.PI * 2, span);
    const uv = geo.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, 1 - uv.getX(k)); // seen from inside
    const mat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: 0x8c8c8c });
    const still = new THREE.TextureLoader().load(`./media/${file}.webp`);
    still.colorSpace = THREE.SRGBColorSpace;
    mat.map = still;
    const v = document.createElement('video');
    Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src: `./media/${file}${small ? '-s' : ''}.mp4` });
    v.defaultPlaybackRate = v.playbackRate = 1.35;
    v.addEventListener('playing', () => {
      const t = new THREE.VideoTexture(v);
      t.colorSpace = THREE.SRGBColorSpace;
      mat.map = t; mat.needsUpdate = true;
    }, { once: true });
    videos.push(v);
    ring.add(new THREE.Mesh(geo, mat));
  }

  const size = () => {
    const w = canvas.clientWidth, ht = canvas.clientHeight;
    renderer.setSize(w, ht, false);
    camera.aspect = w / ht;
    camera.fov = w < ht ? 66 : 52;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  addEventListener('resize', size);
  size();

  let on = false, last = 0;
  const loop = (t) => {
    ring.rotation.y += Math.min(t - last, 50) * 0.00007;
    last = t;
    renderer.render(scene, camera);
  };
  return {
    run(next) {
      if (next === on) return;
      on = next;
      videos.forEach((v) => (on ? v.play().catch(() => {}) : v.pause()));
      renderer.setAnimationLoop(on ? loop : null);
    },
  };
}
