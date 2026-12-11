import { createRouter, createWebHistory } from "vue-router";
import CatalogueView from "@/views/CatalogueView.vue";
import ConnexionView from "@/views/ConnexionView.vue";
import InscriptionView from "@/views/InscriptionView.vue";
import EmpruntsView from "@/views/EmpruntsView.vue";
import ProfilView from "@/views/ProfilView.vue";
import JeuDetailView from '../views/JeuDetailView.vue';
import NotFoundView from '../views/NotFoundView.vue'
import { useAuthStore } from '../stores/auth.js';


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'catalogue',
      component: CatalogueView,
    },
    {
      path: '/connexion',
      name: 'connexion',
      component: ConnexionView
    },
    {
      path: '/inscription',
      name: 'inscription',
      component: InscriptionView
    },
    {
      path: '/emprunts',
      name: 'emprunts',
      component: EmpruntsView,
      meta: {requiresAuth: true}
    },
    {
      path: '/profil',
      name: 'profil',
      component: ProfilView,
      meta: {requiresAuth: true}
    },
    {
      path: '/jeux/:id',
      name: 'jeu-detail',
      component: JeuDetailView
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView
    }

  ]
})


router.beforeEach((to) => {
    const authStore = useAuthStore()
    const sessionValide = authStore.verifierSession()

    if (authStore.token && !sessionValide) {
        authStore.deconnexion()
    }

    if (to.meta.requiresAuth && !sessionValide) {
        return {
            name: 'connexion',
            query: { redirect: to.fullPath },
        }
    }

})



export default router