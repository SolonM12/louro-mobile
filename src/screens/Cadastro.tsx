//imports
import { useState, useEffect} from 'react'
import { View, Text, TextInput, StyleSheet, TouchableOpacity
 } from 'react-native'
 import { supabase } from '../services/supabaseClient'
import { Dropdown } from 'react-native-element-dropdown'
// Abaixo importo o objeto de crud:
import { crud } from '../services/Crud/crud'
// função Cadastrar do supabaseAuth
import cadastrarUsuario from '../services/auth/cadastrar'
import { ErrorBalloon } from '../components/ErrorBalloon'


export  default function Cadastro (){

  
  // Vatiáveis de Estado
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [unidade, setUnidade] = useState('')
  const [confirmacaoSenha, setConfirmacaoSenha] = useState('')
  const [erro,setErro] = useState('')
  const [unidadeData,setUnidadeData] = useState({})
  
  // CORREÇÃO: useEffect para limpar erro e buscar dados iniciais
  useEffect(() => {
    if (erro) {
      const timer = setTimeout(() => setErro(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [erro]);

  const opcoesUnidade =[
    {label:'Belo Jardim', value:'belo jardim'},
    {label:'Recife', value:'recife'}
  ]
  
  // Funções
  // const cadComplementoUsuario = crud('tb_usuarios').create

  const handleCadastro = async ()=>{
    if(senha !== confirmacaoSenha){
      setErro('As senhas devem coincidir')
    }
    else if(senha.length < 8){
      setErro('A senha deve ter mais que 8 caracteres.')
    }
    else{
      
 // ... dentro do else do handleCadastro
try {
  // 1. Busca ID da unidade (isso está correto)
  const { data: unidadeData, error: unidadeError } = await crud('tb_unidade').selectEspecifico('id_unidade', 'nome', unidade);
  if (unidadeError) return setErro('Erro ao buscar a unidade');
  
  const id_unidade = unidadeData?.[0]?.id_unidade;

  // 2. Cadastra o usuário no Auth
  const { data: userData, error: authError } = await cadastrarUsuario(email, senha);
  
  if (authError || !userData?.user) {
    setErro(authError?.message || 'Erro na criação de usuário');
    return;
  }

  // 3. O PULO DO GATO: Use o ID que veio do userData diretamente
  const idDoUsuarioRecemCriado = userData.user.id; 

  const dadosParaSalvar = {
    user_id: idDoUsuarioRecemCriado, // Vincula ao UUID do Auth
    nome: nome,
    id_unidade: id_unidade,
  };

  // 4. Use UPSERT (insere se não existe, atualiza se existir)
  // Isso é mais seguro que o update nesse fluxo
  const { error: dbError } = await supabase
    .from('tb_usuarios')
    .upsert(dadosParaSalvar, { onConflict: 'user_id' });

  if (dbError) {
    console.error('Erro ao salvar dados complementares:', dbError.message);
    setErro('Usuário criado, mas perfil não atualizado.');
  } else {
    console.log('Sucesso! Usuário e Perfil criados.');
  }

} catch (err) {
  console.log('Erro encontrado:', err);
  setErro('Erro inesperado');
}
      }
}
  // const pegarUnidade = async  ()=>{
  //   const unidade = await crud('tb_unidade').read()
  //   console.log(unidade)
  // }
  // pegarUnidade()

  return ( 
    <View style={styles.main}>
      <View style={styles.container}>
        <Text> 
        Nome
        </Text>
        <TextInput style={styles.input} onChangeText={(Text)=>setNome(Text)}>
        </TextInput >
        <Text>
        Email
        </Text>
        <TextInput style={styles.input} onChangeText={(Text)=>setEmail(Text)}>

        </TextInput >
        <Text>
        Senha
        </Text>
        <TextInput style={styles.input} onChangeText={(Text)=>setSenha(Text)}></TextInput>
        <Text>Confirmar Senha</Text>
        <TextInput style={styles.input} onChangeText={(Text)=> setConfirmacaoSenha(Text)}></TextInput>
        <Text>Unidade</Text>
        <View style={styles.input}>
          <Dropdown data={opcoesUnidade}
          labelField="label"
          valueField="value"
          placeholder="Selecione sua unidade "
          value={unidade}
          onChange={item => setUnidade(item.value)}/>
        </View>
        {erro !== '' &&<ErrorBalloon errorMessage={erro}/>}
      </View>
          <TouchableOpacity style={styles.button}>
                  <Text style={styles.buttonText} onPress={handleCadastro}>Cadastrar</Text>
          </TouchableOpacity>
    </View>
  )}


const styles = StyleSheet.create({
      main:{
        width:'100%',
        height:'100%',
        alignItems:'center',
        justifyContent:'flex-start',
      }, 
      input:{
        borderWidth: 1.5,
        borderRadius:10,
        borderColor:'#0005',
        width:'100%',
        height:50,
        marginBottom:20,
        justifyContent:'center'
      },
      container:{
        // backgroundColor:'red',
        height:'65%',
        width:'90%',
        marginTop:70,
        alignItems:'flex-start',
        justifyContent:'center'
      },
      button:{
        width:150,
        height:50,
        backgroundColor:'#0e2e79',
        borderRadius:10,
        alignItems:'center',
        justifyContent:'center',
      },
      buttonText:{
        color:'white',
        fontSize:18,
      }
})