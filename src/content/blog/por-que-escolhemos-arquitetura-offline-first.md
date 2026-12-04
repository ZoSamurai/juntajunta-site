---
title: "Por que o JuntaJunta funciona 100% offline e nunca pede a senha do seu banco"
description: "Entenda a arquitetura local-first do JuntaJunta: cofre SQLCipher AES-256, chave protegida pelo Android Keystore, backups .jujucry e zero servidores observando seus gastos."
pubDate: 2026-12-01
author: "Gabriel de Paula"
category: "Privacidade & Segurança"
readingTime: "5 min de leitura"
featured: false
keywords:
  - "arquitetura offline-first"
  - "privacidade financeira"
  - "SQLCipher AES-256"
  - "Android Keystore"
  - "app financeiro sem senha do banco"
  - "JuntaJunta"
---

Quando você procura um aplicativo de organização financeira na loja de apps, quase todos pedem a mesma coisa logo na primeira tela: crie uma conta, informe seu e-mail, aceite termos extensos de compartilhamento de dados e, em muitos casos, conecte seu banco ou aceite anúncios direcionados ao seu perfil de consumo.

O **JuntaJunta** nasceu justamente para ser o oposto disso. Ele foi projetado desde a primeira linha de código para ser **100% offline-first**, sem servidores próprios, sem cadastro obrigatório e sem anúncios.

## O problema de colocar sua vida financeira na nuvem de terceiros

Seu extrato financeiro conta mais sobre você do que quase qualquer outro dado pessoal: onde você mora, onde almoça, quanto ganha, que remédios compra e em quais momentos do mês fica apertado.

Quando um aplicativo envia esses dados para servidores externos, três riscos aparecem automaticamente:

1. **Vazamento de banco de dados:** servidores centralizados são alvos constantes de invasões. Se o dado não existe no servidor, ele não pode vazar de lá.
2. **Perfilamento e anúncios:** aplicativos gratuitos mantidos por publicidade ou venda de crédito têm incentivo direto para transformar suas dificuldades financeiras em oferta de empréstimo.
3. **Dependência de plataforma:** se a empresa fecha as portas ou muda o preço da assinatura mensal, você perde o acesso ao seu próprio histórico.

## Como o JuntaJunta protege seus dados no seu aparelho

Em vez de guardar seus números em um servidor remoto, o JuntaJunta transforma o seu próprio Android em um cofre pessoal:

- **Banco de dados cifrado em disco (SQLCipher AES-256):** cada lançamento, caixinha e gasto fixo é armazenado em um banco SQLite criptografado localmente.
- **Chave protegida por hardware (Android Keystore):** a chave criptográfica do cofre é custodiada pelo subsistema de segurança do próprio dispositivo.
- **Bloqueio por biometria:** você pode proteger a abertura do aplicativo com impressão digital ou reconhecimento facial nativos do Android.
- **Integridade contábil com HMAC-SHA256:** os cálculos são feitos em centavos inteiros (evitando erros de arredondamento de ponto flutuante) com trilha de auditoria verificável.

## E se eu trocar de celular? Backup soberano sob o seu controle

Funcionar offline não significa ficar vulnerável caso perca ou troque o telefone. O JuntaJunta separa **armazenamento do dia a dia** de **cópia de segurança**:

- **Snapshots locais `.jujucry` (no JuntaJunta Gratuito e no JuntaJunta Completo):** você gera um arquivo criptografado com **AES-256-GCM** protegido pela sua **Senha Mestra** e guarda onde quiser — computador, pendrive ou gerenciador de senhas.
- **Backup automático no Google Drive (no JuntaJunta Completo):** sincronização opcional direto na pasta privada oculta (`appDataFolder`) da sua própria Conta Google. O arquivo já sai cifrado do aparelho e o app não tem permissão para ler nenhum outro arquivo do seu Drive.

## Por que não exigimos cadastro nem senha bancária?

Porque o **JuntaJunta** é uma ferramenta pessoal de organização — **não é banco, não é instituição financeira e não movimenta dinheiro real**.

Você não precisa entregar credenciais do seu banco para saber quanto falta para quitar um parcelamento ou quanto já guardou na caixinha da viagem. Quando quiser trazer lançamentos em lote, basta importar um arquivo `.ofx` ou `.csv` localmente, no momento em que você escolher.

## Privacidade como arquitetura, não como promessa

É fácil escrever em uma política de privacidade que "levamos seus dados a sério". Muito mais sólido é construir um aplicativo que **tecnicamente não consegue coletar seus dados** porque não possui servidor para recebê-los.

Se quiser conhecer os detalhes técnicos e jurídicos de como o app trata permissões, backups e exclusão de dados, você pode consultar nossa [Política de Privacidade](/juntajunta-site/privacidade.html) e o guia de [Exclusão de Dados](/juntajunta-site/exclusao.html) a qualquer momento.
