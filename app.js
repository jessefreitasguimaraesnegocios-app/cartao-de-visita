const portuguese = {
  'Digital development': 'Desenvolvimento digital',
  'Services': 'Serviços',
  'Demo': 'Demonstração',
  'How I work': 'Como trabalho',
  'Request a quote': 'Pedir orçamento',
  'Websites, apps, and custom software': 'Sites, aplicativos e sistemas sob medida',
  'Bring your idea': 'Sua ideia',
  'to life.': 'ganha tela.',
  'I build websites, apps, and software that showcase your business, serve your customers, and simplify your operations.': 'Crio sites, aplicativos e sistemas para apresentar seu negócio, atender seus clientes e simplificar sua operação.',
  'Tell me about your project': 'Conte sua ideia',
  'Explore services': 'Conheça os serviços',
  'See how your idea could take shape': 'Veja como sua ideia pode ganhar forma',
  'Explore three example interfaces and see how each serves a different purpose.': 'Explore três exemplos de interfaces e veja como cada uma atende a uma necessidade diferente.',
  'Interactive preview': 'Prévia interativa',
  'Website': 'Site',
  'Dashboard': 'Sistema',
  'What I can build': 'O que posso criar',
  'for your business': 'para o seu negócio',
  'Websites and landing pages': 'Sites e landing pages',
  'Showcase your services and make it easy for customers to buy or request a quote.': 'Apresente seus serviços e facilite o contato com quem quer comprar ou pedir orçamento.',
  'I need a website': 'Quero um site',
  'Mobile apps': 'Aplicativos',
  'Bring your service to Android and iOS with an app designed for everyday use.': 'Leve seu serviço para Android e iOS com uma experiência pensada para o dia a dia de quem usa.',
  'I need an app': 'Quero um app',
  'Custom software and SaaS': 'Sistemas e SaaS',
  'Organize your data, track key metrics, and automate routine work with software built for your business.': 'Organize dados, acompanhe indicadores e automatize tarefas em um sistema feito para sua operação.',
  'I need custom software': 'Quero um sistema',
  'From first chat': 'Da conversa',
  'to launch.': 'à entrega.',
  'I learn about your goals': 'Entendo seu objetivo',
  'Tell me what you need, who will use it, and what you want to achieve.': 'Você me conta o que precisa, quem vai usar e o que quer alcançar.',
  'We define the project': 'Definimos o projeto',
  'We agree on features, milestones, and timing before work begins.': 'Alinhamos funcionalidades, etapas e prazo antes de começar.',
  'I build it and review it with you': 'Desenvolvo e valido com você',
  'Follow the progress, test the product, and request changes within the agreed scope.': 'Você acompanha a evolução, testa a solução e pode pedir os ajustes combinados.',
  'Let’s talk about': 'Vamos falar do',
  'your project.': 'seu projeto?',
  'Tell me what you’d like to launch so we can discuss your goals and put together a quote.': 'Me conte o que você quer colocar no ar. Com essas informações, posso entender seu objetivo e conversar sobre o orçamento.',
  'I’d rather send an email': 'Prefiro falar por e-mail',
  'Your name': 'Seu nome',
  'What do you need?': 'O que você precisa?',
  'Choose a service': 'Escolha um serviço',
  'Website or landing page': 'Site ou landing page',
  'Mobile app': 'Aplicativo',
  'Web software or SaaS': 'Sistema web ou SaaS',
  'I’m still deciding': 'Ainda estou decidindo',
  'Tell me about your idea': 'Conte um pouco sobre a ideia',
  'Continue on WhatsApp': 'Continuar no WhatsApp',
  'You can review your message on WhatsApp before sending it.': 'Você pode revisar a mensagem no WhatsApp antes de enviar.',
  'Back to top': 'Voltar ao início',
  'Main navigation': 'Navegação principal',
  'Language': 'Idioma',
  'Interactive demo': 'Demonstração interativa',
  'Demo type': 'Tipo de demonstração',
  'What should I call you?': 'Como posso chamar você?',
  'What would you like to build or improve?': 'O que você quer criar ou melhorar?',
  'Jesse Freitas newspaper cover in Portuguese, with illustrations of a website, an app, and a dashboard.': 'Capa de jornal Jesse Freitas com ilustrações de um site, um aplicativo e um painel de dados.',
  'Jesse Freitas | Websites, apps, and custom software': 'Jesse Freitas | Sites, apps e sistemas sob medida',
  'Jesse Freitas Guimarães builds websites, landing pages, apps, and custom software. Tell me about your project and request a quote.': 'Jesse Freitas Guimarães desenvolve sites, landing pages, aplicativos e sistemas sob medida. Conte sua ideia e peça um orçamento.',
};

const copy = {
  en: {
    demos: {
      site: ['flora.', 'A new way', 'to bloom.', 'A website to showcase your brand.'],
      app: ['rota.', 'Your city', 'at your fingertips.', 'An app to look up routes and plan your trips.'],
      sistema: ['pulso.', 'Your business', 'at a glance.', 'A dashboard to track how your business is doing.'],
    },
    quote: ['Hi Jesse! I’d like to discuss a quote.', 'My name', 'Service', 'About the project'],
    required: 'Fill out this field to continue.',
  },
  'pt-BR': {
    demos: {
      site: ['flora.', 'Um novo jeito', 'de florescer.', 'Uma vitrine para apresentar sua marca.'],
      app: ['rota.', 'Sua cidade', 'na palma da mão.', 'Um aplicativo para consultar trajetos e planejar deslocamentos.'],
      sistema: ['pulso.', 'Sua operação', 'em uma tela.', 'Um painel para acompanhar indicadores da operação.'],
    },
    quote: ['Olá, Jesse! Gostaria de conversar sobre um orçamento.', 'Meu nome', 'Serviço', 'Sobre o projeto'],
    required: 'Preencha este campo para continuar.',
  },
};

const translatedText = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  const original = node.nodeValue;
  const phrase = original.trim();
  if (Object.hasOwn(portuguese, phrase)) {
    translatedText.push([node, original, original.replace(phrase, portuguese[phrase])]);
  }
}

const translatedAttributes = [];
for (const element of document.querySelectorAll('[aria-label], [placeholder], img[alt], meta[name="description"]')) {
  for (const attr of ['aria-label', 'placeholder', 'alt', 'content']) {
    const original = element.getAttribute(attr);
    if (Object.hasOwn(portuguese, original)) {
      translatedAttributes.push([element, attr, original, portuguese[original]]);
    }
  }
}

const originalTitle = document.title;
const demoButtons = document.querySelectorAll('[data-demo]');
const languageButtons = document.querySelectorAll('[data-language]');
const stage = document.querySelector('#stage');
const form = document.querySelector('#quote');
const { nome, servico, ideia } = form.elements;
let language = 'en';

function renderDemo(view) {
  const [brand, firstLine, secondLine, caption] = copy[language].demos[view];
  for (const control of demoButtons) {
    control.setAttribute('aria-pressed', String(control.dataset.demo === view));
  }
  stage.dataset.view = view;
  document.querySelector('#mock-brand').textContent = brand;
  document.querySelector('#mock-title').replaceChildren(firstLine, document.createElement('br'), secondLine);
  document.querySelector('#caption').textContent = caption;
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  const usePortuguese = language === 'pt-BR';
  for (const [node, en, pt] of translatedText) {
    node.nodeValue = usePortuguese ? pt : en;
  }
  for (const [element, attr, en, pt] of translatedAttributes) {
    element.setAttribute(attr, usePortuguese ? pt : en);
  }
  document.title = usePortuguese ? portuguese[originalTitle] : originalTitle;
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  for (const field of [nome, ideia]) {
    field.setCustomValidity('');
  }
  renderDemo(stage.dataset.view);
}

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.language);
    try {
      localStorage.setItem('jesse-language', language);
    } catch {
      // The language switch still works when storage is unavailable.
    }
  });
}

try {
  if (localStorage.getItem('jesse-language') === 'pt-BR') setLanguage('pt-BR');
} catch {
  // The page starts in English when storage is unavailable.
}

for (const button of demoButtons) {
  button.addEventListener('click', () => renderDemo(button.dataset.demo));
}

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    servico.value = link.dataset.service;
  });
}

for (const field of [nome, ideia]) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const field of [nome, ideia]) {
    if (!field.value.trim()) {
      field.setCustomValidity(copy[language].required);
      field.reportValidity();
      return;
    }
  }
  const [greeting, nameLabel, serviceLabel, ideaLabel] = copy[language].quote;
  const message = [
    greeting,
    `${nameLabel}: ${nome.value.trim()}`,
    `${serviceLabel}: ${servico.selectedOptions[0].textContent}`,
    `${ideaLabel}: ${ideia.value.trim()}`,
  ].join('\n');
  window.location.assign(`https://wa.me/5531985125108?text=${encodeURIComponent(message)}`);
});
