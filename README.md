# Britwise – Life in the UK

Site estático para estudar para o **Life in the UK Test**. O material de estudo e o quiz estão em **português (Brasil), espanhol e inglês**.

- `index.html`: o menu inicial, com três opções: **Material de estudo**, **Quiz** e **Idioma**.
- `material.html`: o material de estudo. Tem capítulos, busca, progresso de leitura e modo escuro.
- `quiz.html`: o quiz, com 461 perguntas e três modos: treino, simulado (24 perguntas, 45 min, 75% para passar) e "meus erros".
- As perguntas ficam em inglês, como na prova real. As explicações aparecem no idioma escolhido.

O conteúdo segue o livro oficial do Home Office, *Life in the United Kingdom: A Guide for New Residents* (3ª edição). Este é um material de estudo não oficial.

## Publicar no GitHub Pages (pelo navegador, sem instalar nada)

1. Entre no GitHub e clique em **New repository**. Dê um nome (por exemplo, `life-in-the-uk`), marque **Public** e crie.
2. Na página do repositório, clique em **uploading an existing file**. Arraste **todo o conteúdo desta pasta**, não a pasta em si: `index.html`, `material.html`, `quiz.html`, `manifest.webmanifest` e as pastas `assets`, `content`, `data` e `src`. Clique em **Commit changes**.
3. Vá em **Settings → Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, depois a branch **main**, a pasta **/ (root)**, e clique em **Save**.
4. Espere 1 ou 2 minutos. O link aparece no topo da mesma página: `https://SEU-USUARIO.github.io/life-in-the-uk/`.

Para mandar o link já num idioma, acrescente `?lang=pt`, `?lang=es` ou `?lang=en` ao final do endereço. Para abrir direto no quiz, use `quiz.html?lang=es`; para o material, `material.html?lang=es`.

O site também funciona offline: basta abrir o `index.html` no navegador. No celular, dá para usar "Adicionar à tela de início", e o app aparece com o ícone do Britwise.

## Como editar o conteúdo

O texto fica em `src/`:

| Arquivo | O que é |
| --- | --- |
| `src/pt_*.md`, `src/es_*.md`, `src/en_*.md` | O material, em Markdown, um arquivo por parte (`c123`, `c4`, `c56`, `extra`, `cult`) |
| `src/bank_pt.json` | As perguntas do quiz, com a explicação em português |
| `src/expl_es.json`, `src/expl_en.json` | As explicações em espanhol e em inglês, pelo `id` da pergunta |

Depois de editar, rode `python3 build.py` para gerar de novo `content/*.js` e `data/questions.js`, e envie os arquivos alterados ao GitHub.

Formato de cada pergunta em `bank_pt.json`:

```json
{"id": 0, "c": 2, "q": "Pergunta em inglês", "o": ["A", "B", "C", "D"], "a": [0], "e": "Explicação"}
```

O campo `c` é o capítulo (2 a 6). `a` lista as posições das respostas certas, começando em 0; as perguntas de duas respostas têm dois números.

## O progresso fica salvo onde?

O progresso de leitura, os erros do quiz e o histórico de simulados ficam salvos **no navegador de cada pessoa**, com localStorage. Nada é enviado para servidor nenhum.
