
<template>
    <main>
        <h1>Inscription</h1>

        <form @submit.prevent="creerCompte" novalidate>
            <div>
                <label for="username">Pseudo</label>
                <input
                    id="username"
                    v-model.trim="formulaire.username"
                    type="text"
                />
                <p v-if="authStore.errors.username" class="erreur">
                    {{ authStore.errors.username }}
                </p>
            </div>

            <div>
                <label for="first_name">Prénom</label>
                <input
                    id="first_name"
                    v-model.trim="formulaire.first_name"
                    type="text"
                />
                <p v-if="authStore.errors.first_name" class="erreur">
                    {{ authStore.errors.first_name }}
                </p>
            </div>

            <div>
                <label for="last_name">Nom</label>
                <input
                    id="last_name"
                    v-model.trim="formulaire.last_name"
                    type="text"
                />
                <p v-if="authStore.errors.last_name" class="erreur">
                    {{ authStore.errors.last_name }}
                </p>
            </div>

            <div>
                <label for="email">Courriel</label>
                <input
                    id="email"
                    v-model.trim="formulaire.email"
                    type="email"
                />
                <p v-if="authStore.errors.email" class="erreur">
                    {{ authStore.errors.email }}
                </p>
            </div>

            <div>
                <label for="password">Mot de passe</label>
                <input
                    id="password"
                    v-model="formulaire.password"
                    type="password"
                />
                <p v-if="authStore.errors.password" class="erreur">
                    {{ authStore.errors.password }}
                </p>
            </div>

            <div>
                <label for="password_confirmation">
                    Confirmer le mot de passe
                </label>
                <input
                    id="password_confirmation"
                    v-model="formulaire.password_confirmation"
                    type="password"
                />
                <p
                    v-if="authStore.errors.password_confirmation"
                    class="erreur"
                >
                    {{ authStore.errors.password_confirmation }}
                </p>
            </div>

            <p v-if="authStore.errorMessage" class="erreur" role="alert">
                {{ authStore.errorMessage }}
            </p>

            <button type="submit">
                {{ authStore.isLoading ? 'Création...' : 'Créer mon compte' }}
            </button>
        </form>
    </main>
</template>

<script setup>
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    import { useAuthStore } from '../stores/auth';

    const authStore = useAuthStore()
    const router = useRouter()

    const formulaire = ref({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        password_confirmation: ''
    })

    const creerCompte = async() =>{
        const succes = await authStore.inscription(formulaire.value)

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