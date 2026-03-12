import { CameraView, useCameraPermissions } from "expo-camera";
import { View, Button, Text , StyleSheet, Image, TextInput, TouchableOpacity} from "react-native";
import { useRef, useState } from "react";
import { RegisterButton } from "../RegisterButton";


export const CameraComponent = ({isActive}) => {

    const [permission, requestPermission] = useCameraPermissions()
    const [uri, setUri] = useState<string|null>(null      )
    const cameraRef = useRef(null)

    const salvar= ()=>{
        console.log('foto salva')
}
    const takePicture = async ()=>{
        const photo = await cameraRef.current?.takePictureAsync();
        if(photo?.uri) setUri(photo.uri)
        console.log(photo)
    }

    if(!permission) return null;

    if(!permission.granted){
        return(
        <View style={styles.permissao}>
            <Text>Ative as permissões de câmera no seu dispositivo.</Text>
            <Button title="Permitir" onPress={requestPermission}/>
        </View>
        )
    }
//  , minHeigth:500, 
    const renderPicture = (uri:string)=>{
        return(
        <View style={{justifyContent:'center', width:'90%', margin:'auto'}}>
            <Image source={{uri}} style={{height:440, backgroundColor:'blue', }}/>
            <TextInput
            multiline
            textAlignVertical="top"
            style={{backgroundColor:'red', height:200,borderRadius:10, marginTop:5 }}
            />
            <View style={{width:'100%', alignItems:'center'}}>
            <RegisterButton Props={'Salvar'} abrir={salvar}/>
            </View>
        </View>)
    }
    const renderCamera = ()=>{
        return(
        <View style={{flex:1, backgroundColor:'red'}}>
            <CameraView ref={cameraRef} style={{height:'100%'}} facing="back" active={isActive}/>
            <View style={{height:150,width:'100%', position:'absolute', bottom:50, backgroundColor:'#3c3c3cbe', alignItems:'center', justifyContent:'center'}}>
                <TouchableOpacity onPress={takePicture} style={{width:80, height:80, backgroundColor:'#fff', borderRadius:40}}>

                </TouchableOpacity>
            </View>
            <View style={{height:50,width:'100%', position:'absolute', top:30, backgroundColor:'#3c3c3cbe',flexDirection:'row', alignItems:'center', justifyContent:'space-around'}}>
                <TouchableOpacity style={{width:30, height:30, backgroundColor:'#fff', borderRadius:40}}>

                </TouchableOpacity>
                <TouchableOpacity  style={{width:30, height:30, backgroundColor:'#fff', borderRadius:40}}>

                </TouchableOpacity>
                <TouchableOpacity  style={{width:30, height:30, backgroundColor:'#fff', borderRadius:40}}>

                </TouchableOpacity>
            </View>
        </View>)
    }
    return (
        <>
         {uri? renderPicture(uri) : renderCamera()}
        </>
  )
}

const styles = StyleSheet.create({
    permissao:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})