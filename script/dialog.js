let currentImageIndex = 0;

// Reference to the dialog and image elements
const dialogRef = document.getElementById("image-dialog");
const dialogImgRef = document.getElementById("dialog-img");

// Open dialog with selected image
function openImageDialog(i) {
  currentImageIndex = i;
  dialogImgRef.src = pictures[currentImageIndex];
  dialogRef.showModal();
}

// Show previous image
function showPrev() {
  event.stopPropagation();
  currentImageIndex =
    (currentImageIndex - 1 + pictures.length) % pictures.length;
  dialogImgRef.src = pictures[currentImageIndex];
}

// Show next image
function showNext() {
  event.stopPropagation();
  currentImageIndex = (currentImageIndex + 1) % pictures.length;
  dialogImgRef.src = pictures[currentImageIndex];
}
