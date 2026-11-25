<template>
<header>
    <h2>
        <RouterLink to="/">Ludothèque</RouterLink>
    </h2>

    <nav>
        <RouterLink to="/">Catalogue</RouterLink>
        <RouterLink to="/emprunts">Emprunts</RouterLink>
        <RouterLink to="/inscription">Inscriptions</RouterLink>
        <RouterLink to="/connexion">Connexion</RouterLink>
        <RouterLink to="/profil">Profil</RouterLink>
    </nav>
</header>
</template>

<script>
import { RouterLink } from 'vue-router';
</script>

<style scoped>
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

header {
  margin-bottom: 25px;
}
</style>
