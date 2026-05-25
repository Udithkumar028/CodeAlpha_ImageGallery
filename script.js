const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");
const searchInput = document.getElementById("searchInput");
const imageCount = document.getElementById("imageCount");
const noResults = document.getElementById("noResults");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const topBtn = document.getElementById("topBtn");

let currentFilter = "all";
let currentIndex = 0;

const imagesArray = Array.from(galleryItems);

// Filter Gallery
filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.category;

        filterGallery();
    });
});

// Search Function
searchInput.addEventListener("input", () => {
    filterGallery();
});

// Main Filter Function
function filterGallery() {

    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;

    galleryItems.forEach((item) => {

        const category = item.dataset.category.toLowerCase();
        const overlayText = item.innerText.toLowerCase();

        const categoryMatch =
            currentFilter === "all" || category === currentFilter;

        const searchMatch =
            category.includes(searchText) ||
            overlayText.includes(searchText);

        if (categoryMatch && searchMatch) {

            item.style.display = "block";
            visibleCount++;

        } else {

            item.style.display = "none";
        }
    });

    imageCount.innerText = visibleCount;

    // Show No Result Message
    if (visibleCount === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}

// Open Lightbox
galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        currentIndex = index;

        showLightbox();

    });
});

// Show Lightbox Image
function showLightbox() {

    lightbox.style.display = "flex";

    const img = imagesArray[currentIndex].querySelector("img");

    lightboxImage.src = img.src;
}

// Close Lightbox
closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});

// Next Image
nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= imagesArray.length) {
        currentIndex = 0;
    }

    showLightbox();

});

// Previous Image
prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = imagesArray.length - 1;
    }

    showLightbox();

});

// Keyboard Navigation
document.addEventListener("keydown", (e) => {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {

            currentIndex++;

            if (currentIndex >= imagesArray.length) {
                currentIndex = 0;
            }

            showLightbox();
        }

        if (e.key === "ArrowLeft") {

            currentIndex--;

            if (currentIndex < 0) {
                currentIndex = imagesArray.length - 1;
            }

            showLightbox();
        }

        if (e.key === "Escape") {
            lightbox.style.display = "none";
        }
    }
});

// Back To Top Button
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }
});

// Scroll To Top
topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Initial Count
imageCount.innerText = galleryItems.length;