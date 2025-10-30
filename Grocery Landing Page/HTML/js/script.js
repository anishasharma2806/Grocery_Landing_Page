const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('nav-list');
const contactLink = document.getElementById('mobile-contact');
const mobileContactForm = document.getElementById('mobile-contact-form');

hamburger.addEventListener('click', () => {
  navList.classList.toggle('show');
  mobileContactForm.classList.remove('show');
});

contactLink.addEventListener('click', (e) => {
  e.preventDefault();

  // If mobile view, open new contact page
  if (window.innerWidth <= 768) {
    window.location.href = "contact.html";
  } else {
    // For desktop view, toggle inline contact form
    mobileContactForm.classList.toggle('show');
  }
});
