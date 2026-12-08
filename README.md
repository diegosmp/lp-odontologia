# Âmbar Odontologia

> Projeto conceitual de portfólio. A Âmbar é uma marca fictícia. Por padrão, a versão de portfólio não realiza atendimentos, não coleta dados e não envia mensagens.

Landing page em português que apresenta uma clínica odontológica fictícia e mostra o que esperar da primeira consulta. O visitante pode explorar tratamentos por categoria, ler os detalhes em um painel e experimentar a chamada para avaliação sem sair da página.

## Do conceito à interface

A referência visual foi a landing page **Pausa**. Mantive a tipografia editorial, o contraste entre fundos escuros e claros e as seções numeradas. Na Âmbar, o cardápio virou um catálogo de tratamentos e o ritual do café deu lugar às três etapas da primeira consulta: conversa, avaliação e próximos passos.

- **Visual:** verde-petróleo, marfim e cobre, com ilustrações vetoriais do molar e do consultório. A abertura usa SVG e CSS, sem depender de WebGL.
- **Interações:** filtros de Prevenção, Estética e Ortodontia, painéis de tratamento, indicador de progresso da consulta e FAQ expansível.
- **Responsividade e acessibilidade:** menu para telas pequenas, navegação por teclado e suporte à preferência de movimento reduzido.

## Rodar localmente

Use **Node.js 24** com npm. Na raiz do projeto:

```sh
npm ci
npm run dev
```

Abra [localhost:5173](http://localhost:5173/) ou a URL exibida pelo Vite. Não é necessário criar um arquivo de ambiente para testar a demonstração.

### Verificar e gerar a versão de produção

```sh
npm run lint -- --ignore-pattern '.agents/**'
npm run build
npm run preview
```

O filtro do ESLint exclui os arquivos de ferramentas em `.agents/`. O build compila o TypeScript e gera os arquivos estáticos em `dist/`; o último comando abre uma prévia local desse build.

## Estrutura

| Arquivo | Responsabilidade |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Seções da landing page, ilustrações e interações |
| [`src/content.ts`](src/content.ts) | Categorias, tratamentos, perguntas frequentes e configuração |
| [`src/style.css`](src/style.css) | Identidade visual, layout responsivo e preferências de movimento |

**Stack:** React, TypeScript, Vite, CSS e Lucide React. Não há backend nem banco de dados.

## Agendamento e WhatsApp

Sem um link válido, “Agendar avaliação” abre um painel de demonstração. Para conectar uma clínica real, use o [`.env.example`](.env.example) como referência e defina `VITE_WHATSAPP_URL` em `.env.local` com um link HTTPS no formato `https://wa.me/<numero-internacional>` (somente dígitos, incluindo o código do país). Reinicie o servidor de desenvolvimento ou gere um novo build após alterar o valor. O botão abre a conversa, mas não envia mensagens nem confirma consultas.

**Desenvolvimento:** [Diego Sampaio](https://github.com/diegosmp).
