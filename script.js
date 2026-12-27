(function () {
  'use strict';

  const dict = {
    pt: {
      waTop: 'Reservar Deck',
      beachTag: 'Praia dos Nativos · Trancoso, BA',
      heroTitle: 'Pé na areia, drinks autorais e o <span>pôr do sol</span> mais disputado dos Nativos.',
      heroCopy:
        'Na Rua Dudu Vinhas, o Sunset Deck Bar combina espreguiçadeiras frente ao mar, ceviche fresco, frutos do mar na brasa e trilha sonora de fim de tarde em Trancoso.',
      ctaBook: 'Reservar Daybed / Mesa',
      ctaMenu: 'Ver drinks & petiscos',
      rating: '4,8 ★ · Praia dos Nativos',
      st1Title: 'Praia & Daybeds',
      st1Desc: 'Chegue cedo para curtir a maré, o sol da Bahia e serviço direto no deck.',
      st2Title: 'Golden Hour & Som',
      st2Desc: 'O céu dos Nativos ganha tons dourados com drinks refrescantes e música selecionada.',
      st3Title: 'Drinks & Petiscos',
      st3Desc: 'Ceviches, camarões na brasa e coquetelaria tropical para fechar o dia de praia.',

      menuKicker: 'Bar & Cozinha de Praia',
      menuTitle: 'Sabores leves para acompanhar a brisa do mar.',
      menuSub: 'Alterne entre nossa coquetelaria de pôr do sol e os petiscos frescos do litoral baiano.',
      tabDrinks: 'Drinks Autorais',
      tabFood: 'Petiscos do Mar',

      c1T: 'Caipirinha Rio Trancoso',
      c1B: 'R$ 45',
      c1D: 'Assinatura da casa com açaí, limão fresco e cachaça artesanal (versão vodka R$ 49).',
      c2T: 'Fresh 43 & Carajilo',
      c2B: 'R$ 55',
      c2D: 'Licor 43 com água com gás, limão e gengibre ou servido clássico com café espresso.',
      c3T: 'Aperol Spritz',
      c3B: 'R$ 46',
      c3D: 'O clássico do pôr do sol no Rio Trancoso, servido bem gelado no deck.',
      c4T: 'Gin Tropical',
      c4B: 'R$ 45',
      c4D: 'Gin botânico refrescante com frutas tropicais e especiarias da estação.',

      c5T: 'Coxinha de Moqueca (6 un.)',
      c5B: 'R$ 58',
      c5D: 'Petisco autoral do mar: recheio cremoso de moqueca baiana com casquinha crocante.',
      c6T: 'Ceviche de Peixe',
      c6B: 'R$ 88',
      c6D: 'Peixe fresco marinado no limão com temperos cítricos e acompanhamentos crocantes.',
      c7T: 'Tartar de Atum com Barquinha de Tapioca',
      c7B: 'R$ 88',
      c7D: 'Atum fresco picado na ponta da faca servido sobre barquinhas crocantes de tapioca.',
      c8T: 'Camarão VM ao Alho e Azeite',
      c8B: 'R$ 148',
      c8D: 'Camarões selecionados salteados no alho e azeite — também temos Lambreta (12 un. · R$ 46) e Moquecas.',

      bookKicker: 'Reserva Rápida · WhatsApp Direto',
      bookTitle: 'Garanta sua mesa ou daybed no pôr do sol.',
      bookSub: 'Escolha a experiência e abra o atendimento direto no WhatsApp oficial (73) 98145-9802 ou @sunset_deckbar.',
      lblName: 'Seu nome',
      phName: 'Ex.: Lucas Almeida',
      lblExp: 'Experiência',
      lblSize: 'Pessoas',
      btnWa: 'Enviar pedido no WhatsApp →',

      visitKicker: 'Localização · Praia dos Nativos',
      visitTitle: 'Onde o Rio Trancoso encontra o pôr do sol.',
      visitSub: 'Ter–Qui 10h–19h · Sex–Sáb 10h–22h · Dom 10h–20h · Instagram @sunset_deckbar.',
      vAddrH: 'Endereço',
      vAddr1: 'Praia dos Nativos, Rua Dudu Vinhas',
      vAddr2: 'Trancoso, Porto Seguro — BA · CEP 45818-000',
      vContactH: 'WhatsApp & Reservas',
      vContact1: '(73) 98145-9802 — Atendimento direto para mesas e daybeds',
      mapLabel: 'Praia dos Nativos, Rua Dudu Vinhas — Trancoso',
      mapLink: 'Abrir no Google Maps →',
      footerMeta: 'Praia dos Nativos · Rua Dudu Vinhas · Trancoso, BA · WhatsApp (73) 98145-9802',
      footerCredit: 'Demonstração comercial exclusiva desenvolvida por Anderson de Souza Pita.'
    },
    en: {
      waTop: 'Book Deck',
      beachTag: 'Praia dos Nativos · Trancoso, BA',
      heroTitle: 'Barefoot luxury, craft cocktails & the best <span>sunset</span> on Nativos Beach.',
      heroCopy:
        'On Rua Dudu Vinhas, Sunset Deck Bar brings together oceanfront daybeds, fresh coastal ceviche, flame-grilled shrimp, and golden-hour grooves in Trancoso.',
      ctaBook: 'Book Daybed / Table',
      ctaMenu: 'Explore drinks & bites',
      rating: '4.8 ★ · Praia dos Nativos',
      st1Title: 'Beach & Daybeds',
      st1Desc: 'Arrive early to enjoy the tide, Bahian sunshine, and full deck service.',
      st2Title: 'Golden Hour & Beats',
      st2Desc: 'Nativos sky turns amber with chilled cocktails and curated sunset tracks.',
      st3Title: 'Drinks & Bites',
      st3Desc: 'Fresh ceviches, grilled coastal shrimp, and tropical mixology to close the beach day.',

      menuKicker: 'Beach Bar & Kitchen',
      menuTitle: 'Light coastal flavors made for the sea breeze.',
      menuSub: 'Switch between our sunset signature cocktails and fresh Bahian beach bites.',
      tabDrinks: 'Craft Cocktails',
      tabFood: 'Coastal Bites',

      c1T: 'Nativos Passion Spritz',
      c1B: 'Signature',
      c1D: 'Fresh Bahian passion fruit, dry sparkling wine, rosemary sprig, and crystal ice.',
      c2T: 'Cashew Fruit & Ginger Caipirinha',
      c2B: 'Tropical',
      c2D: 'Muddled fresh cashew fruit, artisanal cachaça, lime, and a crisp ginger finish.',
      c3T: 'Trancoso Sunset Mule',
      c3B: 'Best seller',
      c3D: 'Premium vodka, house citrus ginger foam, and fresh garden mint.',
      c4T: 'Mango & Botanical Gin Tonic',
      c4B: 'Refreshing',
      c4D: 'Botanical gin, ripe local mango slices, chilled tonic, and juniper.',

      c5T: 'White Fish & Mango Ceviche',
      c5B: 'Daily catch',
      c5D: 'Fresh local fish cured in lime with diced mango, red onion, cilantro, and plantain chips.',
      c6T: 'Flame-Grilled Shrimp Skewers',
      c6B: 'Best seller',
      c6D: 'Coastal prawns grilled with herb oil, charred lime, and house citrus sauce.',
      c7T: 'Crispy Coastal Fish Bites',
      c7B: 'To share',
      c7D: 'Lightly crisped local fish strips paired with Sicilian lemon aioli.',
      c8T: 'Crispy Tapioca Cubes & Pepper Jam',
      c8B: 'Bahian',
      c8D: 'Golden outside, tender inside, served with artisanal sweet-chili jam.',

      bookKicker: 'Quick Booking · Direct WhatsApp',
      bookTitle: 'Save your table or daybed for sunset.',
      bookSub: 'Pick your setup and message our team directly on official WhatsApp +55 73 98145-9802.',
      lblName: 'Your name',
      phName: 'e.g. Alex Carter',
      lblExp: 'Experience',
      lblSize: 'Guests',
      btnWa: 'Send request on WhatsApp →',

      visitKicker: 'Location · Praia dos Nativos',
      visitTitle: 'Rua Dudu Vinhas — Right on the sand in Trancoso.',
      visitSub: 'Easy walk down from the Quadrado toward Praia dos Nativos.',
      vAddrH: 'Address',
      vAddr1: 'Praia dos Nativos, Rua Dudu Vinhas',
      vAddr2: 'Trancoso, Porto Seguro — BA · 45818-000',
      vContactH: 'WhatsApp & Bookings',
      vContact1: '+55 (73) 98145-9802 — Direct booking for tables & daybeds',
      mapLabel: 'Praia dos Nativos, Rua Dudu Vinhas — Trancoso',
      mapLink: 'Open in Google Maps →',
      footerMeta: 'Praia dos Nativos · Rua Dudu Vinhas · Trancoso, BA · WhatsApp +55 73 98145-9802',
      footerCredit: 'Exclusive commercial demo crafted by Anderson de Souza Pita.'
    }
  };

  let lang = 'pt';

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    const d = dict[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (d[k]) el.innerHTML = d[k];
    });
    const inp = document.getElementById('bk-name');
    if (inp) inp.placeholder = d.phName;
    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => applyLang(b.dataset.lang));
  });

  // Segmented Drinks / Food toggle
  function showTab(tab) {
    document.querySelectorAll('.seg-btn').forEach((b) => {
      const active = b.dataset.tab === tab;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.deck-card').forEach((card) => {
      card.classList.toggle('is-hidden', card.dataset.group !== tab);
    });
  }

  document.querySelectorAll('.seg-btn').forEach((b) => {
    b.addEventListener('click', () => showTab(b.dataset.tab));
  });

  // WhatsApp direct booking builder
  const form = document.getElementById('book-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('bk-name').value || '').trim();
      const exp = document.getElementById('bk-exp').value;
      const size = document.getElementById('bk-size').value;
      const msg =
        lang === 'pt'
          ? `Olá Sunset Deck Bar! Meu nome é ${name}. Gostaria de reservar: ${exp} para ${size} pessoa(s) na Praia dos Nativos.`
          : `Hi Sunset Deck Bar! My name is ${name}. I'd like to book: ${exp} for ${size} guest(s) at Praia dos Nativos.`;
      window.open(`https://wa.me/5573981459802?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }

  applyLang('pt');
  showTab('drinks');
})();
