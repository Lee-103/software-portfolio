/*
Student Name: Micah Lingerfelt
File Name: script.js
Date: 12/04/2026
Chapter: 11
Assignment: Consider Your Turn
*/

// Chapter 10: Hamburger menu function
function hamburger() {
    var menu = document.getElementById("mobile-menu");
    var button = document.querySelector(".menu-toggle");

    if (!menu || !button) {
        return;
    }

    menu.hidden = !menu.hidden;
    button.setAttribute("aria-expanded", String(!menu.hidden));
}

// Call the function when the menu button is clicked
document.addEventListener("DOMContentLoaded", function() {
    var button = document.querySelector(".menu-toggle");

    if (button) {
        button.addEventListener("click", hamburger);
    }
});