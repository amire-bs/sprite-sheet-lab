const $ = (selector) => document.querySelector(selector);

const imageInput = $("#imageInput");
const dropZone = $("#dropZone");
const fileName = $("#fileName");
const frameWidthInput = $("#frameWidth");
const frameHeightInput = $("#frameHeight");
const marginXInput = $("#marginX");
const marginYInput = $("#marginY");
const gapXInput = $("#gapX");
const gapYInput = $("#gapY");
const fpsInput = $("#fps");
const fpsValue = $("#fpsValue");
const previewCanvas = $("#previewCanvas");
const previewContext = previewCanvas.getContext("2d");
const sheetCanvas = $("#sheetCanvas");
const sheetContext = sheetCanvas.getContext("2d");
const emptyState = $("#emptyState");
const sheetEmpty = $(".sheet-empty");
const frameCounter = $("#frameCounter");
const sheetSummary = $("#sheetSummary");
const status = $("#status");
const playButton = $("#playButton");
const previousButton = $("#previousButton");
const nextButton = $("#nextButton");
const downloadButton = $("#downloadButton");

let sourceImage = null;
let sourceObjectUrl = null;
let selectedFrame = 0;
let frameCount = 0;
let rows = 0;
let columns = 0;
let isPlaying = false;
let animationFrameId = 0;
let lastFrameAt = 0;

function readSettings() {
  return {
    width: Math.max(1, Number(frameWidthInput.value) || 1),
    height: Math.max(1, Number(frameHeightInput.value) || 1),
    marginX: Math.max(0, Number(marginXInput.value) || 0),
    marginY: Math.max(0, Number(marginYInput.value) || 0),
    gapX: Math.max(0, Number(gapXInput.value) || 0),
    gapY: Math.max(0, Number(gapYInput.value) || 0),
  };
}

function setControlsEnabled(enabled) {
  playButton.disabled = !enabled;
  previousButton.disabled = !enabled;
  nextButton.disabled = !enabled;
  downloadButton.disabled = !enabled;
}

function currentFramePosition() {
  const { width, height, marginX, marginY, gapX, gapY } = readSettings();
  const column = columns ? selectedFrame % columns : 0;
  const row = columns ? Math.floor(selectedFrame / columns) : 0;
  return {
    sx: marginX + column * (width + gapX),
    sy: marginY + row * (height + gapY),
    width,
    height,
  };
}

function drawSelectedFrame() {
  if (!sourceImage || !frameCount) return;
  const position = currentFramePosition();
  previewCanvas.width = position.width;
  previewCanvas.height = position.height;
  previewContext.clearRect(0, 0, position.width, position.height);
  previewContext.imageSmoothingEnabled = false;
  previewContext.drawImage(
    sourceImage,
    position.sx,
    position.sy,
    position.width,
    position.height,
    0,
    0,
    position.width,
    position.height,
  );
  frameCounter.textContent = `${selectedFrame + 1} / ${frameCount}`;
  status.textContent = `الإطار ${selectedFrame + 1} من ${frameCount} · ${position.width} × ${position.height} px`;
}

function drawSheet() {
  if (!sourceImage) return;
  const { width, height, marginX, marginY, gapX, gapY } = readSettings();
  const usableWidth = sourceImage.naturalWidth - marginX * 2;
  const usableHeight = sourceImage.naturalHeight - marginY * 2;
  columns = usableWidth >= width ? Math.floor((usableWidth + gapX) / (width + gapX)) : 0;
  rows = usableHeight >= height ? Math.floor((usableHeight + gapY) / (height + gapY)) : 0;
  frameCount = columns * rows;

  sheetCanvas.width = sourceImage.naturalWidth;
  sheetCanvas.height = sourceImage.naturalHeight;
  sheetContext.clearRect(0, 0, sheetCanvas.width, sheetCanvas.height);
  sheetContext.imageSmoothingEnabled = false;
  sheetContext.drawImage(sourceImage, 0, 0);

  if (!frameCount) {
    selectedFrame = 0;
    frameCounter.textContent = "— / —";
    sheetSummary.textContent = "لا توجد إطارات";
    status.textContent = "أبعاد الإطار أكبر من المساحة المتاحة في الصورة.";
    setControlsEnabled(false);
    previewCanvas.hidden = true;
    emptyState.hidden = false;
    sheetCanvas.hidden = true;
    sheetEmpty.hidden = false;
    return;
  }

  selectedFrame = Math.min(selectedFrame, frameCount - 1);
  sheetContext.lineWidth = Math.max(1, sourceImage.naturalWidth / 650);
  for (let index = 0; index < frameCount; index += 1) {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const x = marginX + column * (width + gapX);
    const y = marginY + row * (height + gapY);
    sheetContext.strokeStyle = index === selectedFrame ? "#86f6bb" : "rgba(126, 168, 255, .75)";
    sheetContext.strokeRect(x + 0.5, y + 0.5, Math.max(0, width - 1), Math.max(0, height - 1));
    if (index === selectedFrame) {
      sheetContext.fillStyle = "rgba(134, 246, 187, .14)";
      sheetContext.fillRect(x, y, width, height);
    }
  }

  frameCounter.textContent = `${selectedFrame + 1} / ${frameCount}`;
  sheetSummary.textContent = `${columns} أعمدة × ${rows} صفوف · ${frameCount} إطار`;
  previewCanvas.hidden = false;
  emptyState.hidden = true;
  sheetCanvas.hidden = false;
  sheetEmpty.hidden = true;
  setControlsEnabled(true);
  drawSelectedFrame();
}

function selectFrame(index) {
  if (!frameCount) return;
  selectedFrame = (index + frameCount) % frameCount;
  drawSheet();
}

function setPlaying(playing) {
  isPlaying = playing;
  playButton.innerHTML = playing
    ? '<span aria-hidden="true">Ⅱ</span> إيقاف'
    : '<span aria-hidden="true">▶</span> تشغيل';
  if (playing) {
    lastFrameAt = 0;
    animationFrameId = requestAnimationFrame(animate);
  } else {
    cancelAnimationFrame(animationFrameId);
  }
}

function animate(timestamp) {
  if (!isPlaying) return;
  const interval = 1000 / Math.max(1, Number(fpsInput.value) || 1);
  if (!lastFrameAt || timestamp - lastFrameAt >= interval) {
    if (frameCount) selectFrame(selectedFrame + 1);
    lastFrameAt = timestamp;
  }
  animationFrameId = requestAnimationFrame(animate);
}

function loadFile(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    status.textContent = "اختر ملف صورة صالحًا مثل PNG أو JPG.";
    return;
  }
  if (sourceObjectUrl) URL.revokeObjectURL(sourceObjectUrl);
  sourceObjectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    sourceImage = image;
    selectedFrame = 0;
    fileName.textContent = `${file.name} · ${image.naturalWidth} × ${image.naturalHeight} px`;
    status.textContent = "تم تحميل الصورة محليًا.";
    drawSheet();
  };
  image.onerror = () => {
    status.textContent = "تعذر فتح الصورة. جرّب ملف صورة آخر.";
  };
  image.src = sourceObjectUrl;
}

imageInput.addEventListener("change", (event) => loadFile(event.target.files?.[0]));

for (const input of [frameWidthInput, frameHeightInput, marginXInput, marginYInput, gapXInput, gapYInput]) {
  input.addEventListener("input", () => {
    if (sourceImage) drawSheet();
  });
}

fpsInput.addEventListener("input", () => {
  fpsValue.textContent = `${fpsInput.value} إطار/ث`;
});

playButton.addEventListener("click", () => setPlaying(!isPlaying));
previousButton.addEventListener("click", () => selectFrame(selectedFrame - 1));
nextButton.addEventListener("click", () => selectFrame(selectedFrame + 1));

downloadButton.addEventListener("click", () => {
  if (!sourceImage || !frameCount) return;
  previewCanvas.toBlob((blob) => {
    if (!blob) {
      status.textContent = "تعذر حفظ هذا الإطار.";
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sprite-frame-${String(selectedFrame + 1).padStart(3, "0")}.png`;
    link.click();
    URL.revokeObjectURL(url);
    status.textContent = `تم حفظ الإطار ${selectedFrame + 1} بصيغة PNG.`;
  }, "image/png");
});

for (const eventName of ["dragenter", "dragover"]) {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragging");
  });
}

for (const eventName of ["dragleave", "drop"]) {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragging");
  });
}

dropZone.addEventListener("drop", (event) => loadFile(event.dataTransfer?.files?.[0]));
dropZone.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    imageInput.click();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLInputElement || !frameCount) return;
  if (event.key === "ArrowLeft") selectFrame(selectedFrame - 1);
  if (event.key === "ArrowRight") selectFrame(selectedFrame + 1);
  if (event.code === "Space") {
    event.preventDefault();
    setPlaying(!isPlaying);
  }
});

window.addEventListener("beforeunload", () => {
  if (sourceObjectUrl) URL.revokeObjectURL(sourceObjectUrl);
});
