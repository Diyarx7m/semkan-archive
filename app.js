function setSiteLanguage(language) {
  if (!['ar', 'tr', 'en'].includes(language)) return;
  activeLanguage = language;
  const root = document.documentElement;
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-ltr', language !== 'ar');
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script, style, .source-ref, .language-switch')) continue;
    if (node.__sourceText === undefined) node.__sourceText = node.nodeValue;
    const source = node.__sourceText;
    const trimmed = source.trim();
    const leading = source.match(/^\s*/)?.[0] || '';
    const trailing = source.match(/\s*$/)?.[0] || '';
    const value = language === 'ar' ? trimmed : (siteTranslations[language][trimmed] ?? trimmed);
    node.nodeValue = leading + value + trailing;
  }
  const mapNode = document.getElementById('map');
  if (mapNode) mapNode.setAttribute('aria-label', language === 'ar' ? 'خريطة تفاعلية لمواقع القرى الخمس المرتبطة بشيمكان' : (language === 'tr' ? 'Şemikan ile ilişkili beş köyün etkileşimli haritası' : 'Interactive map of the five villages associated with Şemikan'));
  const navNode = document.querySelector('.nav');
  if (navNode) navNode.setAttribute('aria-label', language === 'ar' ? 'التنقل الرئيسي' : (language === 'tr' ? 'Ana gezinme' : 'Main navigation'));
  const langSwitch = document.querySelector('.language-switch');
  if (langSwitch) langSwitch.setAttribute('aria-label', language === 'ar' ? 'اللغة' : (language === 'tr' ? 'Dil' : 'Language'));
  document.title = language === 'ar' ? 'شيمكان | القرى والعائلات والتاريخ' :
    (language === 'tr' ? 'Şemikan | Köyler, Aileler ve Tarih' : 'Şemikan | Villages, Families and History');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = language === 'ar' ? 'شيمكان: القرى والعائلات والتاريخ والذاكرة المحلية في مديات وطور عابدين.' :
    (language === 'tr' ? 'Şemikan: Midyat ve Tur Abdin’de köyler, aileler, tarih ve yerel hafıza.' : 'Şemikan: villages, families, history and local memory in Midyat and Tur Abdin.');
  document.querySelectorAll('.language-switch button').forEach(button => {
    const selected = button.dataset.lang === language;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', selected ? 'true' : 'false');
  });
  if (map && markers) {
    places.forEach(place => {
      const marker = markers.get(place.id);
      if (!marker) return;
      const note = place.notes[language] || place.notes.ar;
      const popup = marker.getPopup();
      if (popup) popup.setHTML(`<strong>${place.name}</strong><br><span>${place.current}</span><br><small>${note}</small>`);
    });
  }
}
document.querySelectorAll('.language-switch button').forEach(button => {
  button.addEventListener('click', () => setSiteLanguage(button.dataset.lang));
});

const progressBar = document.getElementById('progressBar');
    const backTop = document.getElementById('backTop');
    function updateScrollUI() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      progressBar.style.width = progress + '%';
      backTop.classList.toggle('visible', window.scrollY > 500);
    }
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  
