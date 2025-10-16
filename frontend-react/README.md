
# Frontend React — MUI + Storybook (com bugs intencionais)

## Rodando
```bash
npm install
npm run dev           # App em http://localhost:5173
npm run storybook     # Storybook em http://localhost:6006
```

## Bugs intencionais
1) `useEffect` com dependências incorretas (chamadas duplicadas)
2) Mutação direta de estado ao adicionar itens
3) Lista sem `key` nos itens

> O proxy do Vite já aponta para `http://localhost:5000` para `/api/*`.
