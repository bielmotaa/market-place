import { Stack } from "expo-router"
import '../styles/global.css'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

// queryClient É a instância que armazena o cache de dados, configurações e lógica de requisições.
// QueryClientProvider: É o provedor de contexto que torna o queryClient acessível a qualquer componente filho que queira usar useQuery, useMutation, etc.
// <QueryClientProvider>, você garante que todas as rotas e telas definidas pelo expo-router terão acesso ao TanStack Query.

const queryClient = new QueryClient();

// olha que interessante aqui: as stack elas nao definem as rotas em si,
// sao usadas para Configurar header, título, opções etc.
// essa ordem de stack.screen nao defini as primeiras rotas a serem mostradas
// tanto que eu poderia tirar esses Stack.Screen e deixar apenas o Stack,
// quem define qual rota será mostrada é no arquivo index com o Redirect\
// o redirect define a rota inicial do app


export default function RootLayout() {
    return (
    <QueryClientProvider client={queryClient}>
        <Stack>
         <Stack.Screen name="login" />
         <Stack.Screen name="register" />
         <Stack.Screen name="(private)" />
        </Stack>
    </QueryClientProvider>
    )
}