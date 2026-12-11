import { ref, computed } from 'vue'
import { jwtDecode } from 'jwt-decode'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', ()=>{
    const token = ref(localStorage.getItem('token'))
    const user = ref(null)
    const isLoading = ref(false)
    const errorMessage = ref('')
    const errors = ref({})
    const utilisateurSauvegarde = localStorage.getItem('user')

    if(utilisateurSauvegarde){
        try{
            user.value = JSON.parse(utilisateurSauvegarde)
        }
        catch{
            localStorage.removeItem('user')
            localStorage.removeItem('token')
            token.value = null
        }
    }

    const tokenDecode = computed(() => {
        if (!token.value) {
            return null
        }

        try {
            return jwtDecode(token.value)
        } catch {
            return null
        }
    })

    const verifierSession = () => {
        const expiration = tokenDecode.value?.exp

        if (typeof expiration !== 'number') {
            return false
        }

        return Date.now() < expiration * 1000
    }

    const isAuthenticated = computed(() => verifierSession())

    const connexion = async (email, password)=>{
        isLoading.value = true
        errorMessage.value = ''
        errors.value = {}

          try{
        const res = await fetch(
            `${import.meta.env.VITE_API_URL}/auth/connexion`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password
                })
            }
        )

        const data = await res.json()

        if(!res.ok){
            errors.value = data.errors || {}
            throw new Error(data.message || 'Connexion impossible')
        }

        token.value = data.token 
        user.value = data.user
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(user.value))
        return true
    }
    catch(err){
        errorMessage.value = err.message
        return false
    }
    finally{
        isLoading.value = false
    }
    }

    const deconnexion = ()=>{
        token.value = null
        user.value = null
        errorMessage.value = ''
        errors.value = {}

        localStorage.removeItem('token')
        localStorage.removeItem('user')
    }

    const inscription = async (formulaire)=>{
        isLoading.value = true
        errorMessage.value = ''
        errors.value = {}

        try{
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/auth/inscription`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formulaire)
                }
            )

            const data = await res.json()

            if(!res.ok){
                errors.value = data.errors 
                throw new Error(data.message || 'Inscription impossible')
            }

            token.value = data.token
            user.value = data.user

            localStorage.setItem('token', token.value)
            localStorage.setItem('user', JSON.stringify(user.value))

            return true
        }
        catch(err){
            errorMessage.value = err.message
            return false
        } 
        finally{
            isLoading.value = false
        }
    }

    return {
        token,
        deconnexion,
        user,
        isLoading,
        errorMessage,
        errors,
        connexion,
        inscription,
        verifierSession,
        isAuthenticated,
    }

  
}
)