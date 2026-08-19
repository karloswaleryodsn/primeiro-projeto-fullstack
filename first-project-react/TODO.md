# TODO - Corrigir erro 404 na requisição

## Passo 1
Entender de onde vem o 404 (qual endpoint da API /users, /users/:id etc.).

## Passo 2
Corrigir a concatenação da URL base (REACT_APP_API_URL) removendo a barra final para evitar `//users`.

## Passo 3
Padronizar chamadas axios usando `baseURL`.

## Passo 4
Rodar o projeto e testar: POST /users, GET /users e DELETE /users/:id.

## Passo 5
Explicar ao usuário o que é o 404 e por que estava falhando antes da correção.
