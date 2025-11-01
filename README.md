# MYTASKS

## Descrição
MYTASKS é um aplicativo To‑Do minimalista que permite gerenciar uma lista de tarefas de forma direta. O usuário pode adicionar novas tarefas, marcar cada tarefa como concluída e remover tarefas.

Comportamento esperado:
- As tarefas aparecem em uma lista ordenada por criação.
- Um indicador visual mostra se a tarefa está concluída.
- A remoção é imediata e afeta apenas a tarefa selecionada.
- Persistência local usando AsyncStorage para manter tarefas entre execuções.

Principais funcionalidades:
- Adicionar uma nova tarefa com título.
- Marcar/desmarcar tarefa como concluída.
- Deletar tarefas da lista.
- Interface simples e foco na usabilidade mínima.

## Status
Em desenvolvimento.

## Tecnologias
- React Native (Expo)
- Node.js (>= 14) / npm ou yarn  


## Pré-requisitos
Instalar conforme a stack escolhida:
- Node.js + npm ou yarn
- Expo CLI (se usar Expo): `npm install -g expo-cli`
- Android Studio / Xcode (para emuladores)

## Instalação
1. Clonar o repositório:
    ```
    git clone <url-do-repositorio>
    cd primeiro-app
    ```
2. Instalar dependências (React Native / Expo):
    ```
    npm install
    # ou
    yarn
    ```

## Execução (desenvolvimento)
- Expo / React Native (Expo):
  ```
  expo start
  ```
- React Native CLI (Android):
  ```
  npx react-native run-android
  ```
- React Native CLI (iOS):
  ```
  npx react-native run-ios
  ```

## Build / Produção
- Expo:
  ```
  expo build:android
  expo build:ios
  ```
- React Native CLI:
  - Android: gerar APK/AAB via Gradle (`./gradlew assembleRelease`)
  - iOS: construir via Xcode

