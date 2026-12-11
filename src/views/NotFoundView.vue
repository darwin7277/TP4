<template>
    <div>
        <h1>Page introuvable</h1>
        <p>La page ou le jeu demandé n'existe pas</p>

        <RouterLink to="/">Retour au catalogue</RouterLink>
    </div>
</template>

<script setup>
import {RouterLink} from 'vue-router'
</script>