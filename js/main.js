/* Ginés Saval García · selector de idioma ES/EN */
(function () {
  'use strict';

  var T = {
    es: {
      nav_int: 'Intereses', nav_edu: 'Formación', nav_skills: 'Habilidades', nav_lang: 'Idiomas', nav_contact: 'Contacto',
      hero_role: 'Administración, Finanzas y Derecho',
      hero_lead: 'Estudio Derecho en la UNED y tengo formación en Administración y Finanzas. Me interesan sobre todo el análisis de estados financieros, el análisis de empresas cotizadas y el derecho civil y mercantil.',
      cta_mail: 'Escríbeme', loc: 'Alicante, España', car: 'Vehículo propio',
      int_title: 'Lo que me interesa',
      i1_t: 'Análisis de estados financieros', i1_d: 'Leer un balance, una cuenta de resultados o un estado de flujos de caja y entender cómo está realmente una empresa.',
      i2_t: 'Análisis de empresas cotizadas', i2_d: 'Seguir compañías que cotizan en bolsa: sus resultados, la información que publican y lo que hay detrás de su valoración.',
      i3_t: 'Derecho civil', i3_d: 'Contratos, obligaciones, propiedad, familia y sucesiones.',
      i4_t: 'Derecho mercantil', i4_d: 'Sociedades y contratos mercantiles: el derecho de la empresa.',
      i5_t: 'Informática', i5_d: 'Soy un apasionado de la informática, aunque estoy lejos de ser un profesional. Lo mío es aprender haciendo: automatizo tareas, analizo datos y me monto mis propias webs, y luego lo aplico al derecho y a las finanzas.',
      edu_title: 'Formación',
      edu1_t: 'Grado en Derecho', edu1_d: 'UNED · desde 2024 · segundo año en curso',
      edu2_t: 'Administración y Finanzas', edu2_d: 'Escuela de Formación FEMPA · gestión jurídica y documental',
      skills_title: 'Habilidades',
      s_py: 'Python (básico)', s_acc: 'Gestión contable', s_law: 'Análisis jurídico', s_ai: 'IA generativa (Claude)', s_media: 'Edición audiovisual',
      lang_title: 'Idiomas', l1_t: 'Castellano y valenciano', l1_v: 'Nativo', l2_t: 'Inglés', l2_v: 'Intermedio (B1)',
      contact_title: 'Contacto', contact_lead: 'Si quieres hablar conmigo, escríbeme o llámame.',
      c_mail: 'Correo', c_phone: 'Teléfono',
      title: 'Ginés Saval García | Administración, Finanzas y Derecho'
    },
    en: {
      nav_int: 'Interests', nav_edu: 'Education', nav_skills: 'Skills', nav_lang: 'Languages', nav_contact: 'Contact',
      hero_role: 'Administration, Finance and Law',
      hero_lead: "I'm studying Law at UNED and I have a background in Business Administration and Finance. I'm mostly interested in financial statement analysis, the analysis of listed companies, and civil and commercial law.",
      cta_mail: 'Email me', loc: 'Alicante, Spain', car: 'Own vehicle',
      int_title: 'What interests me',
      i1_t: 'Financial statement analysis', i1_d: "Reading a balance sheet, an income statement or a cash flow statement and understanding how a company is really doing.",
      i2_t: 'Analysis of listed companies', i2_d: 'Following publicly traded companies: their results, what they disclose and what lies behind their valuation.',
      i3_t: 'Civil law', i3_d: 'Contracts, obligations, property, family and succession.',
      i4_t: 'Commercial law', i4_d: 'Companies and commercial contracts: the law of business.',
      i5_t: 'Computing', i5_d: "I'm passionate about computing, though I'm far from being a professional. I learn by doing: I automate tasks, analyse data and build my own websites, and then I apply it to law and finance.",
      edu_title: 'Education',
      edu1_t: 'Bachelor of Laws (LL.B.)', edu1_d: 'UNED · since 2024 · second year in progress',
      edu2_t: 'Business Administration and Finance', edu2_d: 'FEMPA Professional School · legal and documentary management',
      skills_title: 'Skills',
      s_py: 'Python (basic)', s_acc: 'Accounting management', s_law: 'Legal analysis', s_ai: 'Generative AI (Claude)', s_media: 'Media editing',
      lang_title: 'Languages', l1_t: 'Spanish and Valencian', l1_v: 'Native', l2_t: 'English', l2_v: 'Intermediate (B1)',
      contact_title: 'Contact', contact_lead: 'If you want to get in touch, send me an email or give me a call.',
      c_mail: 'Email', c_phone: 'Phone',
      title: 'Ginés Saval García | Administration, Finance and Law'
    }
  };

  var KEY = 'gsg-lang';

  function setLang(lang) {
    var d = T[lang] || T.es;
    document.documentElement.lang = lang;
    document.title = d.title;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] != null) el.textContent = d[k];
    });
    document.getElementById('btn-es').setAttribute('aria-pressed', String(lang === 'es'));
    document.getElementById('btn-en').setAttribute('aria-pressed', String(lang === 'en'));
    try { localStorage.setItem(KEY, lang); } catch (e) { /* sin almacenamiento */ }
  }

  document.getElementById('btn-es').addEventListener('click', function () { setLang('es'); });
  document.getElementById('btn-en').addEventListener('click', function () { setLang('en'); });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* noop */ }
  if (saved === 'en') setLang('en');
})();
