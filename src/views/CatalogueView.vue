<template>
    <main>
        <h1> Catalogue de jeux</h1>
        <p>Découvrez les jeux disponibles dans notre ludothèque</p>
    </main>

    <p v-if="jeuxStore.isLoading">Chargement des jeux</p>
    <p v-else-if="jeuxStore.errorMessage"> {{jeuxStore.errorMessage}} </p>
    
    <ul v-else>
        <li v-for="jeu in jeuxStore.jeux" :key="jeu._id">
            {{ jeu.titre }}
        </li>
    </ul>
</template>

<script setup>
import { onMounted } from 'vue';
import { useJeuxStore } from '@/stores/jeux';

const jeuxStore = useJeuxStore()

onMounted(()=>{
    jeuxStore.loadJeux()
})


</script>
