# Pagina-tema-livre

O código Markdown abaixo representa a versão completa e padronizada do arquivo **`README.md`** para o repositório público **`pagina-tema-livre`** da sua **Avaliação Prática**. 

Ele cobre rigorosamente todos os critérios solicitados na **Lista de Verificação** da Atividade 03 (Atributos comentados, documentação completa, identificação da origem das mídias, registro de testes com formulário e declaração de ferramentas).


### Código Completo do `README.md`

markdown
# Portal Dungeons & Dragons 5e — Calculadora de PV e Gerador de Atributos

## 1. Identificação do Projeto
* **Título da Aplicação:** Portal D&D 5e — Calculadora e Atributos
* **Tema Escolhido:** Dungeons & Dragons 5ª Edição (D&D 5e)
* **Estudante:** Victor Martins Günther
* **Turma:** DS25 M3
* **Unidade Curricular:** Programação de Aplicativos
* **Curso:** Técnico em Desenvolvimento de Sistemas — Integrado ao Ensino Médio
* **Docente:** Ewerton de Oliveira Cercal
* **Repositório Público:** `pagina-tema-livre`
* **Ano:** 2025 / 2026

## 2. Descrição Geral do Projeto
O **Portal D&D 5e** é uma aplicação web de página única (Single Page Application) desenvolvida com HTML5 semântico, estilizada via CSS3 responsivo e integrada com scripts interativos em JavaScript. O site apresenta os conceitos fundamentais do sistema de RPG Dungeons & Dragons 5ª Edição, disponibilizando ferramentas interativas para o jogador: uma **Calculadora de Pontos de Vida (PV)** com validação de dados em tempo real e um **Gerador de Atributos** baseado na rolagem virtual de dados 4d6.


## 3. Estrutura de Arquivos e Execução

### Árvore do Repositóriotext
pagina-tema-livre/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    └── stats_dnd5e.png

### Como Executar a Aplicação
1. Clone este repositório público a partir do GitHub:
   bash
   git clone https://github.com/seu-usuario/pagina-tema-livre.git
2. Acesse a pasta do projeto e abra o arquivo `index.html` em qualquer navegador moderno (Google Chrome, Mozilla Firefox, Microsoft Edge ou Safari).
3. Não é necessária a instalação de dependências ou servidores locais.


## 4. Funcionalidades da Aplicação

### 1. Seção Informativa de D&D 5e
* Apresentação semântica das regras e passos para criação de um herói utilizando listas ordenadas (`<ol>`), desordenadas (`<ul>`) e destaque para os termos chave (`<strong>` e `<em>`).
* Imagem ilustrativa dos 6 atributos dentro de um elemento `<figure>` acompanhada de legenda `<figcaption>` e texto alternativo acessível (`alt`).

### 2. Calculadora de Pontos de Vida (PV)
* Formulário interativo com entradas numéricas que calcula o total estimado de Pontos de Vida máximos de um personagem do nível 1 ao 20.
* Validação rigorosa dos limites numéricos de entrada e exibição dinâmica do resultado ou das mensagens de erro diretamente na página.

### 3. Gerador de Atributos (Rolagem de 4d6)
* Sistema interativo que simula a rolagem física de 4 dados de 6 lados (4d6) para cada um dos 6 atributos de D&D (Força, Destreza, Constituição, Inteligência, Sabedoria e Carisma).
* O script sorteia os dados, identifica e risca o menor dado (mecanica *Drop Lowest*), realiza a soma dos 3 maiores e calcula automaticamente o modificador de atributo oficial (+X ou -X).


## 5. Responsividade e Estilização CSS (`css/style.css`)
* **Visual Consistente:** Paleta de cores temática inspirada nos manuais clássicos de D&D (tons de vinho `#7a1c1c`, creme `#f4f1ea` e pergaminho `#fdfbf7`).
* **Layout Flexível e Grid:** Utilização de CSS Grid (`grid-template-columns`) para organizar os cartões de atributos lado a lado de forma limpa e moderna.
* **Adaptabilidade para Celular (*Media Queries*):** Configuração de regras `@media (max-width: 600px)` que reajustam a largura dos botões, margens das seções e reestruturam a grade de atributos para telas estreitas, garantindo total usabilidade sem perda de conteúdo.
* **Código Comentado:** Todo o arquivo CSS está organizado com seções de comentários explicando a função de cada regra de estilo.


## 6. Registro de Testes do Formulário e Tratamento de Erros (`js/script.js`)

A interatividade e as validações foram implementadas utilizando o bloco de tratamento de exceções **`try...catch`** do JavaScript para capturar e tratar falhas de digitação sem quebrar a execução da página.

### Cenários de Teste Realizados:

| Cenário de Teste | Dados Informados | Comportamento Esperado | Resultado Observado | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Envio Vazio** | Nível: `[em branco]` | Bloqueado pela validação HTML/JS com mensagem de orientação. | Exibiu painel vermelho de erro solicitando o preenchimento. | Passou |
| **Nível Inválido (<1)** | Nível: `0` | Disparo de exceção `throw new Error()`. | Painel exibiu: *"O nível do personagem deve estar entre 1 e 20."* | Passou |
| **Nível Inválido (>20)**| Nível: `25` | Disparo de exceção `throw new Error()`. | Painel exibiu: *"O nível do personagem deve estar entre 1 e 20."* | Passou |
| **Constituição Inválida**| CON: `15` | Disparo de exceção `throw new Error()`. | Painel exibiu: *"O modificador de Constituição deve estar entre -5 e +10."* | Passou |
| **Envio Válido (Mago Nível 5)**| Nível: `5`, CON: `2`, Dado: `d6` | Cálculo correto exibido na tela. | Painel verde exibiu: **26 PV Máximos** (6+2 no 1º nv + 4x(4+2)). | Passou |
| **Envio Válido (Bárbaro Nível 1)**| Nível: `1`, CON: `3`, Dado: `d12` | Cálculo correto no 1º nível. | Painel verde exibiu: **15 PV Máximos** (12 + 3). | Passou |
| **Rolagem de Atributos** | Clique no botão | Sorteio aleatório dos 4d6 para os 6 atributos. | Exibiu os 6 cartões detalhando rolagens, dado descartado e modificadores. | Passou |


## 7. Recursos de Acessibilidade
* **Atalho de Teclado:** Link `"Pular para o conteúdo"` (`class="sr-only"`) como primeiro elemento do `<body>` apontando para `#conteudo-principal`.
* **Semântica HTML5:** Presença das tags semânticas `<header>`, `<main>`, `<section>`, `<figure>`, `<figcaption>` e `<footer>`.
* **Rótulos Associados:** Todos os campos do formulário possuem elementos `<label>` vinculados explicitamente por meio de atributos `for` e `id`.
* **Região Dinâmica (`aria-live`):** Os painéis de resultado possuem o atributo `aria-live="polite"` para que leitores de tela anunciem os cálculos assim que gerados.


## 8. Origem e Licença das Imagens (`/img`)
* **`img/stats_dnd5e.png`** (85 KB) — Ilustração contendo as molduras dos seis atributos de Dungeons & Dragons (Força, Destreza, Constituição, Inteligência, Sabedoria e Carisma).
  * **Origem:** Ilustração conceitual baseada na Ficha de Personagem Oficial de D&D 5e / Wizards of the Coast.
  * **Licença:** Uso Educacional / *Fair Use* sem fins lucrativos.


## 9. Declaração de Integridade Acadêmica e Ferramentas
* **Autoria do Código:** O projeto foi desenvolvido individualmente pelo aluno Victor Martins Günther para a Unidade Curricular de Programação de Aplicativos.
* **Uso de Ferramentas de IA:** Utilizou-se assistência do assistente Gemini Notebook Agent como ferramenta de suporte para esclarecimento de dúvidas sintáticas do CSS/JS e estruturação modular das rotinas de cálculo numérico e rolagem de dados.
