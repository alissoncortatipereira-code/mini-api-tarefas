# Mini API de Tarefas

Projeto simples de API REST usando Node.js e Express.

## Como executar localmente

1. Instalar dependências

npm install

2. Iniciar servidor

npm start

A API rodará em:

http://localhost:3000

## Rotas da API

GET /tasks  
Lista todas as tarefas

POST /tasks  
Cria uma nova tarefa

PATCH /tasks/:id/toggle  
Alterna o status da tarefa

DELETE /tasks/:id  
Remove uma tarefa

GET /health  
Verifica se a API está funcionando