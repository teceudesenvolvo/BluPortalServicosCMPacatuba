# Portal de Serviços — Câmara Municipal de Pacatuba

Esta instalação acompanha o código-base mantido em
[`BluPortalServicosCamaras`](https://github.com/teceudesenvolvo/BluPortalServicosCamaras).
As atualizações do núcleo chegam por pull request para revisão antes de serem
incorporadas. A identidade, o projeto Firebase e as variáveis de implantação
continuam específicos de Pacatuba.

## Desenvolvimento local

Requer Node.js 22 ou versão LTS compatível.

```bash
npm install
npm start
```

O portal abre em `http://localhost:3000`. Configure o Firebase desta Câmara em
`.env.local`, usando os nomes do [`.env.example`](.env.example). As variáveis
`REACT_APP_*` são incorporadas ao bundle do navegador; não use essas variáveis
para service accounts, senhas ou segredos de backend.

## Implantação no Vercel

No projeto Vercel de Pacatuba, acesse **Settings → Environment Variables** e
configure os valores do app Web Firebase de Pacatuba para cada ambiente
utilizado (Production, Preview e Development). Depois de alterar variáveis,
faça um novo deployment. A configuração Firebase está documentada em
[`docs/firebase-vercel-clones.md`](docs/firebase-vercel-clones.md).

## Atualizações da matriz

O workflow `.github/workflows/sync-platform.yml` verifica atualizações
semanalmente e pode ser executado manualmente no GitHub Actions. Ele propõe
um pull request; revise mudanças, migrações, configuração tenant e build antes
de incorporar. A sincronização não publica o site nem serviços Firebase.

As personalizações desta instalação e a configuração Firebase estão descritas
em [`docs/INSTALACAO_PACATUBA.md`](docs/INSTALACAO_PACATUBA.md). Arquivos
`.env.local` e `.firebaserc` são locais e ignorados pelo Git. Antes de publicar
Functions, regras, índices ou Storage, selecione explicitamente o projeto
Firebase de Pacatuba.
