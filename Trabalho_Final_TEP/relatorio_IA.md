# Relatório Comparativo de Uso de Inteligência Artificial

**Projeto:** Pedra Mole Bus
**Autor:** [Lucas Coelho Carvalho]
**Data:** [Data de hoje, ex: 05/12/2026]

## 1. Contexto e Objetivo
Este relatório tem como objetivo documentar o experimento comparativo do uso de Inteligência Artificial (IA) no desenvolvimento do projeto Pedra Mole Bus. O foco foi avaliar em quais tarefas a IA foi eficiente e onde a intervenção humana foi estritamente necessária para garantir a qualidade e a aderência ao escopo.

## 2. Condições do Experimento
*   **Ferramenta de IA utilizada:** [Ex: ChatGPT (GPT-4) / DeepSeek / Gemini]
*   **Tarefa Avaliada:** Criação da lógica de carregamento e exibição dos dados do arquivo `horarios.json` no front-end, além da estilização básica (CSS).
*   **Condição A (Com IA):** Solicitar à IA a geração do código JavaScript (função `fetch`) e do CSS para layout mobile.
*   **Condição B (Sem IA / Humano):** Revisão manual do código gerado, testes no navegador e correção de falhas de segurança/escopo.

## 3. Métricas e Resultados Observados

| Métrica | Resultado com IA | Resultado após Revisão Humana |
| :--- | :--- | :--- |
| **Tempo de desenvolvimento** | Muito rápido (cerca de 5 minutos para gerar o código). | Cerca de 20 minutos para entender, testar e corrigir o que a IA gerou. |
| **Aderência ao escopo** | Baixa. A IA sugeriu usar uma API externa de transporte em tempo real. | Alta. O código foi adaptado para ler apenas o arquivo local `horarios.json`, conforme exigido. |
| **Qualidade do código** | O código funcionava, mas estava genérico e sem tratamento de erros. | O código foi refatorado para incluir um `.catch()` que avisa se o JSON não carregar. |
| **Segurança/Dados** | A IA inventou nomes de variáveis e tentou simular dados reais. | Substituímos por dados fictícios e garantimos que nenhuma credencial vazasse. |

## 4. Análise Crítica (O que deu certo e o que deu errado)
**O que a IA fez bem:** A IA foi excelente para gerar a estrutura inicial do CSS (cores, flexbox, responsividade) e para criar o esqueleto da função `fetch`. Isso poupou tempo de "tentativa e erro" na estilização.

**O que a IA fez errado (e como corrigimos):**
1. **Fuga de Escopo:** A IA tentou sugerir integrações complexas com APIs de GPS. Tivemos que intervir e forçar o uso de um arquivo JSON estático.
2. **Falta de Contexto:** A IA não sabia que o projeto era para uma disciplina e precisava de dados fictícios. Ela gerou exemplos com dados genéricos que não batiam com as linhas reais do bairro (501, 502, 518, 521).

## 5. Limites da Comparação
Este experimento tem limites. O tempo medido é uma estimativa individual. Além disso, a IA foi usada como uma assistente de "copiloto", e não como geradora autônoma do sistema inteiro. O resultado final é de autoria humana, com a IA atuando na aceleração de tarefas repetitivas.

## 6. Conclusão
A IA é uma ferramenta poderosa para prototipagem rápida, mas **não substitui o domínio técnico do desenvolvedor**. Sem a revisão humana para adequar o código ao escopo do projeto (arquivo local em vez de API) e garantir a segurança dos dados, a entrega não estaria em conformidade com as regras da disciplina.