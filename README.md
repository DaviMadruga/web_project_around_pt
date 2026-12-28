# Around The U.S.

Galeria de fotos responsiva desenvolvida no curso de Desenvolvimento Web da TripleTen. O perfil e os cartões são carregados da API da TripleTen, que também salva as alterações feitas na página.

## Como executar com o Live Server no VS Code

1. Clone ou baixe o [repositório](https://github.com/DaviMadruga/web_project_around_pt) e abra a pasta do projeto no VS Code.
2. Instale a extensão **Live Server** de Ritwick Dey.
3. Na pasta `src/scripts/`, faça uma cópia de [config.example.js](src/scripts/config.example.js) com o nome `config.local.js` se esse arquivo ainda não existir.
4. Em `config.local.js`, insira seu token da TripleTen entre as aspas de `API_TOKEN` e salve. O Git ignora esse arquivo. Mantenha `config.example.js` sem credenciais.
5. Clique com o botão direito em [src/index.html](src/index.html) e selecione **Open with Live Server**.

O site abrirá no navegador. Mantenha a conexão com a internet para carregar os dados da API e as imagens externas.

**As alterações feitas localmente são salvas na conta associada ao token.** Como o navegador carrega o módulo de configuração, qualquer pessoa com acesso ao site pode ler o token se você publicar esse arquivo. Para uma implantação pública com um token privado, faça as requisições autenticadas em um servidor e mantenha o token nele.

## Funcionalidades

- Editar o nome e a descrição do perfil e trocar o avatar por meio de uma URL.
- Adicionar um lugar com título e URL da imagem. O novo cartão aparece no início da galeria.
- Curtir fotos e remover curtidas.
- Ampliar uma foto com legenda ao clicar na imagem.
- Excluir cartões próprios após confirmar a ação. A lixeira aparece apenas nos cartões do usuário atual.
- Fechar janelas pelo botão de fechar, pela tecla `Esc` ou com um clique fora do conteúdo.

Os formulários validam os campos durante a digitação e desativam o envio enquanto houver erros. Durante o salvamento ou a exclusão, o botão indica o andamento da operação e bloqueia envios repetidos.

## Organização do código

O [HTML](src/index.html) contém os formulários e o modelo dos cartões. A [folha de estilos principal](src/pages/index.css) importa o Normalize.css, a fonte Inter e os estilos dos componentes em [src/blocks/](src/blocks/). O layout usa Flexbox, Grid e media queries, com classes organizadas pela metodologia BEM.

Os módulos JavaScript ficam em [src/scripts/](src/scripts/).

| Módulo | Responsabilidade |
| --- | --- |
| [index.js](src/scripts/index.js) | Inicializa a página e conecta os eventos da interface às chamadas da API. |
| [Api.js](src/scripts/Api.js) | Envia requisições com `fetch` e verifica as respostas HTTP. |
| [UserInfo.js](src/scripts/UserInfo.js) | Lê e atualiza os dados do perfil na página. |
| [Section.js](src/scripts/Section.js) e [Card.js](src/scripts/Card.js) | Montam a galeria e controlam as interações de cada cartão. |
| [FormValidator.js](src/scripts/FormValidator.js) | Exibe erros de validação e controla os botões de envio. |
| [Popup.js](src/scripts/Popup.js) e subclasses | Controlam as janelas de formulário, imagem e confirmação. |

## Se o perfil ou a galeria não carregar

A página usa `Promise.all` para buscar o perfil e os cartões em paralelo. Se uma das requisições falhar, a página deixa de exibir os dados iniciais da API. Abra as ferramentas de desenvolvedor do navegador, procure **Erro ao carregar os dados** no console e confira as respostas de `/users/me` e `/cards/` na aba **Rede**.
