import { View, Image, StyleSheet, TouchableOpacity, Text } from "react-native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Main from "./Main"
import { createDrawerNavigator , DrawerContentScrollView, DrawerItemList} from "@react-navigation/drawer"
import Tabs from "./Tabs"
import Cabecalho from "../../components/Cabecalho"
const Drawer = createDrawerNavigator()
// Este componente é importado pelo App.tsx
export default function Drawermenu() {
    return( 
  
             <Drawer.Navigator screenOptions={({ navigation }) => ({
              header:(props)=> <Cabecalho {...props} onPressMenu={()=>navigation.toggleDrawer()}/>,
              drawerPosition:'right'
             })}>
              {/*Aqui ele Serve o componente de navegação Tabs que alternara entre as telas o principais*/}
                <Drawer.Screen name="Home" component={Tabs} />
                <Drawer.Screen name="Profile" component={Tabs} />
                <Drawer.Screen name="Sobre" component={Tabs} />
             </Drawer.Navigator>
    )
}

const styles = StyleSheet.create({
    container: {
    flex: 1, // ocupa toda a tela ✅
  },
    cabecalho: {
    backgroundColor: '#0e2e79',
    paddingTop: 50,
    paddingBottom: 20,
    paddingLeft: 15,
  },
  image: {
    height: 60,
    width: 60,
  },
})