import { ref } from "vue";
import { defineStore } from "pinia";

export const useJeuxStore = defineStore('jeux', ()=>{
    const jeux = ref([])
    const jeuDetail = ref(null)
    const jeuIntrouvable = ref(false)
    const isLoading = ref(false)
    const errorMessage = ref('')

    const loadJeux = async()=>{
        isLoading.value = true
        errorMessage.value = ''
        
        try{
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/jeux`)
            const data = await res.json()

               if (!res.ok) {
                    throw new Error(data.message || `HTTP ${res.status}`)
                }

                jeux.value = data.donnees
        }

        catch(err){
            errorMessage.value = err.message
        }
        finally{
            isLoading.value = false
        }
    }

    const loadJeuDetail = async(id) =>{
        isLoading.value = true
        errorMessage.value = ''
        jeuDetail.value = null
        jeuIntrouvable.value = false

        try{
            const res = await fetch(

                `${import.meta.env.VITE_API_URL}/api/jeux/${id}`
            )

            const data = await res.json()

            if(res.status === 404){
                jeuIntrouvable.value = true
                return
            }

            if(!res.ok){
                throw new Error(data.message || `HTTP ${res.status}`)
            }

            jeuDetail.value = data.donnees ?? data
        }
        catch(err){
            errorMessage.value = err.message
        }
        finally{
            isLoading.value = false
        }
    }

     return {
            jeux,
            jeuDetail,
            jeuIntrouvable,
            isLoading,
            errorMessage,
            loadJeux,
            loadJeuDetail
        }
})