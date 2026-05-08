import { supabase } from "../supabaseClient"

async function cadastrarUsuario(email:string, password:string) {
    
    const { data, error } = await supabase.auth.signUp({
        email,
        password
    })

    if (error) {
    console.log("Erro:", error)
    return {data, error}
  }
  
  console.log("Usuário criado:", data)
  return {data, error}
}
export default cadastrarUsuario