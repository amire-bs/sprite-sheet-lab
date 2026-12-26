const $ = (selector) => document.querySelector(selector);

const translations = {
  ar: {
    documentTitle: "مختبر الإطارات | Sprite Sheet Lab",
    metaDescription: "أداة مجانية تعمل في المتصفح لمعاينة sprite sheets وتقسيمها إلى إطارات.",
    topbarNote: "أدوات بسيطة لصنّاع الألعاب",
    introEyebrow: "SPRITE SHEET TOOL",
    pageTitle: "شوف الحركة قبل ما تدخلها لعبتك",
    introCopy: "ارفع صورة الإطارات، اضبط أبعادها، وعاين الحركة. كل شيء يبقى على جهازك.",
    setupEyebrow: "١ / الإعداد",
    sheetImage: "صورة الإطارات",
    dropTitle: "اسحب الصورة إلى هنا",
    dropHint: "أو اضغط لاختيار ملف PNG أو JPG",
    noImage: "ما تم اختيار صورة",
    splitEyebrow: "٢ / التقسيم",
    frameSize: "حجم الإطار",
    width: "العرض",
    height: "الارتفاع",
    marginX: "هامش أفقي",
    marginY: "هامش عمودي",
    gapX: "فراغ أفقي",
    gapY: "فراغ عمودي",
    speed: "سرعة الحركة",
    privacy: "الصورة ما تنرفع لأي خادم؛ المعالجة داخل متصفحك.",
    previewEyebrow: "٣ / المعاينة",
    animation: "الحركة",
    emptyTitle: "ارفع sprite sheet للبدء",
    emptyHint: "تقدر تستخدم صورة من لعبتك أو مشروعك.",
    controlsLabel: "التحكم بالإطارات",
    previousFrame: "الإطار السابق",
    nextFrame: "الإطار التالي",
    play: "تشغيل",
    pause: "إيقاف",
    download: "حفظ الإطار PNG",
    sheetMap: "مخطط الصورة",
    framesOnSheet: "الإطارات على الصورة",
    sheetEmpty: "ستظهر حدود الإطارات هنا بعد رفع الصورة.",
    sheetCanvasLabel: "صورة الإطارات مع حدود التقسيم",
    previewCanvasLabel: "معاينة الإطار الحالي",
    footerProject: "مشروع مفتوح المصدر لصنّاع الألعاب",
    footerPrivacy: "بدون تسجيل دخول · بدون رفع ملفات",
    waiting: "بانتظار صورة.",
    fps: "إطار/ث",
    fileDetails: "{{name}} · {{width}} × {{height}} px",
    noFrames: "لا توجد إطارات",
    noFramesStatus: "أبعاد الإطار أكبر من المساحة المتاحة في الصورة.",
    counter: "{{current}} / {{total}}",
    frameStatus: "الإطار {{current}} من {{total}} · {{width}} × {{height}} px",
    sheetSummary: "{{columns}} أعمدة × {{rows}} صفوف · {{count}} إطار",
    invalidImage: "اختر ملف صورة صالحًا مثل PNG أو JPG.",
    imageLoaded: "تم تحميل الصورة محليًا.",
    loadFailed: "تعذر فتح الصورة. جرّب ملف صورة آخر.",
    downloadFailed: "تعذر حفظ هذا الإطار.",
    downloadSuccess: "تم حفظ الإطار {{current}} بصيغة PNG.",
    languageLabel: "Switch to English",
  },
  en: {
    documentTitle: "Sprite Sheet Lab",
    metaDescription: "A free browser tool to preview sprite sheets and split them into frames.",
    topbarNote: "Small tools for game makers",
    introEyebrow: "SPRITE SHEET TOOL",
    pageTitle: "Preview the motion before adding it to your game",
    introCopy: "Load a sprite sheet, set the frame size, and preview the animation. Everything stays on your device.",
    setupEyebrow: "1 / SETUP",
    sheetImage: "Sprite sheet image",
    dropTitle: "Drop an image here",
    dropHint: "Or choose a PNG, JPG, WebP, or GIF file",
    noImage: "No image selected",
    splitEyebrow: "2 / FRAME GRID",
    frameSize: "Frame size",
    width: "Width",
    height: "Height",
    marginX: "Horizontal margin",
    marginY: "Vertical margin",
    gapX: "Horizontal spacing",
    gapY: "Vertical spacing",
    speed: "Playback speed",
    privacy: "Your image stays in this browser and is never uploaded.",
    previewEyebrow: "3 / PREVIEW",
    animation: "Animation",
    emptyTitle: "Load a sprite sheet to begin",
    emptyHint: "Use an image from your game or project.",
    controlsLabel: "Frame controls",
    previousFrame: "Previous frame",
    nextFrame: "Next frame",
    play: "Play",
    pause: "Pause",
    download: "Save current frame as PNG",
    sheetMap: "SHEET MAP",
    framesOnSheet: "Frames on the image",
    sheetEmpty: "Frame boundaries will appear here after you load an image.",
    sheetCanvasLabel: "Sprite sheet with frame boundaries",
    previewCanvasLabel: "Preview of the current frame",
    footerProject: "Open source project for game makers",
    footerPrivacy: "No sign-in · No file uploads",
    waiting: "Waiting for an image.",
    fps: "fps",
    fileDetails: "{{name}} · {{width}} × {{height}} px",
    noFrames: "No frames found",
    noFramesStatus: "The frame size is larger than the available image area.",
    counter: "{{current}} / {{total}}",
    frameStatus: "Frame {{current}} of {{total}} · {{width}} × {{height}} px",
    sheetSummary: "{{columns}} columns × {{rows}} rows · {{count}} frames",
    invalidImage: "Choose a valid image file such as PNG or JPG.",
    imageLoaded: "Image loaded locally.",
    loadFailed: "Could not open the image. Try another image file.",
    downloadFailed: "Could not save this frame.",
    downloadSuccess: "Saved frame {{current}} as PNG.",
    languageLabel: "Switch to Arabic",
  },
};

let language = "ar";

function translate(key, values = {}) {
  let value = translations[language][key] ?? key;
  for (const [name, replacement] of Object.entries(values)) {
    value = value.replaceAll(`{{${name}}}`, String(replacement));
  }
  return value;
}

const imageInput = $("#imageInput");
const languageToggle = $("#languageToggle");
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
let sourceFile = null;
let sourceObjectUrl = null;
let selectedFrame = 0;
let frameCount = 0;
let rows = 0;
let columns = 0;
let isPlaying = false;
let animationFrameId = 0;
let lastFrameAt = 0;

function formatFps() {
  fpsValue.textContent = `${fpsInput.value} ${translate("fps")}`;
}

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  const isArabic = language === "ar";
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = translate("documentTitle");
  $("meta[name='description']").setAttribute("content", translate("metaDescription"));

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAria));
  });

  playButton.querySelector("[aria-hidden='true']").textContent = isPlaying ? "Ⅱ" : "▶";
  $("#playLabel").textContent = translate(isPlaying ? "pause" : "play");

  languageToggle.textContent = isArabic ? "English" : "العربية";
  languageToggle.setAttribute("aria-label", translate("languageLabel"));
  formatFps();

  if (sourceFile && sourceImage) {
    fileName.textContent = translate("fileDetails", {
      name: sourceFile.name,
      width: sourceImage.naturalWidth,
      height: sourceImage.naturalHeight,
    });
  }

  if (sourceImage) {
    drawSheet();
  } else {
    fileName.textContent = translate("noImage");
    frameCounter.textContent = "— / —";
    sheetSummary.textContent = "—";
    status.textContent = translate("waiting");
  }
}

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
  frameCounter.textContent = translate("counter", { current: selectedFrame + 1, total: frameCount });
  status.textContent = translate("frameStatus", {
    current: selectedFrame + 1,
    total: frameCount,
    width: position.width,
    height: position.height,
  });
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
    sheetSummary.textContent = translate("noFrames");
    status.textContent = translate("noFramesStatus");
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

  frameCounter.textContent = translate("counter", { current: selectedFrame + 1, total: frameCount });
  sheetSummary.textContent = translate("sheetSummary", { columns, rows, count: frameCount });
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
  playButton.querySelector("[aria-hidden='true']").textContent = playing ? "Ⅱ" : "▶";
  $("#playLabel").textContent = translate(playing ? "pause" : "play");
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
    status.textContent = translate("invalidImage");
    return;
  }
  if (sourceObjectUrl) URL.revokeObjectURL(sourceObjectUrl);
  sourceObjectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    sourceImage = image;
    sourceFile = file;
    selectedFrame = 0;
    fileName.textContent = translate("fileDetails", {
      name: file.name,
      width: image.naturalWidth,
      height: image.naturalHeight,
    });
    status.textContent = translate("imageLoaded");
    drawSheet();
  };
  image.onerror = () => {
    status.textContent = translate("loadFailed");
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
  formatFps();
});

languageToggle.addEventListener("click", () => {
  applyLanguage(language === "ar" ? "en" : "ar");
});

playButton.addEventListener("click", () => setPlaying(!isPlaying));
previousButton.addEventListener("click", () => selectFrame(selectedFrame - 1));
nextButton.addEventListener("click", () => selectFrame(selectedFrame + 1));

downloadButton.addEventListener("click", () => {
  if (!sourceImage || !frameCount) return;
  previewCanvas.toBlob((blob) => {
    if (!blob) {
      status.textContent = translate("downloadFailed");
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sprite-frame-${String(selectedFrame + 1).padStart(3, "0")}.png`;
    link.click();
    URL.revokeObjectURL(url);
    status.textContent = translate("downloadSuccess", { current: selectedFrame + 1 });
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

applyLanguage("ar");
