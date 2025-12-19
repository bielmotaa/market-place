import { useMutation } from "@tanstack/react-query";
import * as authService from '../../services/auths.service';
import { RegisterHttpParams } from "../../services/interfeces/http/register";

export const useRegisterMutation = () => {
   const mutation = useMutation({
    mutationFn:
    (userData: RegisterHttpParams) => //o que a mutation recebe como parametro
         authService.register(userData), // o que a mutation envia como rsposta para o metodo que acesso
    onSuccess: (data) => {
        //caso de sucesso o que a mutation faz
        //ele retorna um data, que é justamente o retorno que o metodo que acesso na mutation retorna
        console.log(data);
    },
    onError: (error) => {
        //caso de erro o que a mutation faz
        console.error(error);
    },
        })
    return mutation;
}