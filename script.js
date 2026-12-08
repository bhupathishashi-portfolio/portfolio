
const photos = [

{file:"fashion 1.JPG", title:"Golden Aura", category:"Fashion"},
{file:"fashion (2).JPG", title:"Monochrome", category:"Fashion"},
{file:"fashion (3).JPG", title:"Crimson", category:"Fashion"},
{file:"fashion (4).JPG", title:"Red Motion", category:"Fashion"},
{file:"fashion (5).JPG", title:"Scarlet Shadows", category:"Fashion"},
{file:"fashion (6).JPG", title:"The Editorial", category:"Fashion"},
{file:"fashion (7).JPG", title:"After Hours", category:"Fashion"},
{file:"fashion (8).JPG", title:"Golden Identity", category:"Fashion"},
{file:"fashion (9).JPG", title:"Amber Dreams", category:"Fashion"},
{file:"fashion (10).JPG", title:"Final Frame", category:"Fashion"},

{file:"architecture 02.jpg", title:"Patterns of Time", category:"Architecture"},
{file:"architecture 03.jpg", title:"Through the Light", category:"Architecture"},
{file:"architecture 04.jpg", title:"Perspective", category:"Architecture"},
{file:"architecture 05.jpg", title:"Timeless Walls", category:"Architecture"},
{file:"architecture 06.jpg", title:"Heritage", category:"Architecture"},
{file:"architecture 07.jpg", title:"Echoes of History", category:"Architecture"},

{file:"bike.jpg.jpg", title:"Raw Torque", category:"Automotive"},
{file:"car 02.jpg.jpg", title:"Beyond Limits", category:"Automotive"},

{file:"bird.jpg.jpg", title:"Silent Wings", category:"Birds"},
{file:"bird 02.jpg.jpg", title:"Floating Grace", category:"Birds"},
{file:"bird 03.jpg.jpg", title:"Together", category:"Birds"},


    { file: "car.jpg.jpg", title: "Motion in Chaos", category: "Automotive" },
    { file: "music.jpg.jpg", title: "In the Spotlight", category: "Cinematic" },
    { file: "music 02.jpg.jpg", title: "Rhythm of Light", category: "Cinematic" },
    { file: "music 03.jpg.jpg", title: "Silent Notes", category: "Cinematic" },
    { file: "street.jpg.jpg", title: "Everyday Stories", category: "Street" },
    { file: "street.jpg 02.jpg", title: "Life Between Frames", category: "Street" },
    { file: "pillars.jpg.jpg", title: "Silent Structures", category: "Architecture" },
    { file: "monument.jpg.jpg", title: "Echoes of Time", category: "Architecture" },
    { file: "macro.jpg.jpg", title: "The Little Things", category: "Nature" },
    { file: "forest.jpg.jpg", title: "Into the Woods", category: "Nature" },
    { file: "sunset.jpg.jpg", title: "The Last Light", category: "Landscapes" },
    { file: "sunset.jpg 01.jpg", title: "Golden Silence", category: "Landscapes" },
    { file: "sunset.jpg 03.jpg", title: "Beyond the Horizon", category: "Landscapes" },
    ...Array.from({ length: 6 }, (_, i) => ({
        file: `vanajangi-0${i + 1}.jpg.jpg`,
        title: `Above the Clouds — 0${i + 1}`,
        category: "Vanajangi"
    }))
];

const gallery = document.querySelector(".gallery");

const filters = document.createElement("div");
filters.className = "filters";
gallery.before(filters);



const categories = [
    "All",
    "Fashion",
    "Automotive",
    "Cinematic",
    "Architecture",
    "Birds",
    "Street",
    "Nature",
    "Landscapes",
    "Vanajangi"
];



let visiblePhotos = photos;
let currentIndex = 0;

function renderGallery(category = "All") {
    visiblePhotos = category === "All"
        ? photos
        : photos.filter(p => p.category === category);

    gallery.innerHTML = visiblePhotos.map((photo, index) => `
        <button class="photo-card" data-index="${index}">
            <img src="images/${photo.file}"
                 alt="${photo.title}" loading="lazy">
            <div class="photo-info">
                <small>${photo.category}</small>
                <h3>${photo.title}</h3>
            </div>
        </button>
    `).join("");
}

categories.forEach(category => {
    const button = document.createElement("button");
    button.textContent = category;
    button.className = "filter-btn";

    if (category === "All") {
        button.classList.add("active");
    }

    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        renderGallery(category);
    });

    filters.appendChild(button);
});

const viewer = document.createElement("dialog");
viewer.className = "lightbox";

viewer.innerHTML = `
    <button class="close-viewer" aria-label="Close">×</button>
    <button class="prev-photo" aria-label="Previous">‹</button>
    <img class="viewer-image" alt="">
    <button class="next-photo" aria-label="Next">›</button>
    <p class="viewer-title"></p>
`;

document.body.appendChild(viewer);

function showPhoto(index) {
    currentIndex = (index + visiblePhotos.length)
        % visiblePhotos.length;

    const photo = visiblePhotos[currentIndex];
    const image = viewer.querySelector(".viewer-image");

    image.src = `images/${photo.file}`;
    image.alt = photo.title;

    viewer.querySelector(".viewer-title").textContent =
        photo.title;
}

gallery.addEventListener("click", event => {
    const card = event.target.closest(".photo-card");

    if (!card) return;

    showPhoto(Number(card.dataset.index));
    viewer.showModal();
});

viewer.querySelector(".close-viewer")
    .onclick = () => viewer.close();

viewer.querySelector(".prev-photo")
    .onclick = () => showPhoto(currentIndex - 1);

viewer.querySelector(".next-photo")
    .onclick = () => showPhoto(currentIndex + 1);

document.addEventListener("keydown", event => {
    if (!viewer.open) return;

    if (event.key === "ArrowLeft") {
        showPhoto(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
        showPhoto(currentIndex + 1);
    }
});

renderGallery();
