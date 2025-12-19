import axios, { AxiosInstance } from "axios";
export class MarketPlaceApiClient {

 private instance : AxiosInstance ;
 private isRefreshing = false;

 // 1. CRIAR/CONFIGURAR O MEU AXIOS (uma vez só, no constructor):
 constructor() {
    this.instance = axios.create({
        baseURL: ''
    });
 }

 // 2. RETORNA A INSTÂNCIA DO AXIOS JÁ CONFIGURADA
 // Com o axios configurado, o getInstance retorna os métodos (.get, .post, etc)
 // Por isso você consegue acessar os métodos com o ponto: marketPlaceApiClient.get()
 getInstance() {
    return this.instance;
 }

}

// 3. EXPORTANDO A INSTÂNCIA PRONTA:
// - new MarketPlaceApiClient() → executa o constructor UMA VEZ (cria a config do axios)
// - .getInstance() → retorna a instância já configurada
// - marketPlaceApiClient agora tem acesso aos métodos .get(), .post(), etc
// IMPORTANTE: O constructor só roda UMA VEZ aqui, não toda vez que você usa o marketPlaceApiClient
export const marketPlaceApiClient = new MarketPlaceApiClient().getInstance();





