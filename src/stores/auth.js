import {ref} from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', ()=>{
    const token = ref(null)
    const user = ref(null)
    const isLoading = ref(false)
    const errorMessage = ref('')
    const errors = ref({})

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
            errors.vlue = data.errors || {}
            throw new Error(data.message || 'Connexion impossible')
        }

        token.value = data.token 
        user.value = data.user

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
        user,
        isLoading,
        errorMessage,
        errors,
        connexion
    }

  
}
)