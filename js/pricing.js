const pricingTabsLinks = document.querySelectorAll('.pricing-tabs-link');
const pricingTabsContent = document.querySelectorAll('.pricing-list-wrap')

pricingTabsLinks.forEach((pricingTabsLink) => {
  pricingTabsLink.addEventListener('click', () => {
    pricingTabsLinks.forEach((pricingLinks) => {
      pricingLinks.classList.remove('active');
    });
    pricingTabsLink.classList.add('active');
  });
});

pricingTabsLinks.forEach((pricingTabsLink,i) => {
  pricingTabsLink.addEventListener('click', () => {
    pricingTabsContent.forEach((pricingContent) => {
      pricingContent.classList.remove('active');
    });
    pricingTabsContent[i].classList.add('active');
  });
});
