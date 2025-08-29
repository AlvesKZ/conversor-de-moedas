# Currency SOAP App (AwesomeAPI HTTP)

Aplicação Node.js + TypeScript com Express que oferece endpoints REST para cotação e conversão de moedas, consumindo a AwesomeAPI.

## Endpoints

- GET `/health`
- GET `/api/currencies`
- GET `/api/rate/:from/:to`
- POST `/api/convert` { from, to, amount }
- GET `/api/rates/:base?targets=EUR,BRL`
- GET `/api/daily/:pair/:days` `?start_date=YYYYMMDD&end_date=YYYYMMDD`

## Desenvolvimento

```
npm install
npm run dev
```

## Build/Produção

```
npm run build
npm start
```

## Configuração

- Variáveis de ambiente opcionais:
  - `PORT` porta do servidor (padrão 3000)
  - `AWESOME_API_KEY` para evitar cache e aumentar limites
