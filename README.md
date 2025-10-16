# 🧩 Desafio Técnico — Full Stack Sustentação (NextFit)

Este desafio avalia sua capacidade de atuar como **desenvolvedor full stack em um contexto de sustentação**, lidando com bugs, performance e investigações técnicas.

O projeto contém:
- 🧠 **Backend**: .NET 8 (C#) com arquitetura em camadas (API, Application, Domain, Infrastructure)
- 💻 **Frontend**: React (Vite)
- 🐘 **Banco de Dados**: PostgreSQL + seed com query lenta
- 🧪 **Testes**: xUnit (com um teste propositalmente quebrando)
- 🧰 **Docker Compose** para rodar tudo localmente

---

## ⚙️ Estrutura do Projeto

```
nextfit-sustentacao-tech-test/
├── backend-dotnet/
│   └── NextFit.SustentacaoChallenge.sln
│       ├── NextFit.Api/
│       ├── NextFit.Application/
│       ├── NextFit.Domain/
│       ├── NextFit.Infrastructure/
│       └── NextFit.Tests/
├── frontend-react/
├── database/
│   ├── seed_and_slow_query.sql
│   ├── solutions.sql
│   └── Dockerfile
├── docker-compose.yml
├── README.md
└── RELATORIO.md
```

---

## 🚀 Como Executar o Projeto

### 🪟 No Windows

1. **Instale o [Docker Desktop](https://www.docker.com/products/docker-desktop/)**  
   Certifique-se de que o Docker está rodando antes de prosseguir.

2. **Clone ou extraia o repositório**  
   ```bash
   git clone https://github.com/seuusuario/nextfit-sustentacao-tech-test.git
   cd nextfit-sustentacao-tech-test
   ```

3. **Suba todos os serviços**
   ```bash
   docker-compose up --build
   ```

4. **Acesse os serviços**
   - API: http://localhost:5000/swagger  
   - Frontend: http://localhost:5173  
   - pgAdmin: http://localhost:5050 (login: `admin@nextfit.com`, senha: `admin`)

5. **Finalizar**
   - Para parar tudo: `Ctrl + C`
   - Para remover containers:  
     ```bash
     docker-compose down
     ```

---

### 🐧 No Linux

1. **Instale o Docker e Docker Compose**
   ```bash
   sudo apt update
   sudo apt install docker.io docker-compose -y
   sudo systemctl enable docker --now
   ```

2. **Verifique se o Docker está ativo**
   ```bash
   docker --version
   docker-compose --version
   ```

3. **Suba os containers**
   ```bash
   sudo docker-compose up --build
   ```

4. **Acesse os serviços**
   - API: http://localhost:5000/swagger  
   - Frontend: http://localhost:5173  
   - pgAdmin: http://localhost:5050  

5. **Parar containers**
   ```bash
   sudo docker-compose down
   ```

---

## 🧪 Rodando os Testes Unitários

O backend inclui um teste unitário propositalmente **falhando**, que demonstra um **erro lógico na regra de negócio**.

Para rodar os testes:

```bash
cd backend-dotnet/NextFit.SustentacaoChallenge
dotnet test
```

- O teste está em `NextFit.Tests/PedidoTests.cs`
- **Não altere o teste** — corrija o código para que ele passe com a asserção original.

---

## 🕵️ O Que Você Deve Fazer

### 1. **Backend (.NET)**
- Corrigir o bug lógico no cálculo de total de pedidos.
- O teste unitário (`NextFit.Tests/PedidoTests.cs`) deve passar.
- Não modifique o valor esperado do teste.

### 2. **SQL (PostgreSQL)**
- A query dentro de `database/seed_and_slow_query.sql` é propositalmente lenta.
- Otimize a consulta e descreva suas alterações em `database/solutions.sql`.

### 3. **Frontend (React)**
- O código contém **dois bugs intencionais**:
  - Loop infinito de `useEffect`
  - Mutação direta de estado (`itens.push`)
- Corrija ambos sem alterar o comportamento esperado da tela.

---

## 🧾 Entrega

Crie um arquivo `RELATORIO.md` preenchido com:

```markdown
# RELATORIO

## Backend
- Causa do bug lógico:
- Correção aplicada:

## Frontend
- Problemas identificados:
- Soluções aplicadas:

## SQL
- Índices criados ou otimizações aplicadas:
- Antes / depois (explain resumido):
```

---

## 🧭 Dicas

- O teste quebrado serve como guia: a lógica atual está errada.
- Use o Swagger para testar manualmente o endpoint.
- Use `pgAdmin` (porta 5050) para inspecionar o banco de dados.
- Evite alterações cosméticas — foque em **diagnóstico e correção**.

---

## 🧑‍💻 Links úteis

- [Documentação Docker](https://docs.docker.com/get-started/)
- [Documentação .NET 8](https://learn.microsoft.com/dotnet/)
- [Documentação React](https://react.dev/)
- [Documentação PostgreSQL](https://www.postgresql.org/docs/)

---

**Boa sorte! 💪**  
Corrija, investigue, otimize e mostre sua capacidade de atuar como um verdadeiro **dev de sustentação full stack**.
