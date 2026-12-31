
const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav-btn");

function showPage(pageId) {
    pages.forEach(function(page) {
        page.classList.remove("active-page");
    });

    navButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }

    const selectedButton = document.querySelector(
        '.nav-btn[data-page="' + pageId + '"]'
    );

    if (selectedButton) {
        selectedButton.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* Navigation buttons */

navButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        showPage(button.dataset.page);
    });
});

/* Home page buttons */

document.querySelectorAll("[data-go]").forEach(function(button) {
    button.addEventListener("click", function() {
        showPage(button.dataset.go);
    });
});

/* Certificate buttons move to certificate area */

document.querySelectorAll("[data-certificate]").forEach(function(button) {
    button.addEventListener("click", function(event) {
        event.stopPropagation();

        document.getElementById("certificate-list").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

/* Show Home first */

showPage("home");
