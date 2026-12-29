import { createRouter, createWebHistory } from 'vue-router'
// Import af hjemmesidens undersider
import Forside from '../pages/Forside.vue'
import IndOgUdmeldelse from '../pages/IndOgUdmeldelse.vue'
import FAQ from '../pages/FAQ.vue'
import Holdoversigt from '../pages/Holdoversigt.vue'
import Holdside from '../pages/Holdside.vue'
import Arrangementer from '../pages/Arrangementer.vue'
import Klubben from '../pages/Klubben.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // Definerer hvilke komponenter der vises ved de forskellige URL'er
  routes: [
    {
      path: '/',
      name: 'forside',
      component: Forside,
    },
    {
      path: '/holdoversigt',
      name: 'holdoversigt',
      component: Holdoversigt,
    },
    {
      path: '/holdoversigt/:id',
      name: 'holdside',
      component: Holdside,
    },
    {
      path: '/klubben',
      name: 'klubben',
      component: Klubben,
    },
    {
      path: '/arrangementer',
      name: 'arrangementer',
      component: Arrangementer,
    },
    {
      path: '/ind-og-udmeldelse',
      name: 'ind-og-udmeldelse',
      component: IndOgUdmeldelse,
    },
    {
      path: '/faq',
      name: 'faq',
      component: FAQ,
    },
  ],
})

export default router
