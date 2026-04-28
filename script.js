function setLanguage(lang) {
  // Body classes to remove
  const classes = ['lang-en', 'lang-zh-hans', 'lang-zh-hant', 'lang-ko'];
  document.body.classList.remove(...classes);
  
  // Add new class if not Japanese
  if (lang !== 'ja') {
    document.body.classList.add(`lang-${lang}`);
  }

  // Update button states
  const buttons = document.querySelectorAll('.lang-btn');
  buttons.forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Save preference
  localStorage.setItem('preferred_lang', lang);
}

// Initialize Observer for scroll animations (Enhancement)
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  // Restore language preference
  const savedLang = localStorage.getItem('preferred_lang');
  if (savedLang) {
    setLanguage(savedLang);
  } else {
    // Detect browser language
    const userLang = navigator.language || navigator.userLanguage;
    if (userLang.startsWith('en')) setLanguage('en');
    else if (userLang.startsWith('zh')) {
        if (userLang.includes('TW') || userLang.includes('HK')) setLanguage('zh-hant');
        else setLanguage('zh-hans');
    }
    else if (userLang.startsWith('ko')) setLanguage('ko');
    else setLanguage('ja');
  }

  // Start observing step cards (if needed, though now visible by default)
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    // Ensure visible class is added for any smooth effects
    observer.observe(card);
    // Fallback: make sure it's visible if observer doesn't fire
    setTimeout(() => {
        card.classList.add('visible');
    }, 1000);
  });
});
