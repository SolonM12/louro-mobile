import CardMec from '../../../screens/OsData/components/CardMec'
import { EnsEleInput } from '../components/EnsEleInput'
import { OrcaInput } from '../components/OrcaInput'
import { MecInput } from '../components/MecInput'
import { PintInput } from '../components/PintInput'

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
                    <MecInput/>
                )
            case 'Rel':
                return(
                    <></>
                )
            case 'Orc':
                return(
                    <OrcaInput/>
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
                    <MecInput/>
                )
            case 'EnElFin':
                return(
                    <>
                    <EnsEleInput fechar={fechar}/>
                    </>
                )
            case 'RelPin':
                return(
                    <PintInput/>
                )
            default:
                return <CardMec/>
    }
    
}