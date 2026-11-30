# Instalação de Pacatuba

Este repositório acompanha o núcleo compartilhado em
`https://github.com/teceudesenvolvo/BluPortalServicosCamaras`. O remoto Git
`platform` referencia esse repositório; `origin` continua sendo o repositório
da instalação de Pacatuba.

## Firebase

O código da matriz lê a configuração Firebase em `src/firebase.js` usando
variáveis `REACT_APP_FIREBASE_*`. Para desenvolvimento, preencha `.env.local`
(ignorado pelo Git). No Vercel, cadastre os mesmos valores em **Settings →
Environment Variables** no projeto de Pacatuba e faça um novo deployment.
Essas variáveis identificam o projeto Firebase usado no navegador; não inclua
service accounts ou segredos em variáveis `REACT_APP_*`.

Cada instalação deve manter seu `.firebaserc` apontando para o próprio projeto.
O arquivo é ignorado pelo Git. Regras, índices, Functions e Storage precisam
ser publicados explicitamente para o projeto Firebase de Pacatuba.

## Identidade da instalação

`src/config.js` seleciona a coleção `pacatuba`. A configuração inicial do
tenant fica em `public/tenant-config.json`; logos e demais dados institucionais
devem permanecer específicos desta instalação. Configure ao menos um e-mail
administrador em `security.rootEmails` antes de executar a validação do tenant.
O tenant config é público e não deve conter senhas ou segredos. O workflow
`.github/workflows/sync-platform.yml` verifica a matriz semanalmente e abre um
pull request para revisão, sem publicar diretamente em produção.

Arquivos locais de tenant, identificação visual e conteúdo local estão listados
no `.gitignore` para que commits do código matriz desta instalação não os
substituam automaticamente. Revise conflitos de personalização em cada PR.
