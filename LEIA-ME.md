# Avaliação da IV Caminhada do Amor — como colocar no ar

São duas páginas:

- **index.html**: o questionário, que as pessoas abrem no celular.
- **resultados.html**: o painel ao vivo, para mostrar na TV ou no projetor. Ele já traz o QR code do questionário.

As respostas ficam gravadas numa planilha do Google.

## 1. Planilha e script (Google), uns 10 minutos

1. Entre na sua conta Google e abra **sheets.new**. Dê à planilha o nome "Avaliação IV Caminhada do Amor".
2. No menu, vá em **Extensões > Apps Script**.
3. Apague o código que aparece, cole todo o conteúdo do arquivo **Code.gs** e salve (ícone de disquete).
4. Clique em **Implantar > Nova implantação**.
   - Na engrenagem, escolha o tipo **App da Web**.
   - Em "Executar como", escolha **Eu**.
   - Em "Quem pode acessar", escolha **Qualquer pessoa**.
5. Clique em **Implantar** e autorize o acesso.
   - Se o Google avisar que o app não foi verificado, clique em **Avançado > Acessar (não seguro)**. É o seu próprio script.
6. Copie a **URL do App da Web**, a que termina em **/exec**.

> Se a opção "Qualquer pessoa" não aparecer, só "Qualquer pessoa em franzier.com", é porque o administrador do domínio bloqueia acesso externo. Nesse caso, faça os passos 1 a 6 com uma conta Gmail pessoal.

## 2. Configurar a página, 1 minuto

Abra o arquivo **config.js** num editor de texto e troque `COLE_AQUI_A_URL_DO_APPS_SCRIPT` pela URL copiada. Mantenha as aspas.

## 3. Publicar no GitHub Pages, uns 5 minutos

1. No GitHub, crie um repositório **público** chamado, por exemplo, `avaliacao-caminhada`.
2. Clique em **Add file > Upload files** e envie estes arquivos:
   - index.html
   - resultados.html
   - config.js, já com a URL
   - qrcode.js
   - logo.png
   - logo-branca.png
3. Clique em **Commit changes**.
4. Vá em **Settings > Pages**.
   - Em "Source", escolha **Deploy from a branch**.
   - Em "Branch", escolha **main** e a pasta **/ (root)**.
   - Clique em **Save**.
5. Espere 1 a 2 minutos. Os endereços ficam assim:
   - Questionário: `https://SEU-USUARIO.github.io/avaliacao-caminhada/`
   - Painel: `https://SEU-USUARIO.github.io/avaliacao-caminhada/resultados.html`

Alternativa mais rápida, sem GitHub: em **app.netlify.com/drop**, arraste a pasta com os arquivos.

## 4. Testar antes da reunião

1. Abra o questionário com `?novo=1` no fim do endereço e responda uma vez.
2. Confira se a resposta apareceu na planilha e no painel. O painel se atualiza a cada 5 segundos.
3. Apague a linha de teste na planilha.

Cada celular só consegue enviar uma vez. Para responder de novo no mesmo aparelho, por exemplo em testes, use `?novo=1`.

## Na reunião

1. Abra o **resultados.html** na TV ou no projetor. O QR code aparece no canto superior direito.
2. As pessoas leem o QR code com a câmera do celular, respondem, e o painel atualiza sozinho.
3. Depois da reunião, a planilha fica com todas as respostas, para relatórios e gráficos.
