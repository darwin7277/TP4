<template>
<header>
    <h2>
        <RouterLink to="/">Ludothèque</RouterLink>
    </h2>

    <nav>
    <RouterLink to="/">Catalogue</RouterLink>

    <template v-if="authStore.isAuthenticated">
        <RouterLink to="/emprunts">Mes emprunts</RouterLink>
        <RouterLink to="/profil">Profil</RouterLink>

        <span v-if="authStore.user">
            <img
                v-if="authStore.user.avatar"
                :src="authStore.user.avatar"
                alt="Avatar"
                width="40"
            />

            {{ authStore.user.username }}

            <span v-if="authStore.user.is_admin">
                (Administrateur)
            </span>
        </span>

        <button type="button" @click="seDeconnecter">
            Déconnexion
        </button>
    </template>

    <template v-else>
        <RouterLink to="/connexion">Connexion</RouterLink>
        <RouterLink to="/inscription">Inscription</RouterLink>
    </template>
</nav>
</header>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router'

import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const seDeconnecter = () => {
    authStore.deconnexion()
    router.push('/connexion')
}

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
