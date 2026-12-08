var page = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(function (link) {
    if (link.getAttribute("href") === page) link.style.color = "#d66f9b";
});
// 2. Make buttons open WhatsApp with a ready-made message
document.querySelectorAll("button").forEach(function (button) {
    button.addEventListener("click", function () {
        if (button.textContent.trim() === "Explore Our Services") {
            window.location.href = "services.html";
            return;
        }
        var message = "Hello Cookie Glam, I need help with: " + button.textContent.trim();
        window.open("https://wa.me/256740380047?text=" + encodeURIComponent(message), "_blank");
    });
});
