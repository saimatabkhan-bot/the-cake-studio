
// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("show");
});

// Close menu after clicking a link
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("show");
    });
});

// Current Year
document.getElementById("year").textContent = new Date().getFullYear();

console.log("The Cake Studio Website is Working!");

// CUSTOM CAKE WHATSAPP ORDER

document.getElementById("customCakeForm")?.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const flavour = document.getElementById("cakeFlavour").value;
    const weight = document.getElementById("cakeWeight").value;
    const type = document.getElementById("cakeType").value;
    const date = document.getElementById("deliveryDate").value;
    const message = document.getElementById("cakeMessage").value;
    const instructions = document.getElementById("cakeInstructions").value;

    const whatsappNumber = "91XXXXXXXXXX";

    const orderMessage = `
Hello The Cake Studio! 🎂

I want to order a Custom Cake.

Name: ${name}
Phone: ${phone}
Flavour: ${flavour}
Weight: ${weight}
Cake Type: ${type}
Delivery Date: ${date}
Cake Message: ${message}
Instructions: ${instructions}

Please share the price. Thank you!
    `;

    const whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(orderMessage);

    window.open(whatsappURL, "_blank");

});
