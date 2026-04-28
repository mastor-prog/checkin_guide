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

function copyToClipboard(text, el) {
  navigator.clipboard.writeText(text).then(() => {
    el.classList.add('copied');
    setTimeout(() => {
      el.classList.remove('copied');
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy: ', err);
  });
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

  // Start observing animated elements
  const animatedElements = document.querySelectorAll('.animate-in');
  animatedElements.forEach(el => {
    observer.observe(el);
    // Fallback to ensure visibility
    setTimeout(() => {
      el.classList.add('visible');
    }, 2000);
  });
});
