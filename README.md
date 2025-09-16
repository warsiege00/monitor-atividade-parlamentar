# Monitor de Atividade Parlamentar

Sistema de monitoramento de atividade parlamentar desenvolvido com Node.js e Express.

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/warsiege00/monitor-atividade-parlamentar.git
cd monitor-atividade-parlamentar
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

## 🏃‍♂️ Executando o Projeto

### Desenvolvimento
```bash
npm run dev
```

### Produção
```bash
npm start
```

## 📊 Endpoints Disponíveis

- `GET /` - Informações da API
- `GET /health` - Health check do servidor

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **CORS** - Middleware para CORS
- **dotenv** - Gerenciamento de variáveis de ambiente
- **Nodemon** - Reinicialização automática em desenvolvimento

## 📁 Estrutura do Projeto

```
monitor-atividade-parlamentar/
├── src/
│   └── server.js          # Servidor principal
├── config/
│   └── env.js             # Configurações de ambiente
├── package.json
└── README.md
```

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor em produção
- `npm run dev` - Inicia o servidor em modo desenvolvimento
- `npm test` - Executa os testes (a ser implementado)

## 📝 Licença

ISC 