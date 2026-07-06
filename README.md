# Gerador de Senhas

O **Gerador de Senhas** é uma aplicação web interativa e de alto desempenho para a geração de senhas seguras com uma interface inspirada na estética Cyberpunk / Sci-Fi Terminal. A ferramenta calcula a entropia da senha em tempo real, estima o tempo necessário para quebra por força bruta e mantém um registo local das últimas senhas geradas.

## Funcionalidades

* **Geração Dinâmica com Efeito Scrambling:** Animação estilo matriz que embaralha os caracteres antes de revelar a senha final.
* **Controlo de Parâmetros:** Ajuste de comprimento (8 a 64 caracteres) via slider e filtros de segurança selecionáveis (Maiúsculas, Minúsculas, Números e Símbolos).
* **Garantia de Diversidade:** Garante que pelo menos um caractere de cada conjunto selecionado esteja presente na senha final, seguido de um embaralhamento para evitar padrões previsíveis.
* **Medidor de Segurança Avançado:** Cálculo de entropia em bits e estimativa temporal de quebra baseada em capacidade computacional (ataque de força bruta de 1 Bilhão de tentativas/segundo).
* **Histórico de Logs Local:** Armazenamento persistente das últimas 5 senhas geradas utilizando `localStorage`.
* **Interface Responsiva:** Design otimizado para dispositivos móveis e desktop com uma paleta de cores escura e contrastes em tons de néon.

## Estrutura do Projeto

O projeto é composto por três ficheiros principais:

1.  `index.html`: Define a estrutura semântica da interface, áreas de controlo, exibição de resultados e secção do histórico.
2.  `style.css`: Controla o visual com tipografia monospace (`Courier New`), efeitos de brilho néon, sombras dinâmicas e responsividade.
3.  `main.js`: Contém toda a lógica de criptografia leve, animação de revelação, cálculo de entropia, gestão do histórico e manipulação do DOM.

## Tecnologias Utilizadas

* HTML5 (Estruturação semântica e atributos de acessibilidade ARIA)
* CSS3 (Variáveis nativas, layouts flexíveis e efeitos de transição)
* JavaScript (ES6+, Web Clipboard API e localStorage)

## Como Executar o Projeto

1.  Clone ou descarregue os ficheiros (`index.html`, `style.css`, `main.js`) para uma mesma pasta no seu computador.
2.  Abra o ficheiro `index.html` em qualquer navegador web moderno (Chrome, Firefox, Edge, Safari).
3.  Interaja com os controlos e clique em "INICIAR_GERAÇÃO" para criar senhas robustas instantaneamente.

## Detalhes Técnicos de Segurança

* **Cálculo de Entropia:** Baseado na fórmula $E = L \times \log_2(R)$, onde $L$ é o comprimento da senha e $R$ é o tamanho do conjunto de caracteres disponível (pool size).
* **Classificação de Força:**
    * Abaixo de 50 bits: Vulnerável / Fraca
    * Entre 50 e 80 bits: Segurança Média
    * Acima de 80 bits: Crítica / Forte
