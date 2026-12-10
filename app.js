document.getElementById("shareOpportunityBtn")
.addEventListener("click", function () {

    const form = document.getElementById("shareOpportunityForm");

    form.style.display = "block";

    form.scrollIntoView({
        behavior: "smooth"
    });
});