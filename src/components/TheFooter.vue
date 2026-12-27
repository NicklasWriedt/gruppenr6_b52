<script setup>
import { RouterLink } from 'vue-router'
import logo from '../assets/images/logo-hvid.svg'
import facebook from '../assets/images/facebook.svg'
import youtube from '../assets/images/youtube.svg'
import instagram from '../assets/images/instagram.svg'
import tiktok from '../assets/images/tiktok.svg'

// Nyttige links, der vises i footeren
const footerLinks = [
  { name: 'Holdoversigt', path: '/holdoversigt' },
  { name: 'Ind- og udmeldelse', path: '/ind-og-udmeldelse' },
  { name: 'Klubben', path: '/klubben' },
  { name: 'FAQ', path: '/faq' },
]
// Data til klubbens sociale medier
const socialLinks = [
  { name: 'Facebook', icon: facebook },
  { name: 'YouTube', icon: youtube },
  { name: 'Instagram', icon: instagram },
  { name: 'TikTok', icon: tiktok },
]
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-content grid">
        <!-- Klubbens logo -->
        <RouterLink to="/" class="footer-logo">
          <img :src="logo" alt="B52/Aalborg Fodbold Club" />
        </RouterLink>

        <!-- Klubbens kontaktinformation -->
        <section class="footer-contact">
          <h3>Kontakt</h3>

          <address>
            Scoresbysundvej 5<br />
            9210 Aalborg SØ
          </address>

          <a href="mailto:redaktion@b52.dk"> redaktion@b52.dk </a>
        </section>

        <!-- Navigation til relevante undersider -->
        <nav class="footer-links" aria-label="Nyttige links">
          <h3>Nyttige links</h3>

          <RouterLink v-for="link in footerLinks" :key="link.path" :to="link.path">
            {{ link.name }}
          </RouterLink>
        </nav>
        <!-- Klubbens sociale medier -->
        <section class="footer-socials">
          <h3>Følg os</h3>

          <div class="social-icons">
            <img
              v-for="social in socialLinks"
              :key="social.name"
              :src="social.icon"
              :alt="social.name"
            />
          </div>
        </section>
      </div>

      <!-- Copyright -->
      <div class="footer-bottom">
        <p>© 2027 B52 / Aalborg Fodbold Club</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Footerens baggrund og grundlæggende styling */
.site-footer {
  background-color: var(--marineblaa);
  color: var(--hvid);
  padding-block: 24px;
}

/* Afstand mellem footerens sektioner */
.footer-content {
  row-gap: 24px;
}

/* Logo fylder alle fire kolonner på mobil */
.footer-logo {
  grid-column: span 4;
  justify-self: center;
}

.footer-logo img {
  display: block;
  width: 96px;
}

/* Kontakt og nyttige links fylder to kolonner hver */
.footer-contact,
.footer-links {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* Overskrifter i footeren */
.site-footer h3 {
  font-size: 1rem;
}

/* Fjerner automatisk kursiv fra address-elementet */
.footer-contact address {
  font-style: normal;
}

/* Fælles styling af links */
.site-footer a {
  color: var(--hvid);
}

/* Fjerner understregning fra navigationslinks */
.footer-links a {
  text-decoration: none;
}

/* Sociale medier fylder hele bredden */
.footer-socials {
  grid-column: span 4;
}

/* Overskriften skjules på mobil */
.footer-socials h3 {
  display: none;
}

/* Placerer ikonerne vandret og centreret */
.social-icons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
}

.social-icons img {
  width: 20px;
  height: 20px;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

/* Copyright nederst i footeren */
.footer-bottom {
  margin-top: 24px;
  text-align: center;
  font-size: 0.75rem;
}

/* Footer på desktop */
@media screen and (min-width: 1024px) {
  /* Mere luft omkring footerens indhold */
  .site-footer {
    padding-block: 48px;
  }

  /* Hver sektion fylder tre af de tolv kolonner */
  .footer-logo,
  .footer-contact,
  .footer-links,
  .footer-socials {
    grid-column: span 3;
  }

  /* Placerer logoet til venstre */
  .footer-logo {
    justify-self: start;
  }

  .footer-logo img {
    width: 160px;
  }

  /* Viser overskriften på desktop */
  .footer-socials h3 {
    display: block;
  }

  /* Centrerer sektionen med sociale medier */
  .footer-socials {
    text-align: center;
    justify-self: end;
  }

  /* Sociale ikoner placeres lodret på desktop */
  .social-icons {
    flex-direction: column;
    gap: 16px;
    margin-top: 12px;
  }

  /* Skillelinje og copyright */
  .footer-bottom {
    margin-top: 40px;
    padding-top: 16px;
    border-top: 1px solid var(--klubblaa);
  }
}
</style>
