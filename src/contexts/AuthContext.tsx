import React, {createContext, useState, useEffect, useContext, Children } from "react";
import { supabase } from "../services/supabaseClient";

const AuthContext = createContext({});

export const AuthProvider = ({ children })=>{
    const [usuario, setUsuario] = useState(null);
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true)


    async function fetchProfile(userId:any) {
        try{
            const {data,error} =  await supabase
            .from('tb_usuarios')
            .select('*, tb_unidade(nome)')
            .eq('user_id',userId)
            .single()

            if(error) throw error;
            setUsuario(data);

        }
        catch(error:any){
            console.log('Erro ao carregar perfil:', error.message)
        }
        finally{
            setLoading(false)
        }
        
    }

    useEffect(()=>{
        supabase.auth.getSession().then(({data:{session}})=>{
            setSession(session);
            if(session) fetchProfile(session.user.id);
            else setLoading(false);
        })
 
    const {data:authListener} = supabase.auth.onAuthStateChange(async (event, session)=>{
        if(session){
            await fetchProfile(session.user.id)
        }else{
            setUsuario(null);
            setLoading(false);

        }
    });
    return ()=>authListener.subscription.unsubscribe()
   },[])
   return (
       <AuthContext.Provider value={{ session, usuario, loading, signOut: () => supabase.auth.signOut() }}>
         {children}
       </AuthContext.Provider>
     );
}

// Hook personalizado para facilitar o uso
export const useAuth = () => useContext(AuthContext);