const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach((question) => {
  question.addEventListener('click', () => {
    faqQuestions.forEach((item) => {
      if (item !== question) {
        item.setAttribute('aria-expanded', 'false');
        item.nextElementSibling.style.maxHeight = null;
      }
    });

    const isExpanded = question.getAttribute('aria-expanded') === 'true';
    question.setAttribute('aria-expanded', !isExpanded);
    const answer = question.nextElementSibling;
    answer.style.maxHeight = isExpanded ? null : answer.scrollHeight + 'px';
  });
});
