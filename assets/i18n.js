/* Interface strings + shared helpers (language, theme, storage). */
(function(){
  var S={
    pt:{
      appName:'Britwise',tagline:'Material de estudo e simulados para o Life in the UK Test',menuMaterial:'Material de estudo',menuMaterialD:'Os capítulos do livro oficial, com macetes',menuQuiz:'Quiz',menuQuizD:'601 perguntas · treino, simulado e revisão',menuLang:'Idioma',chooseLang:'Escolha o idioma',back:'Menu',close:'Fechar',openFull:'Abrir no material',inMaterial:'No material',noExcerpt:'Não achei um trecho exato. Abrindo o capítulo.',read5:'lidos',chooseChapter:'Escolha uma parte para estudar',disclaimer:'Baseado no livro oficial do Home Office (3ª edição). Material não oficial.',examFacts:'24 perguntas · 45 min · 75% para passar',
      siteTitle:'Life in the UK – Estudo',material:'Material',quiz:'Quiz',openQuiz:'Abrir o quiz',
      chapters:'Capítulos',search:'Buscar no material (ex.: Magna Carta, 1066, Elgar)',
      noResults:'Nada encontrado para',results:'resultados',read:'Lido',markRead:'Marcar como lido',markUnread:'Desmarcar lido',
      progress:'Progresso de leitura',prev:'Anterior',next:'Próximo',top:'Topo',theme:'Tema claro/escuro',
      font:'Tamanho do texto',print:'Imprimir',inThis:'Nesta parte',
      factQ:'perguntas',factT:'minutos',factP:'acertos para passar',factF:'taxa da prova',
      intro:'Resumo do livro oficial do Home Office (3ª edição), com macetes. Os termos ficam em inglês, como na prova.',
      sec:{c123:'Caps. 1 a 3 – Valores e o que é o Reino Unido',c4:'Cap. 4 – História',c56:'Caps. 5 e 6 – Sociedade, governo e leis',extra:'Detalhes a mais e pegadinhas',cult:'Macetes de cultura'},
      desc:{c123:'Como é a prova, valores, as 4 nações',c4:'Da pré-história até hoje, com as datas',c56:'Religião, festas, esporte, artes, governo e leis',extra:'Detalhes do livro e as pegadinhas',cult:'Ganchos para lembrar nomes da cultura'},
      short:{c123:'Caps. 1–3',c4:'Cap. 4',c56:'Caps. 5–6',extra:'Extras',cult:'Cultura'},
      // quiz
      qTitle:'Quiz – Life in the UK',qIntro:'As perguntas ficam em inglês, como na prova real. As explicações aparecem no idioma escolhido.',
      mode:'Modo',practice:'Treino',practiceD:'Resposta e explicação na hora',exam:'Simulado',examD:'24 perguntas, 45 minutos, nota no fim',
      mistakes:'Meus erros',mistakesD:'Só as perguntas que você errou',
      chooseCh:'Capítulos',all:'Todos',count:'Quantidade',start:'Começar',questions:'perguntas',available:'disponíveis',
      selectTwo:'Escolha DUAS respostas',check:'Responder',nextQ:'Próxima',prevQ:'Anterior',finish:'Terminar',
      correct:'Certo!',wrong:'Errado.',answer:'Resposta',flag:'Marcar para revisar',time:'Tempo',
      result:'Resultado',passed:'Aprovado',failed:'Reprovado',need:'São necessários 75% (18 de 24) para passar.',
      byCh:'Por capítulo',review:'Revisão',onlyWrong:'Mostrar só os erros',showAll:'Mostrar todas',
      again:'Fazer outro',home:'Voltar ao início',history:'Histórico',noHistory:'Nenhum simulado feito ainda.',
      noMistakes:'Você ainda não tem erros salvos. Faça um treino ou simulado primeiro.',clearMistakes:'Limpar erros',
      timeUp:'O tempo acabou.',confirmFinish:'Ainda há perguntas sem resposta. Terminar mesmo assim?',
      chap:'Cap.',yourAns:'Sua resposta',none:'(sem resposta)',keys:'Atalhos: 1–4 escolhem, Enter avança',
      saved:'erros salvos',score:'acertos',quit:'Sair',confirmQuit:'Sair deste quiz? O progresso será perdido.',
      learnMore:'Ver no material'
    },
    es:{
      appName:'Britwise',tagline:'Material de estudio y simulacros para el Life in the UK Test',menuMaterial:'Material de estudio',menuMaterialD:'Los capítulos del libro oficial, con trucos',menuQuiz:'Quiz',menuQuizD:'601 preguntas · práctica, simulacro y repaso',menuLang:'Idioma',chooseLang:'Elige el idioma',back:'Menú',close:'Cerrar',openFull:'Abrir en el material',inMaterial:'En el material',noExcerpt:'No encontré un fragmento exacto. Abriendo el capítulo.',read5:'leídos',chooseChapter:'Elige una parte para estudiar',disclaimer:'Basado en el libro oficial del Home Office (3.ª edición). Material no oficial.',examFacts:'24 preguntas · 45 min · 75 % para aprobar',
      siteTitle:'Life in the UK – Estudio',material:'Material',quiz:'Quiz',openQuiz:'Abrir el quiz',
      chapters:'Capítulos',search:'Buscar en el material (ej.: Magna Carta, 1066, Elgar)',
      noResults:'No se encontró nada para',results:'resultados',read:'Leído',markRead:'Marcar como leído',markUnread:'Desmarcar leído',
      progress:'Progreso de lectura',prev:'Anterior',next:'Siguiente',top:'Arriba',theme:'Tema claro/oscuro',
      font:'Tamaño del texto',print:'Imprimir',inThis:'En esta parte',
      factQ:'preguntas',factT:'minutos',factP:'aciertos para aprobar',factF:'tasa del examen',
      intro:'Resumen del libro oficial del Home Office (3.ª edición), con trucos para memorizar. Los términos quedan en inglés, como en el examen.',
      sec:{c123:'Caps. 1 a 3 – Valores y qué es el Reino Unido',c4:'Cap. 4 – Historia',c56:'Caps. 5 y 6 – Sociedad, gobierno y leyes',extra:'Detalles extra y trampas',cult:'Trucos de cultura'},
      desc:{c123:'Cómo es el examen, valores, las 4 naciones',c4:'De la prehistoria a hoy, con las fechas',c56:'Religión, fiestas, deporte, artes, gobierno y leyes',extra:'Detalles del libro y las trampas',cult:'Ganchos para recordar nombres de la cultura'},
      short:{c123:'Caps. 1–3',c4:'Cap. 4',c56:'Caps. 5–6',extra:'Extras',cult:'Cultura'},
      qTitle:'Quiz – Life in the UK',qIntro:'Las preguntas están en inglés, como en el examen real. Las explicaciones aparecen en el idioma elegido.',
      mode:'Modo',practice:'Práctica',practiceD:'Respuesta y explicación al instante',exam:'Simulacro',examD:'24 preguntas, 45 minutos, nota al final',
      mistakes:'Mis errores',mistakesD:'Solo las preguntas que fallaste',
      chooseCh:'Capítulos',all:'Todos',count:'Cantidad',start:'Empezar',questions:'preguntas',available:'disponibles',
      selectTwo:'Elige DOS respuestas',check:'Responder',nextQ:'Siguiente',prevQ:'Anterior',finish:'Terminar',
      correct:'¡Correcto!',wrong:'Incorrecto.',answer:'Respuesta',flag:'Marcar para revisar',time:'Tiempo',
      result:'Resultado',passed:'Aprobado',failed:'Suspendido',need:'Se necesita un 75 % (18 de 24) para aprobar.',
      byCh:'Por capítulo',review:'Revisión',onlyWrong:'Mostrar solo los errores',showAll:'Mostrar todas',
      again:'Hacer otro',home:'Volver al inicio',history:'Historial',noHistory:'Todavía no hiciste ningún simulacro.',
      noMistakes:'Aún no tienes errores guardados. Haz una práctica o un simulacro primero.',clearMistakes:'Borrar errores',
      timeUp:'Se acabó el tiempo.',confirmFinish:'Quedan preguntas sin responder. ¿Terminar de todos modos?',
      chap:'Cap.',yourAns:'Tu respuesta',none:'(sin respuesta)',keys:'Atajos: 1–4 eligen, Enter avanza',
      saved:'errores guardados',score:'aciertos',quit:'Salir',confirmQuit:'¿Salir de este quiz? Se perderá el progreso.',
      learnMore:'Ver en el material'
    },
    en:{
      appName:'Britwise',tagline:'Study notes and mock tests for the Life in the UK Test',menuMaterial:'Study notes',menuMaterialD:'The official handbook chapters, with memory tricks',menuQuiz:'Quiz',menuQuizD:'601 questions · practice, mock tests and review',menuLang:'Language',chooseLang:'Choose your language',back:'Menu',close:'Close',openFull:'Open in the notes',inMaterial:'In the notes',noExcerpt:"Couldn't find an exact passage. Opening the chapter.",read5:'read',chooseChapter:'Choose a part to study',disclaimer:'Based on the official Home Office handbook (3rd edition). Unofficial study material.',examFacts:'24 questions · 45 min · 75% to pass',
      siteTitle:'Life in the UK – Study',material:'Study notes',quiz:'Quiz',openQuiz:'Open the quiz',
      chapters:'Chapters',search:'Search the notes (e.g. Magna Carta, 1066, Elgar)',
      noResults:'Nothing found for',results:'results',read:'Read',markRead:'Mark as read',markUnread:'Mark as unread',
      progress:'Reading progress',prev:'Previous',next:'Next',top:'Top',theme:'Light/dark theme',
      font:'Text size',print:'Print',inThis:'In this part',
      factQ:'questions',factT:'minutes',factP:'correct to pass',factF:'test fee',
      intro:'A summary of the official Home Office handbook (3rd edition), with memory tricks. Key terms are in English, as on the test.',
      sec:{c123:'Ch. 1–3 – Values and what the UK is',c4:'Ch. 4 – History',c56:'Ch. 5–6 – Society, government and the law',extra:'Extra details and common traps',cult:'Culture memory tricks'},
      desc:{c123:'How the test works, values, the 4 nations',c4:'From prehistory to today, with the dates',c56:'Religion, festivals, sport, arts, government and law',extra:'Handbook details and common traps',cult:'Hooks for remembering cultural names'},
      short:{c123:'Ch. 1–3',c4:'Ch. 4',c56:'Ch. 5–6',extra:'Extras',cult:'Culture'},
      qTitle:'Quiz – Life in the UK',qIntro:'Questions are in English, as in the real test. Explanations appear in the language you choose.',
      mode:'Mode',practice:'Practice',practiceD:'Answer and explanation straight away',exam:'Mock test',examD:'24 questions, 45 minutes, score at the end',
      mistakes:'My mistakes',mistakesD:'Only the questions you got wrong',
      chooseCh:'Chapters',all:'All',count:'Number',start:'Start',questions:'questions',available:'available',
      selectTwo:'Select TWO answers',check:'Answer',nextQ:'Next',prevQ:'Previous',finish:'Finish',
      correct:'Correct!',wrong:'Wrong.',answer:'Answer',flag:'Flag for review',time:'Time',
      result:'Result',passed:'Pass',failed:'Fail',need:'You need 75% (18 out of 24) to pass.',
      byCh:'By chapter',review:'Review',onlyWrong:'Show mistakes only',showAll:'Show all',
      again:'Try another',home:'Back to start',history:'History',noHistory:'No mock tests taken yet.',
      noMistakes:'No saved mistakes yet. Do a practice round or a mock test first.',clearMistakes:'Clear mistakes',
      timeUp:'Time is up.',confirmFinish:'Some questions are unanswered. Finish anyway?',
      chap:'Ch.',yourAns:'Your answer',none:'(no answer)',keys:'Shortcuts: 1–4 to choose, Enter to continue',
      saved:'saved mistakes',score:'correct',quit:'Quit',confirmQuit:'Leave this quiz? Your progress will be lost.',
      learnMore:'See in the notes'
    }
  };
  function store(k,v){try{if(v===undefined){return JSON.parse(localStorage.getItem('lituk.'+k))}localStorage.setItem('lituk.'+k,JSON.stringify(v))}catch(e){return null}}
  function getLang(){
    var q=(location.search.match(/[?&]lang=(pt|es|en)/)||[])[1];
    if(q){store('lang',q);return q}
    var s=store('lang');if(s&&S[s])return s;
    var n=(navigator.language||'en').slice(0,2);return S[n]?n:'en';
  }
  function applyTheme(){var t=store('theme');if(t)document.documentElement.setAttribute('data-theme',t)}
  function toggleTheme(){
    var cur=document.documentElement.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    var n=cur==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);store('theme',n);
  }
  function langSwitch(el,cur,onChange){
    el.innerHTML='';[['pt','PT'],['es','ES'],['en','EN']].forEach(function(p){
      var b=document.createElement('button');b.type='button';b.textContent=p[1];b.lang=p[0];
      b.title={pt:'Português (Brasil)',es:'Español',en:'English'}[p[0]];
      b.setAttribute('aria-pressed',p[0]===cur);b.onclick=function(){onChange(p[0])};el.appendChild(b)});
  }
  applyTheme();
  window.I18N={S:S,store:store,getLang:getLang,toggleTheme:toggleTheme,langSwitch:langSwitch,
    htmlLang:{pt:'pt-BR',es:'es',en:'en'},langNames:{pt:'Português (Brasil)',es:'Español',en:'English'},setLang:function(l){store('lang',l)}};
})();
