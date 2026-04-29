import { supabase } from "../supabaseClient"

export function crud(table: string){
    // Conectar Supabase
    // Definir as fuções que vão realizar o crud : GET, POST, READ, DELETE
    // 
    return{
        create:(data: any)=>{
            supabase.from(table).insert([data])
        },
        read: ()=>{
            supabase.from(table).select('*')
        },
        update:(id:number, data:any)=>{
            supabase.from(table).update(data).eq('id',id)
        },
        delete:(id:number)=>{
            supabase.from(table).delete().eq('id',id)
        } 
    }
}