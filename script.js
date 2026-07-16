(function() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const geo = new THREE.IcosahedronGeometry(2.1, 0);
  const wireMat = new THREE.MeshBasicMaterial({ color: 0xE0A438, wireframe: true, transparent: true, opacity: 0.55 });
  const shape = new THREE.Mesh(geo, wireMat);
  scene.add(shape);

  const innerGeo = new THREE.IcosahedronGeometry(1.3, 0);
  const innerMat = new THREE.MeshBasicMaterial({ color: 0xF6F1E4, wireframe: true, transparent: true, opacity: 0.25 });
  const innerShape = new THREE.Mesh(innerGeo, innerMat);
  scene.add(innerShape);

  let mouseX = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5);
  });

  function animate() {
    requestAnimationFrame(animate);
    shape.rotation.x += 0.0025;
    shape.rotation.y += 0.0035;
    innerShape.rotation.x -= 0.0018;
    innerShape.rotation.y -= 0.0022;
    shape.rotation.z += mouseX * 0.0008;
    renderer.render(scene, camera);
  }
  animate();
})();

(function() {
  const cards = document.querySelectorAll('.project');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateZ(4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
    });
  });
})();
