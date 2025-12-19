import { FC } from "react";
import { View, Text } from "react-native";
import { RegisterViewModelUse } from "./register-view-model-use";

// COM ESSE MEU FC EU INFORMO QUE A CONST REGISTERVIEWUI RECEBE COMO PARAMETRO A
// FUNÇÃO REGISTERVIEWMODELUSE (OU SEJA SEUS RETURN DE REGISTERVIEWMODELUSE )
// ou seja, onde eu chamar esse meu view RegisterViewUI eu devo passar como parametro 
// a função RegisterViewModelUse --> 
   //---  const props = RegisterViewModelUse();  ---
   //---  return <RegisterViewUI {...props} />  ---

export const RegisterViewUI: FC<ReturnType<typeof RegisterViewModelUse>> = (
    {userDate, setUserDate} // aqui eu ja tenho acesso os retornos da função RegisterViewModelUse
) => {
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-2xl font-bold">Register View UI</Text>
            <Text>{userDate.name}</Text>
            <Text>{userDate.email}</Text>
            <Text>{userDate.password}</Text>
        </View>
    )
}