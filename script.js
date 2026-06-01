const menuBtn = document.querySelecter(".menu-btn");
const navLinks = document.querySelecter(".nav-links");

menuBtn.addEventListener("click", () =>{
    navLinks = classlist.toggle("active");
});

// Booking Form
const form = document.querySelecter(".booking-form");

form.addEventListener("submit",(e) => {
    e.preventDefault();

    alert("Appointment Booked Successfully!");
});