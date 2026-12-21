// Category Filtering
function filterImages(category) {
    let figures = document.querySelectorAll("figure");

    figures.forEach(fig => {
        fig.hidden = category !== "all" && fig.dataset.category !== category;
    });
}

// Lazy Loading
let observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            let img = entry.target;
            img.src = img.dataset.src;
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll("img[data-src]").forEach(img => {
    observer.observe(img);
});

// Lightbox
let images = document.querySelectorAll("#gallery img");
let index = 0;

images.forEach((img, i) => {
    img.onclick = function() {
        index = i;
        openBox();
    };
});

function openBox() {
    document.getElementById("lightbox").hidden = false;
    document.getElementById("bigImage").src = images[index].src;
}

function closeBox() {
    document.getElementById("lightbox").hidden = true;
}

// Next and Previous
function changeImage(step) {
    index = (index + step + images.length) % images.length;
    openBox();
}

// Keyboard Navigation
document.addEventListener("keydown", function(e) {
    if (!document.getElementById("lightbox").hidden) {
        if (e.key === "ArrowRight") changeImage(1);
        if (e.key === "ArrowLeft") changeImage(-1);
        if (e.key === "Escape") closeBox();
    }
});