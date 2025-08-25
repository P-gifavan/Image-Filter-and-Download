const imageUpload = document.getElementById("imageUpload");
const uploadedImage = document.getElementById("uploadedImage");
const canvas = document.getElementById("canvas");

const brightness = document.getElementById("brightness");
const contrast = document.getElementById("contrast");
const grayscale = document.getElementById("grayscale");
const blur = document.getElementById("blur");
const sepia = document.getElementById("sepia");

const brightnessVal = document.getElementById("brightnessVal");
const contrastVal = document.getElementById("contrastVal");
const grayscaleVal = document.getElementById("grayscaleVal");
const blurVal = document.getElementById("blurVal");
const sepiaVal = document.getElementById("sepiaVal");

const resetBtn = document.getElementById("resetBtn");
const downloadBtn = document.getElementById("downloadBtn");

// Upload image
imageUpload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    uploadedImage.src = URL.createObjectURL(file);
  }
});

// Apply filters dynamically
function applyFilters() {
  const filterString = `
    brightness(${brightness.value}%)
    contrast(${contrast.value}%)
    grayscale(${grayscale.value}%)
    blur(${blur.value}px)
    sepia(${sepia.value}%)
  `;
  uploadedImage.style.filter = filterString;

  // Update values display
  brightnessVal.textContent = `${brightness.value}%`;
  contrastVal.textContent = `${contrast.value}%`;
  grayscaleVal.textContent = `${grayscale.value}%`;
  blurVal.textContent = `${blur.value}px`;
  sepiaVal.textContent = `${sepia.value}%`;
}

// Event listeners for sliders
[brightness, contrast, grayscale, blur, sepia].forEach(slider => {
  slider.addEventListener("input", applyFilters);
});

// Reset filters
resetBtn.addEventListener("click", () => {
  brightness.value = 100;
  contrast.value = 100;
  grayscale.value = 0;
  blur.value = 0;
  sepia.value = 0;
  applyFilters();
});

// Download filtered image
downloadBtn.addEventListener("click", () => {
  const ctx = canvas.getContext("2d");
  const imgWidth = uploadedImage.naturalWidth;
  const imgHeight = uploadedImage.naturalHeight;

  canvas.width = imgWidth;
  canvas.height = imgHeight;

  // Apply filters on canvas
  ctx.filter = `
    brightness(${brightness.value}%)
    contrast(${contrast.value}%)
    grayscale(${grayscale.value}%)
    blur(${blur.value}px)
    sepia(${sepia.value}%)
  `;
  ctx.drawImage(uploadedImage, 0, 0, imgWidth, imgHeight);

  // Download image
  const link = document.createElement("a");
  link.download = "filtered-image.png";
  link.href = canvas.toDataURL();
  link.click();
});
