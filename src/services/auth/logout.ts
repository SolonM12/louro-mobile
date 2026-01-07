import { supabase } from "../supabaseClient"



const logout = async () => {
const { error } = await supabase.auth.signOut();

if (error) {
    console.error('Erro ao sair:', error);
    return;
}}
export default logout