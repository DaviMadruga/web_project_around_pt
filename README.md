# Around The U.S.

Projeto desenvolvido durante o curso de Desenvolvimento Web da TripleTen. A aplicação apresenta um perfil de usuário e uma galeria de lugares, permitindo editar informações pessoais e interagir com cartões de fotos.

## Funcionalidades

- **Editar perfil:** alterar o nome e a descrição do usuário em um formulário.
- **Adicionar lugares:** criar cartões informando um título e a URL de uma imagem.
- **Curtir fotos:** ativar e desativar a curtida de cada cartão.
- **Excluir cartões:** remover lugares da galeria.
- **Ampliar imagens:** abrir fotos em um pop-up com legenda.
- **Layout responsivo:** adaptar a interface a diferentes tamanhos de tela.

A galeria começa com seis lugares cadastrados no JavaScript.

## Tecnologias utilizadas

- **HTML5:** estrutura da página, formulários e template dos cartões.
- **CSS3:** estilização, Flexbox, Grid Layout e media queries.
- **JavaScript:** manipulação do DOM, eventos e atualização dinâmica da interface.
- **Metodologia BEM:** organização das classes CSS.
- **Fonte Inter:** tipografia da interface.

O projeto utiliza JavaScript puro, sem frameworks ou etapa de compilação.

## Estrutura do projeto

```text
web_project_around_pt/
├── blocks/          # Estilos dos componentes
├── images/          # Avatar, logotipo e ícones
├── pages/
│   └── index.css    # Arquivo principal de estilos
├── scripts/
│   └── index.js     # Interações, pop-ups e cartões
├── index.html       # Estrutura principal da página
└── README.md        # Documentação do projeto
```

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Inicie um servidor local, como a extensão **Live Server**, a partir do arquivo `index.html`.
4. Acesse o endereço fornecido pelo servidor no navegador.

Sirva a pasta do projeto como raiz do servidor, pois o HTML carrega o JavaScript pelo caminho `/scripts/index.js`.

As imagens iniciais da galeria são carregadas de URLs externas e precisam de conexão com a internet.
