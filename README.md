# EduGest

Um projeto Expo + React Native com `expo-router` para gerenciamento de escolas e turmas.

## Pré-requisitos

- Node.js 18 ou superior
- npm
- Expo CLI (opcional, mas recomendado)

Se quiser usar Expo CLI globalmente:

```bash
npm install -g expo-cli
```

## Instalação

No diretório raiz do projeto:

```bash
npm install
```

## Como rodar

### Iniciar o Expo

```bash
npm start
```

### Abrir no navegador

```bash
npm run web
```

### Abrir no Android

```bash
npm run android
```

### Abrir no iOS

```bash
npm run ios
```

> Para rodar em iOS, é necessário um Mac com Xcode instalado.

## Estrutura do projeto

- `src/app`: entradas e rotas do `expo-router`
- `src/components`: componentes reutilizáveis
- `src/hooks`: hooks customizados para dados e formulários
- `src/services`: serviço de acesso a dados de escolas e turmas
- `src/store`: estado compartilhado com `zustand`
- `src/themes`: tema, cores e tipografia
- `src/types`: tipos TypeScript do projeto
- `src/mocks`: mocks de API com `msw`

## Dependências principais

- `expo`
- `expo-router`
- `react-native`
- `zustand`
- `msw`

## Observações

- O projeto usa `app.json` para configurar o `expo-router` com raiz em `src/app`.
- O app está configurado para theme e navegação dentro de `src/app`.
- Se precisar limpar cache, use:

```bash
npx expo start -c
```

## Dicas rápidas

- Sempre execute o comando no diretório raiz `EduGest`.
- Se estiver usando Windows, prefira `npm` no PowerShell / terminal integrado.
- Se houver problemas com dependências, remova `node_modules` e reinstale.

---