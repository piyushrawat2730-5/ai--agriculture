// Sample Data for Results
const resultsData = [
    { name: 'Amit Singh', type: 'agriculture', exam: 'ICAR Qualified', year: 2023, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
    { name: 'Sneha Patel', type: '12th', percentage: '95%', year: 2023, photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
    { name: 'Ravi Kumar', type: 'agriculture', exam: 'AFO Qualified', year: 2024, photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
    { name: 'Priya Gupta', type: '12th', percentage: '92%', year: 2024, photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
    { name: 'Vikram Rao', type: 'agriculture', exam: 'ICAR Qualified', year: 2023, photo: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=150&h=150&fit=crop&crop=face' },
    { name: 'Anjali Mehta', type: '12th', percentage: '98%', year: 2024, photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' },
    { name: 'Suresh Yadav', type: 'agriculture', exam: 'AFO Qualified', year: 2023, photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
    { name: 'Kavita Jain', type: '12th', percentage: '94%', year: 2024, photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
    { name: 'Rahul Sharma', type: 'agriculture', exam: 'ICAR Qualified', year: 2024, photo: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?w=150&h=150&fit=crop&crop=face' },
    { name: 'Neha Verma', type: '12th', percentage: '96%', year: 2023, photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face' }
];

// DOM Elements
const carouselTrack = document.getElementById('carousel-track');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const filterType = document.getElementById('filter-type');
const filterYear = document.getElementById('filter-year');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// State
let currentIndex = 0;
let filteredResults = resultsData;
let autoSlideInterval;

// Render Carousel
function renderCarousel() {
    carouselTrack.innerHTML = '';
    filteredResults.forEach(result => {
        const card = document.createElement('div');
        card.className = 'result-card';
        card.innerHTML = `
            <img src="${result.photo}" alt="${result.name}">
            <h3>${result.name}</h3>
            <p>${result.type === 'agriculture' ? result.exam : result.percentage}</p>
            <p>Year: ${result.year}</p>
        `;
        carouselTrack.appendChild(card);
    });
    updateCarouselPosition();
}

// Update Carousel Position
function updateCarouselPosition() {
    const cardWidth = document.querySelector('.result-card')?.offsetWidth || 250;
    carouselTrack.style.transform = `translateX(-${currentIndex * (cardWidth + 16)}px)`; // 16px for margin
}

// Filter Results
function filterResults() {
    const type = filterType.value;
    const year = filterYear.value;
    filteredResults = resultsData.filter(result => {
        const typeMatch = type === 'all' || result.type === type;
        const yearMatch = year === 'all' || result.year == year;
        return typeMatch && yearMatch;
    });
    currentIndex = 0;
    renderCarousel();
    resetAutoSlide();
}

// Auto Slide
function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        if (filteredResults.length > 0) {
            currentIndex = (currentIndex + 1) % filteredResults.length;
            updateCarouselPosition();
        }
    }, 5000); // 5 seconds
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Event Listeners
prevBtn.addEventListener('click', () => {
    if (filteredResults.length > 0) {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : filteredResults.length - 1;
        updateCarouselPosition();
        resetAutoSlide();
    }
});// Event Listeners
nextBtn.addEventListener('click', () => {
    if (filteredResults.length > 0) {
        currentIndex = (currentIndex + 1) % filteredResults.length;
        updateCarouselPosition();
        resetAutoSlide();
    }
});

filterType.addEventListener('change', filterResults);
filterYear.addEventListener('change', filterResults);

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Initial Load
renderCarousel();
startAutoSlide();
// Smooth scroll for navbar links (Courses & Free Material)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});
function enrollCourse(courseName) {
    const phone = "919876543210"; // apna number
    const msg = `Hello AI Agriculture Institute, I want to enroll in ${courseName}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
}function openEnrollPopup() {
    document.getElementById("enrollPopup").style.display = "flex";
}

function closeEnrollPopup() {
    document.getElementById("enrollPopup").style.display = "none";
}

function sendEnroll() {
    const course = document.getElementById("courseSelect").value;

    if (course === "") {
        alert("Please select a course");
        return;
    }

    const phone = "919876543210"; // apna WhatsApp number
    const msg = `Hello AI Agriculture Institute, I want to enroll in ${course}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

    window.open(url, "_blank");
    closeEnrollPopup();
}
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // page reload roko

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const data = `Name,Email,Message\n${name},${email},"${message}"`;

    const blob = new Blob([data], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "contact-data.csv";
    a.click();

    alert("Data saved successfully in your PC!");
    document.getElementById("contactForm").reset();
});

