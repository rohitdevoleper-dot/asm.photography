// FAQ Functionality
document.addEventListener('DOMContentLoaded', function() {
  const faqSearch = document.getElementById('faqSearch');
  const faqQuestions = document.querySelectorAll('.faq-question');
  const faqItems = document.querySelectorAll('.faq-item');

  // Accordion toggle
  faqQuestions.forEach(question => {
    question.addEventListener('click', function(e) {
      const isActive = this.classList.contains('active');
      const answer = this.nextElementSibling;
      
      if (isActive) {
        this.classList.remove('active');
        answer.classList.remove('active');
      } else {
        this.classList.add('active');
        answer.classList.add('active');
      }
    });
  });

  // Search functionality
  if (faqSearch) {
    faqSearch.addEventListener('keyup', function() {
      const searchTerm = this.value.toLowerCase().trim();
      
      if (searchTerm === '') {
        // Show all items
        faqItems.forEach(item => {
          item.style.display = 'block';
          item.querySelector('.faq-question').classList.remove('active');
          item.querySelector('.faq-answer').classList.remove('active');
        });
      } else {
        // Filter items
        faqItems.forEach(item => {
          const question = item.querySelector('.faq-question');
          const answer = item.querySelector('.faq-answer');
          const questionText = question.textContent.toLowerCase();
          const answerText = answer.textContent.toLowerCase();
          
          if (questionText.includes(searchTerm) || answerText.includes(searchTerm)) {
            item.style.display = 'block';
            // Auto-expand matching items
            question.classList.add('active');
            answer.classList.add('active');
          } else {
            item.style.display = 'none';
          }
        });
      }
    });
  }
});
