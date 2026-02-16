import { Text } from "react-native"
import Foto from "../components/Foto"
import { CardMegometro } from "../components/CardMegometro"
import { CardMilliohm } from "../components/CardMilliohm"
import CardMec from '../components/CardMec'
import { TableOrcamento } from "../components/TableOrcamento"
import { CardPintura } from "../components/CardPintura"

export default function renderComponents(tipo, lista){
    switch(tipo){
        case 'InspVisual':
        return  <Foto/>
        case 'EnElIni':
            return (
                <>
                    <CardMegometro/>
                    <CardMilliohm/>
                    <CardMegometro/>
                    <CardMilliohm/>
                </>
            )
        case 'EnMec':
            return(
                <>
                    <CardMec/>
                </>
            )
        case 'Rel':
            return(
                <>
                    
                </>
            )
        case 'Orc':
            return(
                <>
                    <TableOrcamento Lista={lista}/>
                </>
            )
        case 'Compras':
            return(
                <>

                </>
            )
        case 'RelBob':
            return(
                <>

                </>
            )
        case 'RelMont':
            return(
                <>

                </>
            )
        case 'EnElFin':
            return(
                <>
                    <CardMegometro/>
                    <CardMilliohm/>
                </>
            )
        case 'RelPin':
            return(
                <>
                    <CardPintura/>
                </>
            )
        default:
            return <Text>Página em construção</Text>
    }
}