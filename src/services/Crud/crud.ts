import { supabase } from "../supabaseClient"

export function crud(table: string){
    // Conectar Supabase
    // Definir as fuções que vão realizar o crud : GET, POST, READ, DELETE
    // 
    return{
        create: async (data: any)=>{
            const {data: res, error} = await supabase
            .from(table)
            .insert([data])
            return {data:res, error}
        },
        read: async ()=>{
            const {data,error} = await supabase.from(table).select('*')
            return {data, error}
        },
        update: async (colunaDoID:string ,id:any, data:any)=>{
            const {data: res, error} = await supabase.from(table).update(data).eq(colunaDoID,id)
            return {data,error}
        },
        delete: async (colunaDoID:string ,id:any)=>{
            const {data, error} = await
            supabase.from(table).delete().eq(colunaDoID,id)
            return {data, error}
        },
        selectEspecifico: async (coluna:string, parametro:string, filtro:string)=>{
            const {data, error} = await supabase.from(table).select(coluna).eq(parametro,filtro)
            return {data,error}
        }
    }
}