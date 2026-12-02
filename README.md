# SAFEpass

## Plataforma Digital de Saúde

O **SAFEpass** é uma plataforma digital desenvolvida para centralizar e organizar informações de saúde de forma simples, segura e acessível.

A aplicação permite gerenciar documentos médicos, medicamentos, lembretes, dependentes e histórico de saúde em um único ambiente. Além disso, conta com um **Assistente IA** integrado, desenvolvido para facilitar a consulta das informações registradas na plataforma.

O projeto possui uma interface responsiva e foi pensado para proporcionar uma experiência organizada tanto em computadores quanto em dispositivos móveis.

---

## Objetivo do projeto

O SAFEpass tem como objetivo facilitar a organização de informações relacionadas à saúde, reduzindo a necessidade de manter receitas, exames, prescrições e lembretes espalhados em diferentes locais.

A proposta é oferecer ao usuário um ambiente centralizado para consultar seus registros e acompanhar informações importantes do dia a dia.

---

## Principais funcionalidades

### Início

A tela inicial apresenta uma visão geral das principais informações cadastradas no sistema, incluindo:

- documentos recentes;
- medicamentos ativos;
- próximos lembretes;
- dependentes cadastrados;
- atalhos para as principais funcionalidades.

### Documentos

Permite armazenar e organizar documentos relacionados à saúde.

Os documentos podem ser classificados em categorias como:

- Receitas;
- Exames;
- Consultas;
- Vacinas.

A tela também disponibiliza mecanismos de busca e filtros para facilitar a localização das informações.

### Adicionar documento

O usuário pode adicionar um novo documento utilizando:

- captura por câmera;
- envio de arquivo.

Após selecionar o documento, o sistema inicia o processo de análise das informações.

### OCR e revisão das informações

O SAFEpass possui um fluxo de leitura de documentos utilizando **OCR (Reconhecimento Óptico de Caracteres)**.

Durante o processamento, o sistema apresenta a mensagem:

> Analisando seu documento...

Após a análise, as informações identificadas são disponibilizadas para revisão antes do armazenamento.

Entre os dados que podem ser identificados estão:

- medicamento;
- dosagem;
- posologia;
- período;
- data.

Quando alguma informação precisa ser verificada, o sistema destaca o campo para revisão do usuário.

Caso não seja possível identificar corretamente as informações do documento, são apresentadas as opções de tentar novamente ou realizar o preenchimento manual.

### Medicamentos

A área de medicamentos permite acompanhar os tratamentos registrados, apresentando informações como:

- nome do medicamento;
- dosagem;
- frequência;
- período de utilização;
- horários das doses do dia.

Os horários são **calculados a partir da posologia confirmada** pelo usuário, começando na
1ª dose que ele escolhe (08:00 por padrão): "8/8h" gera doses às 08:00, 16:00 e 00:00, e
"2x ao dia" às 08:00 e 20:00. Posologia condicional
("se necessário", "SOS") não gera horário: o sistema não inventa dose.

### Lembretes

Permite acompanhar e controlar lembretes relacionados à saúde, incluindo:

- horários de medicamentos;
- consultas;
- vacinas.

Os lembretes de medicamento são gerados automaticamente, um por horário de dose, a partir
das receitas salvas. Eles podem ser ativados ou desativados conforme a necessidade do usuário.

**Alertas (versão atual, só com o app aberto).** O front confere `GET /api/reminders` a cada
30 s e avisa no horário de cada lembrete ligado:

- sempre por um aviso dentro do app, com o botão **Tomei**, que registra a dose;
- com permissão, também pela notificação nativa do navegador (Notification API), pedida por um
  botão na tela de Lembretes, nunca no carregamento.

Sem resposta, o aviso volta uma única vez 15 minutos depois. Dose já marcada como tomada não
avisa, e no último dia do tratamento o aviso diz "Seu tratamento termina hoje". Na confirmação
da receita o paciente informa a data e a hora da 1ª dose (os horários contam a partir dela) e,
se o período não tiver dias, quantos dias ou uso contínuo. Em Medicamentos, qualquer remédio,
inclusive o da receita, pode ser encerrado e reaberto. Regras em
`agente/agents/specs/notificacoes-medicamentos.md`.

A lista é buscada de novo a cada verificação, então uma receita nova entra sozinha, e a virada
do dia recomeça os horários. O liga/desliga de cada lembrete fica no navegador
(`localStorage`), porque a API ainda não guarda essa preferência.

Com o app fechado não há aviso: o timer vive na aba. O próximo passo, previsto na stack, é um
service worker com push (FCM) disparado pelo backend, que manda a notificação mesmo com o
SAFEpass fechado.

### Dependentes

O módulo de dependentes possibilita organizar informações de saúde de outras pessoas vinculadas à conta.

Cada dependente possui uma área individual contendo informações como documentos, condições registradas e próximos lembretes.

### Histórico

O histórico apresenta os registros de saúde de forma cronológica.

A linha do tempo reúne informações relacionadas a documentos, prescrições, exames e outros eventos cadastrados na plataforma.

### Assistente IA

O SAFEpass possui um **Assistente IA de saúde** integrado à aplicação.

O chat foi desenvolvido para facilitar o acesso às informações armazenadas no sistema por meio de uma interação mais natural.

Entre as consultas previstas estão:

- “Quais são meus medicamentos ativos?”
- “Quando é minha próxima consulta?”
- “Tenho alguma vacina agendada?”
- “Quais foram meus documentos recentes?”

A interface do assistente possui histórico de mensagens, sugestões rápidas, indicador de processamento e painel de informações relacionadas à saúde.

> **Importante:** o Assistente IA tem caráter informativo e organizacional. Ele não substitui médicos, farmacêuticos ou outros profissionais de saúde e não deve ser utilizado para realizar diagnósticos ou substituir orientação médica.

### Perfil

A área de perfil reúne as configurações relacionadas à conta do usuário.

Ela é organizada em seções para:

- dados pessoais;
- segurança;
- senha;
- autenticação em dois fatores;
- preferências de notificações.

---

## Interface e identidade visual

A interface do SAFEpass segue uma proposta visual profissional, limpa e objetiva, buscando transmitir segurança e organização.

### Paleta principal

| Elemento | Cor |
|---|---|
| Azul principal (textos, botões e marca) | `#3f6886` |
| Azul claro (fundos e destaques) | `#d6e8f6` |
| Vermelho (erros e alertas) | `#e92423` / suave `#eb9180` |
| Verde (sucesso) | `#2f9e5c` / suave `#d1f0e3` |
| Amarelo (atenção e revisão) | `#f59f0c` / suave `#fff5b2` |

São as cores do Código de Cores da marca. A logo é a imagem oficial (`src/assets/safepass-logo.png`).

### Tipografia

O projeto utiliza:

- **Inter** — textos e elementos da interface;
- **Yanone Kaffeesatz** — títulos;
- **Days One** — logo (já aplicada na imagem oficial).

O layout utiliza componentes padronizados, ícones lineares, bordas discretas e hierarquia visual consistente.

---

## Responsividade

O SAFEpass foi desenvolvido para funcionar em diferentes tamanhos de tela.

No desktop, a navegação principal utiliza uma sidebar lateral.

Em dispositivos móveis, a navegação é adaptada para um menu compacto, mantendo o acesso às principais funcionalidades da plataforma.

---

## Tecnologias utilizadas

- **Front-end:** React 19, TypeScript, Vite e Tailwind CSS (raiz do repositório)
- **API e IA:** Python, FastAPI, Gemini API (OCR de receitas) com fallback Tesseract (`agente/agents/`)
- **Banco:** SQLite local por enquanto (migração para PostgreSQL prevista)

---

## Estrutura geral

```text
SAFEpass
│
├── Início
├── Documentos
│   ├── Buscar documentos
│   ├── Filtrar documentos
│   └── Adicionar documento
│       ├── Tirar foto
│       ├── Enviar arquivo
│       ├── Análise OCR
│       └── Revisão
│
├── Histórico
├── Medicamentos
├── Lembretes
├── Dependentes
├── Assistente IA
└── Perfil
```

---

## Como executar o projeto

São dois processos, cada um em um terminal: a **API** (Python, porta 8000) e o **front**
(Vite, porta 8443). O front fala com a API por `/api`, com proxy do Vite para a porta 8000.

### Pré-requisitos

| Ferramenta | Versão | Para quê |
|---|---|---|
| Git | qualquer | clonar |
| Node.js | 20.19+ ou 22.12+ (exigência do Vite 8) | front |
| Python | 3.11+ | API |
| Tesseract com idioma português | opcional | fallback do OCR quando o Gemini falha ou não há chave |
| Chave da Gemini API | opcional | leitura automática de receitas. Sem ela a API sobe normalmente e o OCR usa só o Tesseract |

### 1. Clone o repositório

```bash
git clone https://github.com/luan-sousaa/SafePass.git
cd SafePass
```

### 2. Suba a API (terminal 1)

macOS / Linux:

```bash
cd agente/agents
python3 -m venv .venv
.venv/bin/pip install -r requirements-dev.txt
cp ../.env.example .env          # opcional: preencha GOOGLE_API_KEY
.venv/bin/uvicorn api.main:app --reload --port 8000
```

Windows (PowerShell):

```powershell
cd agente\agents
python -m venv .venv
.venv\Scripts\pip install -r requirements-dev.txt
copy ..\.env.example .env       # opcional: preencha GOOGLE_API_KEY
.venv\Scripts\uvicorn api.main:app --reload --port 8000
```

Pronto quando aparecer `Uvicorn running on http://127.0.0.1:8000`. A documentação
interativa das rotas fica em http://localhost:8000/docs.

O banco (`safepass.db`) e os arquivos enviados (`arquivos/`) são criados sozinhos em
`agente/agents/` na primeira chamada. Para recomeçar do zero, apague os dois.

| Rota | O que faz |
|---|---|
| `POST /api/prescriptions/extract` | Foto da receita → medicamentos extraídos |
| `POST /api/prescriptions` | Salva a receita confirmada |
| `GET /api/prescriptions` | Lista as receitas salvas |
| `GET /api/medications` | Medicamentos (da receita e manuais) com horários e se estão ativos |
| `POST /api/medications`, `PATCH /api/medications/{id}` | Cadastra, edita e encerra medicamento manual |
| `PATCH /api/prescriptions/{id}/medicamentos/{indice}` | Encerra ou reabre um medicamento da receita |
| `GET /api/reminders` | Doses do dia dos medicamentos ativos (com `tomada`) e próximas doses de vacinas |
| `POST /api/doses`, `DELETE /api/doses` | Marca e desmarca a dose como tomada |
| `/api/vacinas` | Registro e consulta de vacinas por dono |
| `/api/documentos`, `/api/dependentes` | Repositório documental por usuário e dependente |
| `GET /api/assistente/contexto` | Documentos compartilhados com o assistente IA |

Toda rota exige o header `X-Usuario-Id` (só em dev; o front manda `dev`). Sem ele, 401.

**Integração com o Assistente IA:** leia [`docs/contrato-assistente-ia.md`](docs/contrato-assistente-ia.md)
(autenticação, consentimento, resposta real e dados de teste).

Testes da API: `.venv/bin/pytest` (Windows: `.venv\Scripts\pytest`), de dentro de `agente/agents/`.

### Variáveis de ambiente da IA

Ficam em `agente/agents/.env` (modelo em `agente/.env.example`). Nunca commite o `.env` preenchido.

| Variável | Obrigatória | Padrão | Para quê |
|---|---|---|---|
| `GOOGLE_API_KEY` | para a leitura automática | — | Chave da Gemini API, gerada em https://aistudio.google.com/apikey |
| `GOOGLE_API_KEYS` | não | — | Várias chaves separadas por vírgula, usadas em revezamento (no lugar da anterior) |
| `GEMINI_MODEL` | não | `gemini-flash-latest` | Modelo usado na extração e no agente |
| `GEMINI_TEMPERATURE` | não | `0.1` | Temperatura da geração |
| `GEMINI_RETRY_ATTEMPTS` | não | `3` | Tentativas do SDK em erro transitório da Gemini (ex.: 503) |
| `GEMINI_RETRY_INITIAL_DELAY` | não | `1` | Espera inicial entre tentativas, em segundos |
| `GEMINI_RETRY_MAX_DELAY` | não | `8` | Espera máxima entre tentativas, em segundos |
| `GEMINI_EXTRACTION_TIMEOUT_MS` | não | `10000` | Tempo limite de cada tentativa da leitura da receita, em ms |
| `GEMINI_EXTRACTION_ATTEMPTS` | não | `2` | Tentativas da leitura da receita antes de cair no Tesseract |
| `PRESCRIPTION_CONFIDENCE_THRESHOLD` | não | `0.9` | Abaixo disso a leitura vai para revisão manual |
| `TESSERACT_LANG` | não | `por` | Idioma do OCR de fallback |
| `TESSERACT_CMD` | só no Windows, se o Tesseract não estiver no PATH | — | Caminho do `tesseract.exe` |

Sem chave, a API sobe normalmente e toda leitura cai no Tesseract com preenchimento manual.
Prompts e detalhes das integrações: [`docs/integracoes-ia.md`](docs/integracoes-ia.md).

### 3. Suba o front (terminal 2)

Na raiz do repositório:

```bash
npm install
npm run dev
```

Abra http://localhost:8443. Se a API não estiver rodando, as telas aparecem vazias.

### Problemas comuns

| Sintoma | Causa |
|---|---|
| Telas vazias ou "Não foi possível conectar ao serviço" | API não está rodando na porta 8000 |
| `401 Usuário não identificado` chamando a API direto | Falta o header `X-Usuario-Id` |
| Leitura da receita sempre pede preenchimento manual | Sem `GOOGLE_API_KEY` ou Gemini indisponível; o Tesseract só devolve o texto bruto |
| Erro do Vite sobre versão do Node | Node abaixo de 20.19 |

---

## Build do projeto

Para gerar uma versão de produção, utilize:

```bash
npm run build
```

Esse comando realiza a compilação e prepara os arquivos necessários para publicação da aplicação.

---

## Aviso do Vite

Dependendo da versão utilizada, ao executar:

```bash
npm run dev
```

o Vite pode apresentar avisos relacionados ao `vite.config.ts`, como utilização de `__dirname` ou importação de arquivos JSON.

Essas mensagens são **avisos de compatibilidade futura** e não necessariamente impedem a execução atual da aplicação.

Caso o terminal apresente:

```text
VITE ready
```

e disponibilize o endereço local da aplicação, o servidor de desenvolvimento foi iniciado corretamente.

---

## Segurança e privacidade

Por trabalhar com informações relacionadas à saúde, o SAFEpass foi idealizado considerando princípios de privacidade e proteção de dados.

Entre os princípios considerados no projeto estão:

- controle das informações pelo usuário;
- proteção de dados pessoais;
- acesso seguro às informações;
- revisão humana dos dados identificados por OCR;
- redução da exposição desnecessária de informações;
- organização segura de documentos.

Em uma implantação real, mecanismos adicionais de segurança devem ser implementados no backend, banco de dados, autenticação, armazenamento de documentos, criptografia, controle de acesso e auditoria.

---

## Status do projeto

**Em desenvolvimento.**

Já funcionam com dados reais da API: leitura de receitas por OCR (Gemini, com fallback
Tesseract) com revisão humana, documentos (receita, exame, consulta, vacina, atestado) por
usuário e dependente, dependentes, medicamentos com horários e vigência, lembretes com
aviso no navegador, vacinas com próxima dose e o contexto para o Assistente IA.

Ainda usam dados de exemplo ou dependem de outros grupos: parte da linha do tempo do Histórico, login (hoje um usuário fixo de
dev), Perfil e o chat do Assistente IA.

O acompanhamento da devolutiva da entrega parcial está em
[`docs/devolutiva-entrega-parcial.md`](docs/devolutiva-entrega-parcial.md).
