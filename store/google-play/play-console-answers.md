# Respostas para os formulários da Play Console

Respostas para a página **Conteúdo do app**, conferidas com o código da versão 1.1.0. Se o jogo passar a guardar outro dado, mostrar anúncios ou vender algo, revise este arquivo, a política de privacidade e os formulários. Os nomes dos campos podem mudar um pouco na Play Console.

## Respostas rápidas

| Formulário                                         | Resposta                                                                               |
| -------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Política de privacidade                            | `https://lembra-comigo.web.app/privacidade`                                            |
| Anúncios                                           | Não, o app não tem anúncios                                                            |
| Detalhes do login (antes se chamava Acesso ao app) | Não, nenhuma parte é restrita. O login é opcional e só serve para guardar o progresso. |
| Público-alvo                                       | Maiores de 18 anos, sem marcar o bloqueio opcional para menores                        |
| Imagens da loja feitas com IA                      | Sim, nas 10 imagens: as ilustrações são do Google Gemini                               |
| ID de publicidade                                  | Não, o app não usa                                                                     |
| App de notícias                                    | Não                                                                                    |
| App governamental                                  | Não                                                                                    |
| Recursos financeiros                               | O app não oferece recursos financeiros                                                 |

## Apps de saúde

Marque a categoria **Controle do estresse, relaxamento e acuidade mental** (em inglês, _Stress Management, Relaxation, Mental Acuity_). A descrição dela cita jogos de treino mental. Não marque nenhuma categoria médica: o jogo não faz diagnóstico, não trata doenças e não é um dispositivo médico. O mesmo aviso aparece na descrição da loja e em Ajustes, dentro do jogo.

## Classificação do conteúdo

Escolha a categoria **Jogo**.

| Pergunta sobre                                | Resposta                                                                           |
| --------------------------------------------- | ---------------------------------------------------------------------------------- |
| Violência, medo, sexo, nudez, palavrões       | Não                                                                                |
| Drogas ilegais, bebida alcoólica e tabaco     | Não                                                                                |
| Medicamentos                                  | Sim, só referência e raramente, por causa do item Remédio do jogo Lista de compras |
| Jogos de azar                                 | Não                                                                                |
| Conversa ou troca de conteúdo entre jogadores | Não                                                                                |
| Compartilha a localização com outras pessoas  | Não                                                                                |
| Compras digitais                              | Não                                                                                |

Mandar a imagem da semana para a família não conta como troca de conteúdo, porque ela sai por outro aplicativo, como o WhatsApp.

A loja do jogo não conta como compra digital: ela só aceita amendoins, que se ganham jogando e não se compram com dinheiro. O baú do treino sempre traz a mesma quantidade, sem sorteio.

Com essas respostas, o jogo ficou **Livre** no Brasil e na América do Norte, PEGI 3 na Europa e 12+ na Coreia do Sul. Se entrar algo novo no jogo que mude uma resposta, envie um novo questionário.

## Segurança dos dados

| Pergunta                                              | Resposta                                                              |
| ----------------------------------------------------- | --------------------------------------------------------------------- |
| O app coleta ou compartilha dados dos tipos listados? | Sim                                                                   |
| Os dados são criptografados em trânsito?              | Sim                                                                   |
| Como as pessoas criam conta?                          | OAuth (login com o Google)                                            |
| Link para apagar a conta                              | `https://lembra-comigo.web.app/apagar-conta`                          |
| Dá para apagar dados sem apagar a conta?              | Sim, no jogo, em Ajustes > Zerar jogo                                 |
| Link para apagar só os dados                          | `https://lembra-comigo.web.app/privacidade` (explica o passo a passo) |

Marque estes quatro tipos de dado e nenhum outro:

| Tipo de dado                                        | Coletado | Compartilhado | Opcional | Finalidade                                    |
| --------------------------------------------------- | -------- | ------------- | -------- | --------------------------------------------- |
| Informações pessoais > Nome                         | Sim      | Não           | Sim      | Gerenciamento da conta                        |
| Informações pessoais > Endereço de e-mail           | Sim      | Não           | Sim      | Gerenciamento da conta                        |
| Informações pessoais > IDs do usuário               | Sim      | Não           | Sim      | Funcionalidade do app, gerenciamento da conta |
| Atividade no app > Outras ações (progresso no jogo) | Sim      | Não           | Sim      | Funcionalidade do app                         |

Em todos, responda que o dado **não** é processado de forma temporária, porque fica guardado.

Por que essas respostas:

- **Opcional:** os dados só saem do celular quando a pessoa entra com o Google, e o jogo funciona sem isso.
- **Não compartilhado:** o Firebase guarda os dados em nome do jogo, como prestador de serviço, e o Google não conta isso como compartilhamento.
- **Fotos fica desmarcado:** o jogo não lê nem envia fotos. O Firebase só recebe do Google o endereço da foto de perfil, e a política de privacidade informa isso.

## Publicação

Configuração usada na versão 1.0.0:

| Item                      | Escolha                                                         |
| ------------------------- | --------------------------------------------------------------- |
| Faixa                     | Produção, sem teste interno                                     |
| Países                    | Só o Brasil                                                     |
| Publicação gerenciada     | Desativada: a versão entra no ar sozinha quando a Google aprova |
| Google Play Games para PC | Ativado, ainda não testado no computador                        |
