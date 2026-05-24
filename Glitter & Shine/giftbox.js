const cover = document.getElementById("cover");
let startingRect;

cover.addEventListener("mousedown", startDrag);

const mad_person = document.getElementById("mad_person");
const slur = document.getElementById("slur");

function startDrag(e) {
  e.preventDefault();

  // Measure exact position + size
  startingRect = cover.getBoundingClientRect();

  // Freeze its size BEFORE moving it
  cover.style.width = 13 + "vw";
  cover.style.height = 13 + "vw";

  // Move to body (prevents parent-relative jump)
  document.body.appendChild(cover);

  // Keep same position visually
  cover.style.position = "absolute";
  // Convert viewport coords to absolute document coords so there is no jump
  cover.style.left = startingRect.left + window.scrollX + "px";
  cover.style.top = startingRect.top + window.scrollY + "px";
  cover.style.zIndex = 9999;

  let shiftX = e.clientX - startingRect.left;
  let shiftY = e.clientY - startingRect.top;

  function moveAt(pageX, pageY) {
    cover.style.left = pageX - shiftX + "px";
    cover.style.top = pageY - shiftY + "px";
  }

  function onMouseMove(event) {
    moveAt(event.pageX, event.pageY);
  }

  document.addEventListener("mousemove", onMouseMove);

  document.addEventListener("mouseup", function stopDrag() {
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", stopDrag);
  });
}

cover.ondragstart = () => false;

const diaDiv = document.getElementById("diamond_div");
const diamond = document.getElementById("diamond");
const gift_box = document.getElementById("hidden");

diamond.addEventListener("click", () => {
    gift_box.innerHTML = "";
    slur.innerHTML = "PUT THIS BACK IT'S MINE!";
    mad_person.src = "images/mad.png";
    mad_person.style.transform = "scaleX(-1)";

    diaDiv.appendChild(diamond);

    // Optionally, reset its size for the new container
    diamond.style.width = "7vw";
    diamond.style.height = "7vw";

});
