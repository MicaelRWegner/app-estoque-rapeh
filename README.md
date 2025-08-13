# Estoque Rapeh (Expo + React Native)

Aplicativo Android para controle de estoque da **Rapeh.com**.  
O sistema registra **unidades** de:
- **Tubos vazios (embalagem)**
- **Adesivos**
- **Rapés (tubos prontos) por tipo** — Tsunu, Paricá, Samaúma, Menta, Veia de Pajé, Samsara, 7 Ervas, Murici, Mulateiro, Rainha da Floresta, Pixurí, Cumarú, Anis Estrelado, Sansara.

> Observação: O app **não trabalha com gramas**. Todo controle é feito **em unidades**.

---

## Funcionalidades

- **Home**: totais de Tubos vazios e Adesivos + lista de Rapés por tipo.
- **Adicionar / Remover**: seleciona **Produto → (Tipo, se Rapé) → Quantidade**.
- **Proteção contra negativo** nas remoções.
- **Persistência local** (offline). Padrão com **AsyncStorage**; opção de **SQLite** local.

---

## Tecnologias

- **Expo 53**, **React Native**
- **React Navigation** (stack)
- **AsyncStorage** (persistência local). Opcional: **expo-sqlite**
- Estilo **dark** (compatível com Expo Go)

---

## Executando o projeto

Pré-requisitos:
- Node.js + npm
- App **Expo Go** instalado no Android

Comandos:

```bash
npm install
npx expo start -c
