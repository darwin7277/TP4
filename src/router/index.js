import { createRouter, createWebHistory } from "vue-router";
import CatalogueView from "@/views/CatalogueView.vue";
import ConnexionView from "@/views/ConnexionView.vue";
import InscriptionView from "@/views/InscriptionView.vue";
import EmpruntsView from "@/views/EmpruntsView.vue";
import ProfilView from "@/views/ProfilView.vue";
import JeuDetailView from '../views/JeuDetailView.vue';
import NotFoundView from '../views/NotFoundView.vue'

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
      component: EmpruntsView
    },
    {
      path: '/profil',
      name: 'profil',
      component: ProfilView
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


export default router