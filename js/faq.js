//!chatgpt
const faqAccordions = document.querySelectorAll('.faq-main-single-wrap');

faqAccordions.forEach((faqAccordion) => {
  faqAccordion.addEventListener('click', () => {
    faqAccordions.forEach((faqAccordionRemove) => {
      if (faqAccordionRemove !== faqAccordion) {
        faqAccordionRemove.classList.remove('active');
        faqAccordionRemove.querySelector('.faq-main-single-details').style.maxHeight = '0';
      }
    });
    faqAccordion.classList.toggle('active');

    //! contains if else gorevi gorerek bir degerin tam olarak eşleşip eşleşmedigini kontrol eder
    const details = faqAccordion.querySelector('.faq-main-single-details');
    if (faqAccordion.classList.contains('active')) {
      details.style.maxHeight = details.scrollHeight + 'px';
    } else {
      details.style.maxHeight = '0';
    }
  });
});
