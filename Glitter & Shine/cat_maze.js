/*1278*/
const pages = [
  { stickers: ["placeholder1.png","placeholder2.png","placeholder3.png","placeholder4.png","placeholder5.png"], correct: [0,0,0,1,0], title: "Sticker Page 1" },
  { stickers: ["placeholder6.png","placeholder7.png","placeholder8.png","placeholder9.png","placeholder10.png"], correct: [1,0,0,0,0], title: "Sticker Page 2" },
  { stickers: ["placeholder11.png","placeholder12.jpg","placeholder13.jpg","placeholder14.jpg","placeholder15.jpg"], correct: [0,0,0,0,1], title: "Sticker Page 3" },
  { stickers: ["placeholder16.webp","placeholder17.png","placeholder18.png","placeholder19.png","placeholder20.png"], correct: [0,0,1,0,0], title: "Sticker Page 4" },
  { stickers: ["placeholder21.png","placeholder22.png","placeholder23.png","placeholder24.png","placeholder25.png"], correct: [0,0,0,0,1], title: "Sticker Page 5" }
];

const hints = [
  'This one is for my favorite animal! Do I really need to add anything?',
  'The flower whose name matches the blushing Roman goddess of love will lead your way.',
  'Only the constellation that gallops through the winter sky, a celestial horse of sparkling stars, will show the way.',
  'The pastel heart whose hue is named after the gemstone often worn by Aphrodite hides the secret.',
  'Only the edible canvas topped with jewels of fruit and a blush of glaze will unlock the secret.'
]

let currentPage = 0;
let draggedIndex = null;

// Progress array: 1 if correct sticker placed on page, 0 otherwise
const progress = Array(pages.length).fill(0);

const pageTitle = document.getElementById('page-title');
const stickersDiv = document.querySelector('.sticky');
const dropSpot = document.querySelector('.drop-spot');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const hint = document.getElementById('hint');
const dialog_bis = document.getElementById('heya');
const boba_div = document.getElementById('boba');
const boba = document.createElement("img");
boba.src = "images/boba.png";


function loadPage(index) {
  pageTitle.textContent = pages[index].title;
  stickersDiv.innerHTML = '';
  dropSpot.innerHTML = '';

  pages[index].stickers.forEach((src,i) => {
    const img = document.createElement('img');
    img.src = 'images/scrap/' + src;
    img.draggable = true;

    img.addEventListener('dragstart', e => {
      draggedIndex = i;
    });

    stickersDiv.appendChild(img);
    hint.innerHTML = hints[index];
  });

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === pages.length - 1;
}

dropSpot.addEventListener('dragover', e => e.preventDefault());

dropSpot.addEventListener('drop', e => {
  e.preventDefault();

  if (draggedIndex === null) return;

  // Check if sticker is correct
  if (pages[currentPage].correct[draggedIndex] === 1) {
    progress[currentPage] = 1;  // Mark this page as completed
  } else {
    progress[currentPage] = 0;  // Incorrect resets the page
    
  }

  // Update the drop spot to show the sticker
  dropSpot.innerHTML = '';
  const clone = stickersDiv.children[draggedIndex].cloneNode(true);
  clone.style.width = '120px';
  clone.style.height = '120px';
  clone.style.border = '2px solid #8bcf75';
  clone.style.borderRadius = '10px';
  dropSpot.appendChild(clone);

  draggedIndex = null;

  // Check if all pages are completed
  if (progress.every(v => v === 1)) {
    boba_div.appendChild(boba)
    dialog_bis.innerHTML = "Thank you so much! Here take this boba, it tastes really good you know?"
  }
});

prevBtn.addEventListener('click', () => {
  if (currentPage > 0) {
    currentPage--;
    loadPage(currentPage);
  }
});

nextBtn.addEventListener('click', () => {
  if (currentPage < pages.length - 1) {
    currentPage++;
    loadPage(currentPage);
  }
});

const bobaDiv = document.getElementById("boba_div");

// Add click event to move cake to #cake_div
boba.addEventListener("click", () => {

    bobaDiv.appendChild(boba);

    // Optionally, reset its size for the new container
    boba.style.width = "7vw";
    boba.style.height = "7vw";

    // Optionally, remove it from fruits container
    boba_div.innerHTML = "";
});

// Load the first page
loadPage(currentPage);

