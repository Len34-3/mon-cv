import '@fontsource-variable/inter'
import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  createIcons,
  UserRound,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  HandHeart,
  Languages,
  BadgeCheck,
  Mail,
  Phone,
  Network,
  MapPin
} from 'lucide'

gsap.registerPlugin(ScrollTrigger)

const sourceData = JSON.parse(document.querySelector('#cv-data').textContent)
const language = localStorage.getItem('cv-language') === 'en' ? 'en' : 'fr'
const english = sourceData.translations?.en
const data = language === 'en' && english ? {
  ...sourceData,
  identity: sourceData.identity,
  navigation: sourceData.navigation.map((item, index) => ({ ...item, label: english.navigation[index] || item.label })),
  profile: english.profile,
  experiences: english.experiences,
  education: english.education,
  skills: english.skills,
  engagements: english.engagements,
  languages: english.languages,
  certifications: english.certifications,
  contact: english.contact
} : sourceData
const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#039;')

const navMarkup = data.navigation.map((item) =>
  `<a class="nav-link" href="#${item.target}">${escapeHtml(item.label)}</a>`
).join('')

const experienceMarkup = data.experiences.items.map((item) => `
  <article class="timeline-card" data-aos="fade-up">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <p class="eyebrow">${escapeHtml(item.period)}</p>
      <h3>${escapeHtml(item.organization)}</h3>
      <p class="muted">${escapeHtml(item.role)} · ${escapeHtml(item.location)}</p>
      <ul class="detail-list">${item.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join('')}</ul>
    </div>
  </article>
`).join('')

const educationMarkup = data.education.items.map((item) => `
  <article class="education-card" data-aos="fade-up">
    <p class="eyebrow">${escapeHtml(item.period)}</p>
    <h3>${escapeHtml(item.school)}</h3>
    <p class="degree">${escapeHtml(item.degree)}${item.honors ? ` — ${escapeHtml(item.honors)}` : ''}</p>
    <p>${escapeHtml(item.details)}</p>
  </article>
`).join('')

const skillMarkup = data.skills.items.map((item) => `<li data-aos="fade-up"><span class="skill-name">${escapeHtml(item)}</span><span class="skill-track" aria-hidden="true"><span class="skill-fill"></span></span></li>`).join('')
const engagementMarkup = data.engagements.items.map((item) => `<li data-aos="fade-up">${escapeHtml(item)}</li>`).join('')
const languageMarkup = data.languages.items.map((item) => `
  <div class="language-card" data-aos="fade-up"><span>${escapeHtml(item.name)}</span><strong>${escapeHtml(item.level)}</strong></div>
`).join('')
const certificationMarkup = data.certifications.items.map((item) => `<li data-aos="fade-up">${escapeHtml(item)}</li>`).join('')

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#accueil" aria-label="Retour à l'accueil">${escapeHtml(data.identity.name)}</a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">Menu</button>
    <nav id="main-nav" class="main-nav" aria-label="Navigation principale">${navMarkup}</nav>
    <div class="language-switch" aria-label="Language">
      <button type="button" data-language="fr" class="${language === 'fr' ? 'active' : ''}">FR</button>
      <button type="button" data-language="en" class="${language === 'en' ? 'active' : ''}">EN</button>
    </div>
  </header>
  <main>
    <section id="accueil" class="hero-section">
      <div class="hero-inner">
        <div class="hero-name-block">
          <h1>${escapeHtml(data.identity.name)}</h1>
          <p class="hero-age">${language === 'en' ? escapeHtml(english.header.age) : '21 ans'}</p>
        </div>
        <div class="hero-highlights" aria-label="Informations distinctives">
          <p>${language === 'en' ? escapeHtml(english.header.location) : 'Clamart / Paris'}</p>
          <p>${language === 'en' ? escapeHtml(english.header.mobility) : 'Mobilité internationale'}</p>
          <p>${language === 'en' ? escapeHtml(english.header.availability) : 'Disponibilité pour un stage à partir de février 2027'}</p>
        </div>
      </div>
      ${data.identity.photo ? '<img id="portrait" class="portrait" alt="Portrait de Léna COT">' : ''}
    </section>
    <section id="profil" class="section">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">01</p><h2 class="section-title"><i data-lucide="user-round" aria-hidden="true"></i><span>${escapeHtml(data.profile.title)}</span></h2></div>
      <div class="profile-grid">
        <p class="profile-text" data-aos="fade-up">${escapeHtml(data.profile.text)}</p>
      </div>
    </section>
    <section id="experiences" class="section section-tinted">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">02</p><h2 class="section-title"><i data-lucide="briefcase-business" aria-hidden="true"></i><span>${escapeHtml(data.experiences.title)}</span></h2></div>
      <div class="timeline">${experienceMarkup}</div>
    </section>
    <section id="formation" class="section">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">03</p><h2 class="section-title"><i data-lucide="graduation-cap" aria-hidden="true"></i><span>${escapeHtml(data.education.title)}</span></h2></div>
      <div class="education-grid">${educationMarkup}</div>
    </section>
    <section id="competences" class="section section-dark">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">04</p><h2 class="section-title"><i data-lucide="sparkles" aria-hidden="true"></i><span>${escapeHtml(data.skills.title)}</span></h2></div>
      <ul class="tag-list">${skillMarkup}</ul>
    </section>
    <section id="engagements" class="section">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">05</p><h2 class="section-title"><i data-lucide="hand-heart" aria-hidden="true"></i><span>${escapeHtml(data.engagements.title)}</span></h2></div>
      <ul class="content-list">${engagementMarkup}</ul>
    </section>
    <section id="langues" class="section section-tinted">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">06</p><h2 class="section-title"><i data-lucide="languages" aria-hidden="true"></i><span>${escapeHtml(data.languages.title)}</span></h2></div>
      <div class="language-grid">${languageMarkup}</div>
    </section>
    <section id="certifications" class="section">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">07</p><h2 class="section-title"><i data-lucide="badge-check" aria-hidden="true"></i><span>${escapeHtml(data.certifications.title)}</span></h2></div>
      <ul class="content-list">${certificationMarkup}</ul>
    </section>
    <section id="contact" class="section contact-section">
      <div class="section-heading" data-aos="fade-up"><p class="section-index">08</p><h2 class="section-title"><i data-lucide="mail" aria-hidden="true"></i><span>${escapeHtml(data.contact.title)}</span></h2></div>
      <p class="contact-intro">${escapeHtml(data.contact.intro)}</p>
      <div class="contact-grid">
        <a href="mailto:${escapeHtml(data.identity.email)}"><i data-lucide="mail" aria-hidden="true"></i><span>${escapeHtml(data.identity.email)}</span></a>
        <a href="tel:${escapeHtml(data.identity.phone)}"><i data-lucide="phone" aria-hidden="true"></i><span>${escapeHtml(data.identity.phone)}</span></a>
        <a href="${escapeHtml(data.identity.linkedin)}" target="_blank" rel="noreferrer"><i data-lucide="network" aria-hidden="true"></i><span>LinkedIn</span></a>
        <span><i data-lucide="map-pin" aria-hidden="true"></i><span>${escapeHtml(data.identity.location)}</span></span>
      </div>
      <button class="button button-primary print-button" type="button">${escapeHtml(data.contact.printButton)}</button>
      ${language === 'fr'
        ? '<button class="button pdf-button" type="button" data-language="en">CV en anglais</button>'
        : '<button class="button pdf-button" type="button" data-language="fr">CV en français</button>'}
    </section>
  </main>
  <footer>© ${escapeHtml(data.identity.name)}</footer>
`

createIcons({
  icons: {
    UserRound,
    BriefcaseBusiness,
    GraduationCap,
    Sparkles,
    HandHeart,
    Languages,
    BadgeCheck,
    Mail,
    Phone,
    Network,
    MapPin
  }
})

const portrait = document.querySelector('#portrait')
if (portrait && data.identity.photo) {
  portrait.src = data.identity.photo
  portrait.alt = `Photo de ${data.identity.name}`
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 50,
  disable: () => reduceMotion.matches
})
if (!reduceMotion.matches) {
  gsap.from('.hero-inner h1', { opacity: 0, y: 24, duration: 0.7, delay: 0.15 })
  gsap.from('.hero-age, .hero-highlights, .portrait', { opacity: 0, y: 18, duration: 0.55, stagger: 0.1, delay: 0.35 })

  gsap.utils.toArray('.section-heading').forEach((heading) => {
    gsap.fromTo(heading, {
      autoAlpha: 0,
      y: 22
    }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.55,
      ease: 'power2.out',
      immediateRender: false,
      clearProps: 'opacity,visibility,transform',
      scrollTrigger: { trigger: heading, start: 'top 88%', once: true }
    })
  })

  gsap.set('.skill-fill', { scaleX: 0 })
  gsap.to('.skill-fill', {
    scaleX: 1,
    duration: 0.65,
    ease: 'power2.out',
    stagger: 0.06,
    immediateRender: false,
    scrollTrigger: { trigger: '#competences', start: 'top 78%', once: true }
  })
  requestAnimationFrame(() => ScrollTrigger.refresh())
} else {
  gsap.set('.skill-fill', { scaleX: 1 })
}

const menuToggle = document.querySelector('.menu-toggle')
const nav = document.querySelector('.main-nav')
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!open))
  nav.classList.toggle('is-open', !open)
})
document.querySelectorAll('.nav-link').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false')
  nav.classList.remove('is-open')
}))
document.querySelector('.print-button').addEventListener('click', () => window.print())
document.querySelectorAll('[data-language]').forEach((button) => button.addEventListener('click', () => {
  localStorage.setItem('cv-language', button.dataset.language)
  location.reload()
}))
document.querySelectorAll('.language-switch button').forEach((button) => {
  if (button.dataset.language === language) button.classList.add('active')
})

const sections = [...document.querySelectorAll('main section[id]')]
const navLinks = [...document.querySelectorAll('.nav-link')]
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('active', link.hash === `#${entry.target.id}`))
  })
}, { rootMargin: '-35% 0px -55%', threshold: 0 })
sections.forEach((section) => observer.observe(section))
