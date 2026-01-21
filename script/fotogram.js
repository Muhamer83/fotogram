const pictures = [
  "img/babies.jpg",
  "img/beach.jpg",
  "img/cat.jpg",
  "img/beach_palm.jpg",
  "img/desert.jpg",
  "img/ducks.jpg",
  "img/field.jpg",
  "img/fish.jpg",
  "img/istanbul.jpg",
  "img/leopard.jpg",
  "img/mosque.jpg",
  "img/waterfall.jpg",
  "img/moon.jpg",
  "img/wietschorke.jpg",
];

function renderImages() {
  const content = document.getElementById("content");
  let html = "";

  for (let i = 0; i < pictures.length; i++) {
    const fileName = pictures[i].split("/").pop();
    html += getHTML(i, fileName);
  }

  content.innerHTML = html;
}

function getHTML(i, fileName) {
  return `
    <img
      src="${pictures[i]}"
      class="${fileName}"
      tabindex="0"
      alt="${fileName}"
      onclick="openImageDialog(${i})"
      onkeydown="if(event.key==='Enter' || event.key===' '){ event.preventDefault(); openImageDialog(${i}); }"
    />
  `;
}