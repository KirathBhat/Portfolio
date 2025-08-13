import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const container = document.getElementById('model-container');

const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(
  75,
  container.clientWidth / container.clientHeight,
  0.1,
  1000
);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const dirLight = new THREE.DirectionalLight(0xffffff, 6.5);
dirLight.position.set(-20, 15, 5);
dirLight.castShadow = true;
scene.add(dirLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.005);
scene.add(ambientLight);

const modelGroup = new THREE.Group();
scene.add(modelGroup);

const loader = new GLTFLoader();
loader.load('./static/model/scene.gltf', function (gltf) {
  const model = gltf.scene;
  model.scale.set(2.4, 2.4, 2.4);

  const box = new THREE.Box3().setFromObject(model);
  const center = new THREE.Vector3();
  box.getCenter(center);
  model.position.sub(center);

  modelGroup.add(model);
}, undefined, function (error) {
  console.error(error);
});

let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let velocity = { x: 0, y: 0 };
let friction = 0.95;
let yaw = 0;
let pitch = 0;

function onMouseDown(event) {
  isDragging = true;
  velocity.x *= 0.5;
  velocity.y *= 0.5;
  previousMousePosition.x = event.clientX;
  previousMousePosition.y = event.clientY;
}

function onMouseMove(event) {
  if (isDragging) {
    const deltaX = event.clientX - previousMousePosition.x;
    const deltaY = event.clientY - previousMousePosition.y;
    yaw += deltaX * 0.005;
    pitch += deltaY * 0.005;
    velocity.x = deltaX * 0.005;
    velocity.y = deltaY * 0.005;
    previousMousePosition.x = event.clientX;
    previousMousePosition.y = event.clientY;
  }
}

function onMouseUp() {
  isDragging = false;
}

renderer.domElement.addEventListener('mousedown', onMouseDown);
renderer.domElement.addEventListener('mousemove', onMouseMove);
renderer.domElement.addEventListener('mouseup', onMouseUp);
renderer.domElement.addEventListener('mouseleave', () => {
  isDragging = false;
});

const scale = 1.5;
function updateRendererSize() {
  renderer.setSize(container.clientWidth * scale, container.clientHeight * scale);
  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.left = `${-(scale - 1) * 50}%`;
  renderer.domElement.style.top = `${-(scale - 1) * 50}%`;
}

updateRendererSize();

function animate() {
  requestAnimationFrame(animate);
  if (!isDragging) {
    velocity.x *= friction;
    velocity.y *= friction;
    yaw += velocity.x;
    pitch += velocity.y;
    const momentumStrength = Math.sqrt(velocity.x ** 2 + velocity.y ** 2);
    const autoRotateBlend = 1 - THREE.MathUtils.clamp(momentumStrength * 200, 0, 1);
    const targetSpeed = -0.002;
    if (autoRotateBlend > 0) {
      velocity.x = THREE.MathUtils.lerp(velocity.x, targetSpeed, autoRotateBlend * 0.05);
    }
  }
  modelGroup.rotation.set(pitch, yaw, 0);
  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  updateRendererSize();
});
