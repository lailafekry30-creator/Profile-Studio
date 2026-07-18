const card = document.getElementById("card");
const image = document.getElementById("profileImage");
const name = document.getElementById("name");
const job = document.getElementById("job");
const bio = document.getElementById("bio");

const nextBtn = document.getElementById("nextBtn");
const disableBtn = document.getElementById("disableBtn");

const employees = [
{
    name: "Ahmed",
    job: "Frontend Developer",
    bio: "I build modern websites.",
    image: "https://uploads.onecompiler.io/44ju56mbw/1784395532884/87327680270189714.jfif",
    background: "#dbeafe"
},
{
    name: "Snow Bunny",
    job: "UI Designer",
    bio: "I love cute designs.",
    image: "https://uploads.onecompiler.io/44ju56mbw/1784395538195/%F0%9F%90%B0.jfif",
    background: "#ffe4ec"
},
{
    name: "Laila",
    job: "Graphic Designer",
    bio: "Creative designer.",
    image: "https://uploads.onecompiler.io/44ju56mbw/1784395543745/Cozy%20Bear%20Hoodie%20Aesthetic%20%F0%9F%8C%99.jfif",
    background: "#fff0d6"
}
];

let currentIndex = 0;

function displayProfile() {
    image.src = employees[currentIndex].image;
    name.textContent = employees[currentIndex].name;
    job.textContent = employees[currentIndex].job;
    bio.textContent = employees[currentIndex].bio;
    card.style.backgroundColor = employees[currentIndex].background;
}

displayProfile();

function nextProfile() {
    currentIndex = (currentIndex + 1) % employees.length;
    displayProfile();
}

function logMessage() {
    console.log("Profile Changed");
}

nextBtn.addEventListener("click", nextProfile);
nextBtn.addEventListener("click", logMessage);

disableBtn.addEventListener("click", function () {
    nextBtn.removeEventListener("click", nextProfile);
    console.log("Updates Disabled");
});