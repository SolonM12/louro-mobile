import { supabase } from "../supabaseClient"



async function login(emailUsuario:string, senhaUsuario:string){

    const {data, error} = await supabase.auth.signInWithPassword(
        {email: emailUsuario,
        password: senhaUsuario}
    )
     if (error) {
    console.error('Erro ao fazer login:', error.message)
    return { error }}

    console.log('Usuário logado com sucesso:', data)
    return { data }
}
export default login