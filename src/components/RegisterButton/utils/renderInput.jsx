import CardMec from '../../../screens/OsData/components/CardMec'
import { EnsEleInput } from '../components/EnsEleInput'

export const renderInput = (Props, fechar) => {

    switch(Props){
            case 'InspVisual':
                    return(
    <></>
                    )
            case 'EnElIni':

                return (
                           <EnsEleInput fechar={fechar}/>
                )
            case 'EnMec':
                return(
                    <></>
                )
            case 'Rel':
                return(
                    <></>
                )
            case 'Orc':
                return(
                    <></>
                )
            case 'Compras':
                return(
                    <></>
                )
            case 'RelBob':
                return(
                    <></>
                )
            case 'RelMont':
                return(
                    <></>
                )
            case 'EnElFin':
                return(
                    <>
                    <EnsEleInput fechar={fechar}/>
                    </>
                )
            case 'RelPin':
                return(
                    <></>
                )
            default:
                return <CardMec/>
    }
    
}