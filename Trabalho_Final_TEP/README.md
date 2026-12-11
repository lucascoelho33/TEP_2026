# 🚌 Pedra Mole Bus

## Problema
Moradores do bairro Pedra Mole precisam consultar os horários dos ônibus de forma simples no celular.

## Como executar
1. Baixe o repositório.
2. Abra o arquivo `index.html` no navegador ou use a extensão Live Server no VS Code.

## Como testar
1. Abra o terminal na pasta do projeto.
2. Execute: `node testes/teste.js`
3. O resultado esperado é a mensagem de sucesso no terminal.

## Dados Fictícios
Os números das linhas (501, 502, 518, 521) são reais e correspondem ao bairro Pedra Mole. No entanto, os horários exibidos no arquivo `horarios.json` são fictícios e foram criados apenas para fins de demonstração. Nenhum dado pessoal (nomes, CPF, senhas, placas) foi utilizado.

## Uso de IA
- Ferramenta usada: DeepSeek.
- Tarefa: Geração do layout CSS e da lógica de carregamento do JSON.
- Revisão: A IA gerou um código que tentava acessar dados de uma API externa; eu corrigi para usar um arquivo local conforme o escopo. As diretrizes estão no `AGENTS.md`.

## Limitações
- Os horários são estáticos (não são em tempo real).
- O app não possui sistema de login.

## Estrutura do Projeto

Pedra-Mole-Bus/
├── AGENTS.md
├── README.md
├── index.html
├── style.css
├── script.js
├── horarios.json
└── testes/
└── teste.js

