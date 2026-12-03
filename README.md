# Calculadora de IMC · Next.js (SSR + Server Actions)

Atividade **Modelos de distribuição** · Intelligent Web Development (MBA ES_31)

> Escolha uma das abordagens apresentadas e implemente através de um framework web a sua escolha. Explique a abordagem.

Calculadora de IMC feita **inteiramente em Next.js**: interface, validação, regra de negócio e API ficam no mesmo
projeto. Nenhuma API externa é usada.

## Integrantes

- Limber Jhonathan Mamani Zarate
- Vinicius Franco dos Santos Moreira

## Abordagem escolhida: Server Side Rendering (SSR)

Modelos apresentados na Aula 01:

| Modelo | Onde a página é montada | Exemplos |
|---|---|---|
| **SSR** | **No servidor, a cada requisição** | **Next.js**, NestJS, Spring Boot |
| SSG | No build, em HTML estático para CDN | Gatsby, Next.js, Scully |
| SPA | No navegador, buscando dados em APIs | React, Angular, Svelte |
| PWA | SPA + Service Worker, instalável e offline | React (template PWA) |
| Isomórfico | Entregue estático, funciona como SPA depois | Next.js |

No SSR, **o conteúdo dinâmico é criado do lado do servidor**. O resultado do IMC depende de uma regra de negócio,
então faz sentido que ela rode no servidor e que o navegador só exiba o resultado.

### Como o SSR aparece neste projeto

1. **A página sai pronta do servidor.** `src/app/page.tsx` e as seções em `components/pages/Home` são
   *Server Components*: viram HTML no servidor.
2. **Renderização a cada requisição.** O selo "Página renderizada no servidor às HH:MM:SS"
   (`RenderBadge`) usa `connection()` e é gerado de novo a cada acesso. Recarregue a página e o horário muda.
   No build, a rota `/` aparece como *Partial Prerender*: a casca é estática e o trecho dinâmico vem do servidor.
3. **O cálculo roda no servidor.** O formulário chama a Server Action `services/imc/actions/calcularImc.ts`,
   que valida com Zod e aplica `IMC = peso ÷ altura²` (`ImcCalculator`). O resultado mostra o horário e quanto
   tempo o servidor levou.
4. **API interna.** A mesma regra responde em `POST /api/imc` (`src/app/api/imc/route.ts`), atendendo também a
   atividade anterior ("projeto web com uma API que fará os cálculos de IMC no backend").

```
Navegador ──(form)──▶ Server Action (Next.js) ──▶ Zod + ImcCalculator
    ▲                                                  │
    └───────────── resultado { imc, classificacao } ◀──┘

curl ──POST /api/imc──▶ Route Handler ──▶ Zod + ImcCalculator  (mesma regra)
```

### Complemento: PWA (instalável)

Além do SSR, o projeto aplica recursos de **Progressive Web App**, outro modelo da aula:

- **Manifest** (`src/app/manifest.ts` → `/manifest.webmanifest`): nome, ícones e modo `standalone`.
- **Service Worker** (`public/sw.js`): arquivos estáticos vêm do cache; páginas usam rede primeiro (para manter o
  SSR) e, sem internet, abrem a última versão salva. Server Actions e `/api` nunca são cacheadas.
- **Botão "Instalar app"** no cabeçalho (`components/shared/InstallPwaButton`), usando o evento
  `beforeinstallprompt` no Chrome, Edge e Android. No iPhone, o botão explica como instalar pelo Safari
  (Compartilhar → Adicionar à Tela de Início).

Offline, o app abre, mas o cálculo avisa que precisa de conexão, porque ele acontece no servidor. Essa é justamente
a diferença entre SSR e um PWA puro.

> O service worker só é registrado em produção. Para testar a instalação, use `npm run build && npm start`
> e abra http://localhost:3001 no Chrome.

### Vantagens e limitações

- ✅ Página chega pronta: melhor SEO e primeira exibição mais rápida
- ✅ A regra de negócio fica no servidor e não vai para o navegador
- ✅ Interface e API no mesmo projeto, sem CORS
- ✅ Instalável como app (PWA) e abre offline
- ⚠️ Cada cálculo depende do servidor: offline o app abre, mas não calcula
- ⚠️ Mais carga no servidor do que um SPA ou SSG servido por CDN

### Faixas (enunciado)

| IMC (kg/m²) | Classificação |
|---|---|
| menor que 18,5 | Magreza |
| 18,5 a 24,9 | Normal |
| 24,9 a 30 | Sobrepeso |
| maior que 30 | Obesidade |

## Stack e padrão do projeto

Segue o padrão de organização do projeto de referência (`sistema-parceiros-al`):

- **Next.js 16** (App Router) + **React 19** + TypeScript
- **MUI** com estilos em `style.ts` por componente (`import * as S from "./style"`)
- **Formik + Yup** no formulário (`values.ts`, `scheme.ts`, `useXxx.ts`)
- **TanStack Query** para a mutation (`hooks/mutations`)
- **Services** por domínio: classe em `index.ts`, Server Actions em `actions/`, tipos em `types.ts`
- **Zod** para validar no servidor
- Paleta central em `styles/colors.ts`

```
src/
├── app/
│   ├── layout.tsx                 # fontes, MUI cache, providers, toast
│   ├── page.tsx                   # só monta <HomePage />
│   ├── manifest.ts                # manifest do PWA
│   └── api/imc/route.ts           # POST /api/imc (API interna)
├── components/
│   ├── pages/Home/                # Header, Hero, RenderBadge, ImcForm, ImcResultado,
│   │                              # ImcEscala, ComoFunciona, ModelosDistribuicao, FaixasImc, Footer
│   ├── form/                      # FormInputField, Buttons/ButtonPrimary
│   ├── ui/                        # Spinner, SectionTitle
│   └── shared/                    # CustomToast, InstallPwaButton, ServiceWorkerRegister
├── consts/imc/                    # faixas e limites da régua
├── context/AppProviders/          # QueryClientProvider
├── hooks/
│   ├── mutations/imc/             # useCalcularImc
│   └── pwa/useInstallPwa.ts       # instalação do app
├── lib/queryClient.ts
├── services/imc/
│   ├── index.ts                   # ImcService
│   ├── types.ts
│   ├── schema.ts                  # validação Zod (Server Action + API)
│   └── actions/
│       ├── calcularImc.ts         # "use server"
│       └── ImcCalculator.ts       # regra de negócio
├── styles/                        # colors.ts, types.ts
└── utils/                         # mediaQuery, parseDecimal, formatNumber, formatHora
```

## Como rodar

```bash
npm install
npm run dev        # http://localhost:3001

# para testar o PWA (instalar e offline)
npm run build && npm start
```

Teste na tela: peso `70` e altura `1,75` dão `22,86 · Normal`.

Teste da API:

```bash
curl -X POST http://localhost:3001/api/imc \
  -H "Content-Type: application/json" \
  -d '{"peso":70,"altura":1.75}'
# {"peso":70,"altura":1.75,"imc":22.86,"classificacao":"Normal"}
```

## Deploy

O projeto não precisa de variáveis de ambiente. Pode ir direto para a Vercel (dica da Aula 01).
