<template>
    <li class="jeu">
        <h2>
            <RouterLink :to="{name: 'jeu-detail', params: {id: jeu._id}}">{{ jeu.titre }}</RouterLink>
        </h2>

        <img :src="jeu.image" :alt="jeu.titre"/>

        <p>Éditeur : {{ jeu.editeur.nom }}</p>

        <p> Joueurs : {{ jeu.joueurs_min }} à {{ jeu.joueurs_max }}</p>

        <p>Durée : {{ jeu.duree_minutes }} minutes</p>

        <p>Âge minimum : {{ jeu.age_minimum }} ans</p>

        <p>Catégories :</p>

        <ul>
            <li v-for="categorie in jeu.categories" :key="categorie._id">
                {{ categorie.nom }}
            </li>
        </ul>

        <p v-if="jeu.exemplaires_disponibles > 0">
            {{ jeu.exemplaires_disponibles }} exemplaires disponibles
        </p>

        <p v-else>Non disponible</p>
    </li>
</template>

<script setup>
import {RouterLink} from 'vue-router'

defineProps({
    jeu: {
        type: Object,
        required: true,
    }
})
</script>

<style scoped>
.jeu {
  list-style: none;
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 15px;
}

img {
  width: 150px;
  max-width: 100%;
  height: auto;
}
</style>