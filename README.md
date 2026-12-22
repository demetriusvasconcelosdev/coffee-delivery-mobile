# Coffee Delivery Mobile

Build a mobile coffee basket with tactile feedback and animated totals.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Local order simulation with haptics. Swipe, sound and Skia effects are pending. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes basket rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Adicione um espresso e um latte. Remova o latte antes de confirmar o pedido. O total passa de R$ 16,50 para R$ 7,00. Depois da confirmação, o carrinho permanece vazio ao recarregar.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Cardápio | Duas bebidas | Somente o espresso | Após confirmar e recarregar |
| --- | --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Cardápio"> | <img src="docs/fluxo/2.png" width="310" alt="Duas bebidas"> | <img src="docs/fluxo/3.png" width="310" alt="Somente o espresso"> | <img src="docs/fluxo/4.png" width="310" alt="Após confirmar e recarregar"> |
<!-- /fluxo -->
