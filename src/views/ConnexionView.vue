<template>
    <h1>Connexion</h1>

    <form @submit.prevent="seConnecter" novalidate>
        <div>
            <label for="email">Courriel</label>

            <input type="email" id="email" v-model="email">
            <p v-if="authStore.errors.email" class="erreur"> {{ authStore.errors.email }}</p>
        </div>

        <div>
            <label for="mdp">Mot de passe</label>

            <input type="password" id="password" v-model="password">

            <p v-if="authStore.errors.password" class="erreur"> {{ authStore.errors.password }}</p>
        </div>

         <p v-if="authStore.errorMessage" class="erreur">
                {{ authStore.errorMessage }}
            </p>

            <button type="submit">
                {{ authStore.isLoading ? 'Connexion...' : 'Se connecter' }}
            </button>
    </form>
</template>

<script setup>
import {ref} from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth';

const email = ref('')
const password = ref('')
const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const seConnecter = async()=>{
        const succes = await authStore.connexion(
            email.value,
            password.value
        )

        if(succes){
            router.push('/')
        }
    }

</script>

<style scoped>
label {
    display: block;
    margin-top: 15px;
}

input {
    padding: 8px;
}

button {
    margin-top: 15px;
    padding: 8px;
}

.erreur {
    color: #b00020;
}
</style>