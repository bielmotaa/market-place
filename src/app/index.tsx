import { Redirect } from "expo-router";
 
// essa é a primeira tela que o usuário verá ao 
// abrir o app
// logo ele será redirecionado para a tela que o Redirect 
// aponta/>
export default function App() {
    const userData =null

    if (userData) {
        //aqui ele redireciona para as tela privada
        //isso define tambem a rota inicial da pasta (private)
        return <Redirect href="/(private)/home" />
    }

    //aqui ele redireciona para a tela de login (as publicas)
    return <Redirect href="/login" />                                         
}