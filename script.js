// ============================================
//  CARLOS LAVIGNE — PORTFOLIO
//  script.js — i18n + interactions
// ============================================

// ── TRANSLATIONS ────────────────────────────
const translations = {
  pt: {
    // NAV
    'nav.about':      'Sobre',
    'nav.experience': 'Experiência',
    'nav.education':  'Educação',
    'nav.projects':   'Projetos',
    'nav.languages':  'Idiomas',
    'nav.contact':    'Contato',

    // HERO
    'hero.tag':  'Desenvolvedor de Software',
    'hero.sub':  'Back-end & Full Stack Júnior',
    'hero.cta1': 'Entre em contato',
    'hero.cta2': 'Ver currículo',

    // ABOUT
    'about.title': 'Sobre mim',
    'about.lead':  'Sou desenvolvedor em formação, cursando <strong>Engenharia de Software</strong>, com experiência em suporte técnico bilíngue e desenvolvimento de aplicações.',
    'about.body':  'Tenho foco em <strong>desenvolvimento back-end</strong>, utilizando tecnologias como <strong>Java</strong>, <strong>Node.js</strong> e <strong>Python</strong>, e experiência na resolução de problemas e análise de sistemas em ambiente real. Busco minha primeira oportunidade na área para aplicar meus conhecimentos, contribuir com o time e evoluir de forma consistente na carreira.',
    'about.fact1': 'Anos em suporte técnico',
    'about.fact2': 'Formações acadêmicas',
    'about.fact3': 'Bilíngue',

    // EXPERIENCE
    'exp.title':       'Experiência',
    'exp.job1.period': '2024 — Dez/2025',
    'exp.job1.role':   'Analista de Suporte Técnico Bilíngue',
    'exp.job1.desc':   'Atuo no suporte técnico para uma plataforma de hospedagens, auxiliando usuários na resolução de problemas, análise de sistemas e comunicação eficiente em inglês e português.',
    'exp.job2.role':   'Estagiário em Desenvolvimento de Software',
    'exp.job2.desc':   'Desenvolvimento de aplicações utilizando a ferramenta WinDev, além de suporte em manutenção de sistemas e correção de falhas.',

    // EDUCATION
    'edu.title':   'Educação',
    'edu.deg1':    'Engenharia de Software',
    'edu.deg2':    'Relações Internacionais',
    'edu.deg3':    'Técnico em Informática',
    'edu.ongoing': 'Em andamento',
    'edu.done':    'Concluído',

    // SKILLS
    'skills.title': 'Habilidades',
    'skills.tech':  'Tecnologias',
    'skills.tools': 'Ferramentas',
    'skills.soft':  'Soft Skills',
    'skills.soft1': 'Comunicação clara',
    'skills.soft2': 'Resolução de problemas',
    'skills.soft3': 'Pensamento analítico',
    'skills.soft4': 'Trabalho em equipe',
    'skills.soft5': 'Proatividade',

    // LANGUAGES
    'lang.title':    'Idiomas',
    'lang.pt.name':  'Português',
    'lang.pt.level': 'Nativo',
    'lang.en.name':  'Inglês',
    'lang.en.level': 'Avançado',
    'lang.es.name':  'Espanhol',
    'lang.es.level': 'Básico',
    'lang.fr.name':  'Francês',
    'lang.fr.level': 'Iniciante',

    // PROJECTS
    'proj.title':    'Projetos',
    'proj.p1.title': 'Segurança Digital',
    'proj.p1.desc':  'Site educativo bilíngue (PT/EN) sobre engenharia social e golpes digitais, com seções de prevenção, checklist interativo e suporte a vítimas. Desenvolvido como atividade extensionista.',
    'proj.p1.tag1':  'Bilíngue',
    'proj.p2.title': 'Jogos em Scratch',
    'proj.p2.desc':  'Desenvolvimento de jogos utilizando lógica de programação em ambiente visual (low-code), com foco em aprendizado e interatividade.',
    'proj.p2.tag1':  'Lógica',
    'proj.soon':     'Mais projetos em breve…',

    // CONTACT
    'contact.title': 'Contato',
    'contact.lead':  'Vamos conversar? Estou disponível para oportunidades em desenvolvimento back-end e full stack.',

    // FOOTER
    'footer.copy': '© 2025 Carlos Lavigne — Desenvolvedor de Software',
    'footer.sub':  'Feito com cuidado e muito café ☕',

    // PAGE TITLE
    'page.title': 'Carlos Lavigne — Desenvolvedor de Software',
  },

  en: {
    // NAV
    'nav.about':      'About',
    'nav.experience': 'Experience',
    'nav.education':  'Education',
    'nav.projects':   'Projects',
    'nav.languages':  'Languages',
    'nav.contact':    'Contact',

    // HERO
    'hero.tag':  'Software Developer',
    'hero.sub':  'Back-end & Full Stack Junior',
    'hero.cta1': 'Get in touch',
    'hero.cta2': 'View résumé',

    // ABOUT
    'about.title': 'About me',
    'about.lead':  'I\'m a developer in training, currently pursuing a degree in <strong>Software Engineering</strong>, with experience in bilingual technical support and application development.',
    'about.body':  'I focus on <strong>back-end development</strong>, working with technologies such as <strong>Java</strong>, <strong>Node.js</strong>, and <strong>Python</strong>, with hands-on experience in problem-solving and system analysis in real-world environments. I\'m seeking my first opportunity in software development to apply my skills, contribute to a team, and grow consistently in my career.',
    'about.fact1': 'Years in technical support',
    'about.fact2': 'Academic degrees',
    'about.fact3': 'Bilingual',

    // EXPERIENCE
    'exp.title':       'Experience',
    'exp.job1.period': '2024 — Dec/2025',
    'exp.job1.role':   'Bilingual Technical Support Analyst',
    'exp.job1.desc':   'Working in technical support for a hosting platform, assisting users with troubleshooting, system analysis, and efficient communication in both English and Portuguese.',
    'exp.job2.role':   'Software Development Intern',
    'exp.job2.desc':   'Built applications using the WinDev framework, and provided support in system maintenance and bug fixing.',

    // EDUCATION
    'edu.title':   'Education',
    'edu.deg1':    'Software Engineering',
    'edu.deg2':    'International Relations',
    'edu.deg3':    'Computer Technician',
    'edu.ongoing': 'In progress',
    'edu.done':    'Completed',

    // SKILLS
    'skills.title': 'Skills',
    'skills.tech':  'Technologies',
    'skills.tools': 'Tools',
    'skills.soft':  'Soft Skills',
    'skills.soft1': 'Clear communication',
    'skills.soft2': 'Problem solving',
    'skills.soft3': 'Analytical thinking',
    'skills.soft4': 'Teamwork',
    'skills.soft5': 'Proactivity',

    // LANGUAGES
    'lang.title':    'Languages',
    'lang.pt.name':  'Portuguese',
    'lang.pt.level': 'Native',
    'lang.en.name':  'English',
    'lang.en.level': 'Advanced',
    'lang.es.name':  'Spanish',
    'lang.es.level': 'Basic',
    'lang.fr.name':  'French',
    'lang.fr.level': 'Beginner',

    // PROJECTS
    'proj.title':    'Projects',
    'proj.p1.title': 'Digital Security',
    'proj.p1.desc':  'Bilingual educational website (PT/EN) about social engineering and digital scams, featuring prevention guides, an interactive checklist, and victim support resources. Built as a community outreach project.',
    'proj.p1.tag1':  'Bilingual',
    'proj.p2.title': 'Scratch Games',
    'proj.p2.desc':  'Game development using programming logic in a visual (low-code) environment, focused on learning and interactivity.',
    'proj.p2.tag1':  'Logic',
    'proj.soon':     'More projects coming soon…',

    // CONTACT
    'contact.title': 'Contact',
    'contact.lead':  'Let\'s talk! I\'m open to back-end and full stack development opportunities.',

    // FOOTER
    'footer.copy': '© 2025 Carlos Lavigne — Software Developer',
    'footer.sub':  'Built with care and lots of coffee ☕',

    // PAGE TITLE
    'page.title': 'Carlos Lavigne — Software Developer',
  }
};

// ── i18n ENGINE ─────────────────────────────
let currentLang = localStorage.getItem('lang') || 'pt';

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;

  // Plain text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // HTML nodes (bold, etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Page title
  if (t['page.title']) document.title = t['page.title'];

  // HTML lang attribute
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  // Update toggle button to show the OTHER language
  const isEN = lang === 'en';
  document.getElementById('langLabel').textContent = isEN ? 'PT' : 'EN';
  document.getElementById('langFlag').textContent  = isEN ? '🇧🇷' : '🇺🇸';

  currentLang = lang;
  localStorage.setItem('lang', lang);
}

// ── BOOT ────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // Apply saved language on load
  applyTranslations(currentLang);

  // Language toggle
  document.getElementById('langToggle').addEventListener('click', () => {
    applyTranslations(currentLang === 'pt' ? 'en' : 'pt');
  });

  // --- NAV: scroll state ---
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // --- NAV: hamburger mobile ---
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav__links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // --- LANGUAGE BARS ANIMATION ---
  const langItems = document.querySelectorAll('.lang__item');
  const langObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('lang--visible');
        langObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  langItems.forEach(el => langObserver.observe(el));

  // --- SCROLL REVEAL ---
  const revealEls = document.querySelectorAll(
    '.timeline__body, .edu__card, .project__card, .fact-card, .skills__group, .contact__card'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  // --- ACTIVE NAV LINK on scroll ---
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--clr-text)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });

  sections.forEach(s => sectionObserver.observe(s));
});