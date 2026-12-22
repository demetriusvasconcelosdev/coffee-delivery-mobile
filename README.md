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

Adicione um espresso e um latte. O carrinho apresenta duas bebidas por R$ 16,50 e permite remover cada seleção antes da confirmação.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Cardápio de cafés | Itens escolhidos e total |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Cardápio de cafés"> | <img src="docs/fluxo/2.png" width="310" alt="Itens escolhidos e total"> |
<!-- /fluxo -->
