'use strict';
const translations = {
  en: {
    skip:'Skip to content',studioLabel:'INDEPENDENT GAME STUDIO',navigation:'Main navigation',navGames:'Our games',navStudio:'The studio',navSupport:'Support',contact:'Get in touch',menu:'Toggle menu',
    heroEyebrow:'INDEPENDENT SPIRIT. BIG ADVENTURES.',heroTitle:'Worlds worth<br><span>playing.</span>',heroDescription:'A little courage. A little curiosity. A whole lot of passion for games. At Jacromsoft, we build your next adventure.',explore:'Explore our games',meet:'Meet the studio',heroFootnote:'Join the adventure on Android.',featured:'OUR FEATURED GAME',heroBottom:'FOR PLAYERS. WITH PASSION.',discoverBelow:'KEEP EXPLORING',
    gamesEyebrow:'JACROMSOFT GAMES',gamesTitle:'Adventure starts here.',gamesNote:'Small screen. Big adventure.',careerAlt:'A Skyfall Rescue skydiver falling between clouds and mountains',gameEyebrow:'TAKE ON THE SKY',gameDescription:'Take the leap. Dodge your way through obstacles. Turn every fall into a new adventure. Put your reflexes and courage to the test in Skyfall Rescue.',career:'Career Mode',careerDescription:'Explore stages, complete levels, and beat your own best score.',endless:'Endless Mode',endlessDescription:'Keep falling. Face the rising difficulty and compete for a higher score.',downloadOn:'DISCOVER IT ON',platformNote:'For Android. Store availability may vary by region and device.',endlessAlt:'The mountains and obstacles of the Skyfall Rescue endless world',oneMore:'JUST ONE MORE TRY.',worldTitle:'Every fall, a new story.',worldDescription:'Different characters, companions in the sky, and obstacles that test your reflexes. Find your playstyle. Make the adventure your own.',
    studioEyebrow:'HELLO, WE ARE JACROMSOFT.',studioTitle:'Think independent.<br><span>Dream bigger.</span>',sayHello:'Say hello',studioLead:'We are here to create the games we love to play.',studioDescription:'Jacromsoft is an independent game studio turning a passion for games into worlds of its own. Our focus: experiences that are easy to jump into and more rewarding as you master them.',playerFirst:'Growing with our players.',playerFirstDescription:'A game’s story does not end at launch. Your feedback and experiences help shape what comes next.',
    supportEyebrow:'CONTACT & SUPPORT',supportTitle:'Have something in mind?<br>Let’s talk.',supportDescription:'Get in touch for game support, feedback, or collaboration.',faqDownload:'Where can I download Skyfall Rescue?',faqDownloadAnswer:'Visit the game’s official Google Play page.',openStore:'View on Google Play',faqSupport:'I ran into a problem. How can I get help?',faqSupportAnswer:'Use the “Contact us” section in the game, or email jacromsoft@gmail.com. Include your device model, game version, and a short description of the problem. Do not share your password.',faqPrivacy:'Where can I find the privacy policy?',faqPrivacyAnswer:'The existing Skyfall Rescue privacy policy is available here:',privacy:'Privacy Policy',footerTagline:'See you in the next adventure.',rights:'All rights reserved.',footerNote:'Made with independent spirit.'
  }
};
const sourceText = new Map();
document.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-alt],[data-i18n-aria]').forEach(el => sourceText.set(el,{text:el.textContent,html:el.innerHTML,alt:el.getAttribute('alt'),aria:el.getAttribute('aria-label')}));
function setLanguage(language){
  const lang=language==='en'?'en':'tr';
  document.documentElement.lang=lang;
  for(const [el,source] of sourceText){
    const key=el.dataset.i18n||el.dataset.i18nHtml||el.dataset.i18nAlt||el.dataset.i18nAria;
    const value=lang==='en'?translations.en[key]:null;
    if(el.hasAttribute('data-i18n-html')) el.innerHTML=value??source.html;
    else if(el.hasAttribute('data-i18n-alt')) el.setAttribute('alt',value??source.alt);
    else if(el.hasAttribute('data-i18n-aria')) el.setAttribute('aria-label',value??source.aria);
    else el.textContent=value??source.text;
  }
  document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===lang)));
  document.title=lang==='en'?'Jacromsoft | Independent Game Studio':'Jacromsoft | Bağımsız Oyun Stüdyosu';
  document.querySelector('meta[name="description"]').content=lang==='en'?'Step into the world of Jacromsoft. Discover Skyfall Rescue, take on the sky, and get ready for your next adventure.':"Jacromsoft'un dünyasına adım at. Skyfall Rescue'yu keşfet, gökyüzüne meydan oku ve bir sonraki macerana hazırlan.";
  try{localStorage.setItem('jacromsoft-language',lang);}catch{}
}
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
function closeMenu(){menuToggle.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
window.matchMedia('(min-width: 681px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
document.querySelector('#year').textContent=String(new Date().getFullYear());
let saved='tr';try{saved=localStorage.getItem('jacromsoft-language')||'tr';}catch{}
setLanguage(saved);
