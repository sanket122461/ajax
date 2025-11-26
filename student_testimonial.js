const wrapper = document.querySelector('.testimonial-wrapper');
const indicators = [...document.querySelectorAll('.testimonial-indicators button')];

let currentTestimonial = 0; // Default 0

indicators.forEach((item, i) => {
    item.addEventListener('click', () => {
        indicators[currentTestimonial].classList.remove('testimonial-active');
        wrapper.style.marginLeft = `-${100 * i}%`;
        item.classList.add('testimonial-active');
        currentTestimonial = i;
    })
})

// Auto scroll functionality
function autoScroll() {
    indicators[currentTestimonial].classList.remove('testimonial-active');
    currentTestimonial = (currentTestimonial + 1) % indicators.length;
    wrapper.style.marginLeft = `-${100 * currentTestimonial}%`;
    indicators[currentTestimonial].classList.add('testimonial-active');
}



// Set interval for auto scroll every 3 seconds
setInterval(autoScroll, 3000);

// FAQ toggle functionality
const faqQuestions = document.querySelectorAll('.faq-question-container');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        // Remove 'active' class from all FAQ items
        document.querySelectorAll('.faq').forEach(faq => {
            faq.classList.remove('active');
        });
        // Add 'active' class to the clicked FAQ item
        question.parentElement.classList.add('active');
    });
});

$(document).ready(function() {
  let faqQuestionContainers = document.querySelectorAll(`[unique-script-id="w-w-dm-id"] .faq-question-container`);

  faqQuestionContainers.forEach(function(faqQuestionContainer) {
    faqQuestionContainer.onclick = function() {
      this.parentElement.classList.toggle("active");
    };
  });
})