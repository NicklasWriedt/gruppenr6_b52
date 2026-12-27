<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import logo from '../assets/images/logo-hvid.svg'

// Tjekker om mobilmenuen er åben eller lukket
const menuOpen = ref(false)

// Åbner eller lukker mobilmenuen
function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

// Navigation til venstre for logoet på desktop
const venstreLinks = [
  { name: 'Forside', path: '/' },
  { name: 'Holdoversigt', path: '/holdoversigt' },
  { name: 'Klubben', path: '/klubben' },
]

// Navigation til højre for logoet på desktop
const hoejreLinks = [
  { name: 'Arrangementer', path: '/arrangementer' },
  { name: 'Ind- og udmeldelse', path: '/ind-og-udmeldelse' },
  { name: 'FAQ', path: '/faq' },
]

// Samler alle links til mobilmenuen
const mobileLinks = [...venstreLinks, ...hoejreLinks]
</script>

<template>
  <header class="site-header">
    <div class="container header-content">
      <!-- Genvej til FAQ på mobil -->
      <RouterLink to="/faq" class="mobile-faq" aria-label="Ofte stillede spørgsmål">
        <span class="material-symbols-outlined" aria-hidden="true"> help </span>
      </RouterLink>

      <!-- Navigation til venstre for logoet -->
      <nav class="desktop-nav venstre-nav" aria-label="Primær navigation">
        <RouterLink v-for="link in venstreLinks" :key="link.path" :to="link.path">
          {{ link.name }}
        </RouterLink>
      </nav>

      <!-- Logo fungerer også som link til forsiden -->
      <RouterLink to="/" class="header-logo">
        <img :src="logo" alt="B52/Aalborg Fodbold Club" />
      </RouterLink>

      <!-- Navigation til højre for logoet -->
      <nav class="desktop-nav hoejre-nav" aria-label="Yderligere navigation">
        <RouterLink v-for="link in hoejreLinks" :key="link.path" :to="link.path">
          {{ link.name }}
        </RouterLink>
      </nav>

      <!-- Knap til at åbne og lukke mobilmenuen -->
      <button
        class="mobile-menu-toggle"
        @click="toggleMenu"
        :aria-expanded="menuOpen"
        aria-controls="mobile-navigation"
        :aria-label="menuOpen ? 'Luk menu' : 'Åbn menu'"
      >
        <span class="material-symbols-outlined" aria-hidden="true">
          {{ menuOpen ? 'close' : 'menu' }}
        </span>
      </button>
    </div>

    <!-- Mobilnavigation vises kun, når menuen er åben -->
    <nav
      v-if="menuOpen"
      id="mobile-navigation"
      class="mobile-navigation"
      aria-label="Mobilnavigation"
    >
      <RouterLink
        v-for="link in mobileLinks"
        :key="link.path"
        :to="link.path"
        @click="menuOpen = false"
      >
        {{ link.name }}
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
/* Headerens baggrund og nederste kant */
.site-header {
  background-color: var(--marineblaa);
  border-bottom: 2px solid var(--klubblaa);
  position: relative;
  margin-bottom: 26px;
  z-index: 10;
}

/* Placerer FAQ, logo og menu i tre lige brede kolonner */
.header-content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  height: 80px;
}

/* Desktopnavigation skjules som standard (mobile first) */
.desktop-nav {
  display: none;
}

/* Centrerer logoet og placerer det foran vimplen */
.header-logo {
  justify-self: center;
  position: relative;
  z-index: 2;
  transform: translateY(16px);
}

.header-logo img {
  display: block;
  width: 72px;
}

/* Fælles styling af mobilheaderens ikoner */
.mobile-faq,
.mobile-menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: var(--hvid);
  background: none;
  border: none;
  text-decoration: none;
  cursor: pointer;
}

/* Placerer FAQ-ikonet til venstre */
.mobile-faq {
  justify-self: start;
}

/* Placerer menuikonet til højre */
.mobile-menu-toggle {
  justify-self: end;
}

/* Ikonernes visuelle størrelse */
.mobile-faq .material-symbols-outlined,
.mobile-menu-toggle .material-symbols-outlined {
  font-size: 28px;
}

/* Mobilmenu placeres under headeren og bag logoet */
.mobile-navigation {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background-color: var(--marineblaa);
  padding: 32px 16px 16px;
  z-index: 1;
}

/* Links vises lodret i mobilmenuen */
.mobile-navigation a {
  display: block;
  padding: 16px 0;
  color: var(--hvid);
  font-weight: var(--font-semibold);
  text-decoration: none;
  border-bottom: 1px solid var(--klubblaa);
}

/* Fjerner linjen under det sidste link */
.mobile-navigation a:last-child {
  border-bottom: none;
}

/* Vimpel under logoet */
.site-header::before,
.site-header::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 128px;
  height: 26px;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

/* Vimplens klubblå kant */
.site-header::before {
  top: 100%;
  background-color: var(--klubblaa);
}

/* Vimplens marineblå flade */
.site-header::after {
  top: calc(100% - 2px);
  background-color: var(--marineblaa);
}

/* Header på desktop */
@media screen and (min-width: 1024px) {
  /* Skjuler mobilens ikoner og dropdown-menu */
  .mobile-faq,
  .mobile-menu-toggle,
  .mobile-navigation {
    display: none;
  }

  /* Tre kolonner med logoet præcis i midten */
  .header-content {
    grid-template-columns: 1fr auto 1fr;
    column-gap: 24px;
    height: 100px;
  }

  /* Viser navigationslinks vandret med responsiv afstand */
  .desktop-nav {
    display: flex;
    align-items: center;
    gap: clamp(24px, 3vw, 48px);
  }

  /* Centrerer hver navigationsgruppe på sin side af logoet */
  .venstre-nav,
  .hoejre-nav {
    justify-content: center;
  }

  /* Styling af navigationslinks */
  .desktop-nav a {
    color: var(--hvid);
    text-decoration: none;
    white-space: nowrap;
  }

  /* Tilpasser logoets størrelse på desktop */
  .header-logo img {
    width: 100px;
  }

  /* Større vimpel på desktop */
  .site-header::before,
  .site-header::after {
    width: 220px;
    height: 40px;
  }

  /* Reserverer plads til vimplen */
  .site-header {
    margin-bottom: 40px;
  }
}
</style>
