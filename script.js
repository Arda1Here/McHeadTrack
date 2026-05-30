const THREE = skinview3d.THREE;

const skinViewer = new skinview3d.SkinViewer({
  canvas: document.getElementById("skin_container"),
  width: 300,
  height: 400,
  skin: "vidsmate.png",
});

// Disable user interaction with the model
skinViewer.controls.enableRotate = false;
skinViewer.controls.enablePan = false;
skinViewer.controls.enableZoom = false;

// Background
skinViewer.background = 0x222222;

// Camera setup
skinViewer.camera.position.z = 40;

// Move model downward
skinViewer.playerObject.position.y -= 10;

// Disable auto rotation since we're using mouse tracking
skinViewer.autoRotate = false;

// Hide body parts
skinViewer.scene.getObjectByName("body").visible = false;
skinViewer.scene.getObjectByName("leftArm").visible = false;
skinViewer.scene.getObjectByName("rightArm").visible = false;
skinViewer.scene.getObjectByName("leftLeg").visible = false;
skinViewer.scene.getObjectByName("rightLeg").visible = false;

// Optional: hide hat layer
// skinViewer.scene.getObjectByName("headOverlay").visible = false;

// Responsive canvas
function resize() {
  const w = window.innerWidth * 0.5;
  const h = window.innerHeight * 0.5;

  skinViewer.width = w;
  skinViewer.height = h;
}

window.addEventListener("resize", resize);
resize();


// ---------------------------
// HEAD FOLLOWS MOUSE
// ---------------------------

// Get head objects
const head = skinViewer.scene.getObjectByName("head");
const headOverlay = skinViewer.scene.getObjectByName("headOverlay");

// Mouse tracking values
let targetYaw = 0;
let targetPitch = 0;

// How far the head can rotate
const MAX_YAW = 0.8;    // left/right (~45°)
const MAX_PITCH = 0.5;  // up/down (~28°)

// Track mouse position
window.addEventListener("mousemove", (event) => {
  const rect = skinViewer.canvas.getBoundingClientRect();

  const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

  // Clamp to avoid extreme rotations
  const clampedX = Math.max(-1, Math.min(1, x));
  const clampedY = Math.max(-1, Math.min(1, y));

  // FIXED: horizontal direction now matches the mouse
  targetYaw = clampedX * MAX_YAW;

  // Up/down stays correct
  targetPitch = clampedY * MAX_PITCH;
});

// Smooth animation loop
function animateHead() {
  requestAnimationFrame(animateHead);

  if (head) {
    head.rotation.y += (targetYaw - head.rotation.y) * 0.08;
    head.rotation.x += (targetPitch - head.rotation.x) * 0.08;
  }

  if (headOverlay) {
    headOverlay.rotation.y += (targetYaw - headOverlay.rotation.y) * 0.08;
    headOverlay.rotation.x += (targetPitch - headOverlay.rotation.x) * 0.08;
  }
}

animateHead();


// ---------------------------
// CAPE SWITCHING
// ---------------------------

document.querySelectorAll(".image-gallery img").forEach((img) => {
  img.addEventListener("mouseover", () => {
    const capeName = img.getAttribute("src").split("/").pop();
    const capePath = `capes/${capeName}`;

    skinViewer.loadCape(capePath);
  });
});