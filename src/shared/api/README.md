# axios vs AxiosInstance

## axios (sem chaves)

É o objeto/função padrão do axios que você usa para fazer requisições.

**Exemplo:** `axios.get('/users')`, `axios.post('/login', data)`

Também usado para criar instâncias: `axios.create({ baseURL: '...' })`

---

## AxiosInstance (com chaves)

É **APENAS um tipo TypeScript**, não é um valor em runtime.

### PENSE ASSIM:

- Quando você escreve: `private instance: AxiosInstance`
- Você está dizendo: *"a variável 'instance' vai guardar uma instância do axios"*
- É como se fosse um **"molde"** ou **"receita"** que diz: *"essa variável só pode receber coisas do tipo AxiosInstance"*

### EXEMPLO PRÁTICO:

**SEM o tipo (TypeScript não sabe o que é):**
```typescript
private instance;  // ❌ TypeScript: "Que tipo é isso? Não sei quais métodos tem"
```

**COM o tipo AxiosInstance:**
```typescript
private instance: AxiosInstance;  // ✅ TypeScript: "Ah, é uma instância do axios! Tem .get(), .post(), etc"
```

Quando você faz: `this.instance = axios.create({...})`

O TypeScript verifica: *"axios.create() retorna uma AxiosInstance? Sim! Tudo certo ✅"*

---

## IMPORTANTE

**AxiosInstance NÃO existe quando o código roda (runtime)**, só existe na hora de escrever o código (compile time).

É como uma **"etiqueta"** que você coloca para o TypeScript entender melhor seu código.
