<template>
    <main>
        <h1>Détails du jeu</h1>
        
        <p v-if="jeuxStore.isLoading"> Chargement du jeu...</p>
        <NotFoundView v-else-if="jeuxStore.jeuIntrouvable"/>

        <p v-else-if="jeuxStore.errorMessage">{{ jeuxStore.errorMessage }}</p>

        <div v-else-if="jeuxStore.jeuDetail">
            <h2>{{ jeuxStore.jeuDetail.titre }}</h2>

            <img :src="jeuxStore.jeuDetail.image" :alt="jeuxStore.jeuDetail.titre" width="200">

            <p>{{ jeuxStore.jeuDetail.description }}</p>

            <p>
                Éditeur: {{ jeuxStore.jeuDetail.editeur.nom }}
                Pays: {{ jeuxStore.jeuDetail.editeur.pays }}
            </p>

            <p>
                Joueurs : {{ jeuxStore.jeuDetail.joueurs_min }} à {{ jeuxStore.jeuDetail.joueurs_max }}
            </p>

            <p>
                Durée : {{ jeuxStore.jeuDetail.duree_minutes }} minutes
            </p>

            <p>
                Âge minimum : {{ jeuxStore.jeuDetail.age_minimum }} ans
            </p>

            <p>Catégories :</p>

            <ul>
                <li v-for="categorie in jeuxStore.jeuDetail.categories" :key="categorie._id">
                    {{ categorie.nom }}
                </li>
            </ul>

            <p>
                Exemplaires disponibles: 
                {{ jeuxStore.jeuDetail.exemplaires_disponibles }} sur {{ jeuxStore.jeuDetail.exemplaires_total }}
            </p>
        </div>
    </main>
</template>

<script setup>
import {useRoute} from 'vue-router'
import { useJeuxStore } from '../stores/jeux.js';
import { watch } from 'vue';
import NotFoundView from './NotFoundView.vue';

const route = useRoute()


const jeuxStore = useJeuxStore()

watch( () => route.params.id, 
      (id)=> {jeuxStore.loadJeuDetail(id)},
      {immediate: true})

</script>