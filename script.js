document.addEventListener("DOMContentLoaded", () => {
  const elemById = document.getElementById("element2");    
  const elemBySelector = document.querySelector("#education"); 

  elemById.addEventListener("click", () => {
    const active = elemById.dataset.toggle === "1";
    if (active) {
      elemById.style.removeProperty("background-color");
      elemById.style.removeProperty("color");
      elemById.dataset.toggle = "0";
    } else {
      elemById.style.setProperty("background-color", "lightblue", "important");
      elemById.style.setProperty("color", "darkblue", "important");
      elemById.dataset.toggle = "1";
    }
  });

  elemBySelector.addEventListener("click", () => {
    const active = elemBySelector.dataset.toggle === "1";
    if (active) {
      elemBySelector.style.removeProperty("background-color");
      elemBySelector.style.removeProperty("color");
      elemBySelector.dataset.toggle = "0";
    } else {
      elemBySelector.style.setProperty("background-color", "lightgreen", "important");
      elemBySelector.style.setProperty("color", "darkgreen", "important");
      elemBySelector.dataset.toggle = "1";
    }
  });


  const addBtn = document.getElementById("addBtn");
  const enlargeBtn = document.getElementById("enlargeBtn");
  const shrinkBtn = document.getElementById("shrinkBtn");
  const deleteBtn = document.getElementById("deleteBtn");
  const container = document.getElementById("imgContainer");

  let scale = 1;

  function getImg() {
    return container.querySelector("img");
  }

 
  addBtn.addEventListener("click", () => {
    if (!getImg()) {
      const img = document.createElement("img");
      img.src = "мілан.jpg";
      img.alt = "Фото Мілану";
      img.style.transformOrigin = "center center";
      img.style.transform = "scale(1)";
      container.appendChild(img);
      scale = 1;
    }
  });

  
  enlargeBtn.addEventListener("click", () => {
    const img = getImg();
    if (img) {
      scale = Math.min(scale + 0.2, 3);
      img.style.transform = `scale(${scale})`;
    }
  });


  shrinkBtn.addEventListener("click", () => {
    const img = getImg();
    if (img) {
      scale = Math.max(scale - 0.2, 0.3);
      img.style.transform = `scale(${scale})`;
    }
  });

 
  deleteBtn.addEventListener("click", () => {
    const img = getImg();
    if (img) {
      img.remove();
      scale = 1;
    }
  });
});
