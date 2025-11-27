function initGallery() {
    let images = document.querySelectorAll("#gallery img");

    images.forEach(img => {
        // Tự động thêm tabindex
        img.setAttribute("tabindex", "0");

        // Sự kiện chuột
        img.addEventListener("mouseover", handleMouseOver);
        img.addEventListener("mouseout", handleMouseOut);

        // Sự kiện bàn phím
        img.addEventListener("focus", handleMouseOver);
        img.addEventListener("blur", handleMouseOut);
    });
}

function handleMouseOver(event) {
    let img = event.target;
    let desc = document.getElementById("description");

    desc.textContent = img.alt;
    img.style.transform = "scale(1.1)";
}

function handleMouseOut(event) {
    let img = event.target;
    let desc = document.getElementById("description");

    desc.textContent = "Move your mouse over an image to see the description!";
    img.style.transform = "scale(1)";
}
