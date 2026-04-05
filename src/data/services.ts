export type ServiceItem = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  heroImage: string;
  summary: string;
  lead: string;
  cta: string;
  priority: 1 | 2 | 3;
  fitCases: string[];
  narrative: string[];
  stakes: string[];
  audiences: string[];
  highlights: string[];
  subservices: string[];
  proofPoints: { value: string; label: string }[];
  references: { title: string; description: string }[];
  proofStories: {
    image: string;
    alt: string;
    eyebrow: string;
    title: string;
    description: string;
  }[];
  faqs: { question: string; answer: string }[];
};

export const services: ServiceItem[] = [
  {
    slug: "regularizacao-fundiaria",
    name: "Regularizacao Fundiaria e Parcelamento",
    shortName: "Regularizacao",
    eyebrow: "Volume e porta de entrada",
    heroImage: "/assets/images/regularizacao-hero.webp",
    summary:
      "Da medicao a documentacao, a Autha conduz a regularizacao com suporte tecnico e juridico integrado.",
    lead:
      "Para quem precisa destravar patrimonio, organizar documentacao e reduzir burocracia com seguranca.",
    cta: "Fale com um especialista no WhatsApp",
    priority: 1,
    fitCases: [
      "Quando a area existe fisicamente, mas ainda nao esta segura ou bem enquadrada no papel.",
      "Quando REURB, usucapiao, retificacao ou parcelamento exigem um processo menos fragmentado.",
      "Quando o cliente precisa de um unico time organizando leitura tecnica, documentacao e encaminhamento.",
    ],
    narrative: [
      "A Autha conduz regularizacao urbana e rural, parcelamento do solo, desmembramentos e loteamentos combinando leitura tecnica, documentacao e interface com cartorios, prefeituras e demais envolvidos.",
      "O objetivo nao e entregar uma medicao isolada. E organizar o processo inteiro para que o patrimonio deixe de ficar travado entre exigencias, duvidas de divisa e etapas dispersas.",
    ],
    stakes: [
      "Matricula, registro ou documentacao que impedem venda, financiamento, sucessao ou uso pleno do imovel.",
      "Exigencias de cartorio e prefeitura que se acumulam quando nao ha coordenacao tecnica e documental.",
      "Divisas, memoriais e plantas desalinhados com a realidade fisica da area.",
    ],
    audiences: [
      "Proprietario rural",
      "Proprietario urbano",
      "Incorporador imobiliario",
      "Escritorio de advocacia",
    ],
    highlights: [
      "Equipe propria de engenharia com suporte juridico integrado",
      "Atuacao ponta a ponta do levantamento a entrega documental",
      "Linguagem consultiva para casos urbanos e rurais",
    ],
    subservices: [
      "REURB, usucapiao e retificacao de area",
      "Loteamentos, desmembramentos e remembramentos",
      "Georreferenciamento rural e urbano",
      "Memoriais, ART e documentacao tecnica completa",
    ],
    proofPoints: [
      { value: "107+", label: "Projetos em andamento" },
      { value: "R$ 150 mil+", label: "Projetos de regularizacao mapeados no acervo" },
      { value: "Zero burocracia", label: "Enquadramento de proposta da Autha" },
    ],
    references: [
      {
        title: "107+ projetos em andamento",
        description: "Volume ativo que reforca repertorio pratico e constancia operacional em casos fundiarios.",
      },
      {
        title: "R$ 150 mil+ em regularizacao",
        description: "Base comercial mostra demanda real e ticket relevante para uma frente de alta recorrencia.",
      },
      {
        title: "Do levantamento a escritura",
        description: "Equipe propria com juridico integrado reduz fragmentacao e tira o peso operacional do cliente.",
      },
    ],
    proofStories: [
      {
        image: "/assets/proof/levantamento-campo.webp",
        alt: "Profissional da Autha executando levantamento em campo para base fundiaria.",
        eyebrow: "Base fundiaria",
        title: "Leitura real da area antes da papelada",
        description: "Regularizacao forte comeca quando a medicao e a verificacao de campo deixam de ser tratadas como mera formalidade.",
      },
      {
        image: "/assets/proof/gnss-campo.webp",
        alt: "Receptor GNSS posicionado em campo durante operacao de precisao da Autha.",
        eyebrow: "Precisao aplicada",
        title: "Divisa, memorial e documento no mesmo raciocinio",
        description: "A prova tecnica ganha valor quando ja nasce preparada para dialogar com cartorio, prefeitura e documentacao.",
      },
    ],
    faqs: [
      {
        question: "A Autha cuida apenas da medicao?",
        answer:
          "Nao. A proposta da Autha e conduzir o processo com visao tecnica e documental, reduzindo o atrito do cliente.",
      },
      {
        question: "Esse servico serve para area urbana e rural?",
        answer:
          "Sim. A abordagem e ajustada ao tipo de terreno, ao problema documental e ao orgao envolvido.",
      },
    ],
  },
  {
    slug: "regularizacoes-complexas",
    name: "Regularizacoes Complexas e Mediacao",
    shortName: "Mediacao",
    eyebrow: "Urgencia e casos sensiveis",
    heroImage: "/assets/images/mediacao-hero.webp",
    summary:
      "Casos de conflito, divisa e impasse fundiario tratados com criterio tecnico, leitura ampla e atuacao integrada.",
    lead:
      "Para quando o problema nao cabe em solucoes superficiais e precisa de profundidade real.",
    cta: "Agende um diagnostico tecnico",
    priority: 1,
    fitCases: [
      "Quando ha conflito de divisa, sobreposicao, invasao ou leitura antiga inconclusiva.",
      "Quando a disputa ja desgastou as partes e a prova tecnica precisa reorganizar o dialogo.",
      "Quando o caso pede criterio antes de escalar para litigio longo, caro e dificil de reverter.",
    ],
    narrative: [
      "A Autha atua ao mesmo tempo na camada tecnica e na camada juridica das regularizacoes complexas, especialmente quando o caso envolve confrontantes, origem registral confusa, prefeitura ou incorporadores.",
      "A mediacao extrajudicial entra para esclarecer duvidas, reduzir atritos e criar base tecnica reproduzivel antes que o conflito se torne apenas disputa de narrativa.",
    ],
    stakes: [
      "Conflitos de divisa que aumentam desgaste, custo e tempo quando entram em espiral.",
      "Sobreposicoes, invasoes ou retificacoes controvertidas que nao se resolvem com leitura superficial.",
      "Casos em que um acordo so se sustenta se a prova tecnica for clara para todas as partes.",
    ],
    audiences: [
      "Proprietario em conflito",
      "Sindicato ou condominio",
      "Incorporadora",
      "Advogado",
    ],
    highlights: [
      "Atuacao tecnica e juridica no mesmo raciocinio",
      "Metodo para reduzir duvida e evitar escalada de conflito",
      "Prova tecnica como base de confianca entre as partes",
    ],
    subservices: [
      "Mediacao extrajudicial de conflitos fundiarios",
      "Regularizacoes com sobreposicao, invasao ou impasse",
      "Desdobramentos complexos e revisao de divisas",
      "Atuacao tecnica para destravar negociacoes",
    ],
    proofPoints: [
      { value: "R$ 7 mi", label: "Recuperados em caso ambiental complexo" },
      { value: "Metodo proprio", label: "Leitura tecnica aplicada a impasses" },
      { value: "Antes do processo", label: "Foco em resolucao extrajudicial" },
    ],
    references: [
      {
        title: "Tecnica + juridico no mesmo fluxo",
        description: "A mediacao ganha velocidade quando a leitura tecnica e o encaminhamento caminham juntos desde o inicio.",
      },
      {
        title: "AuthaGrid como prova imparcial",
        description: "Metodo reproduzivel ajuda a reduzir subjetividade em disputas de divisa e leitura historica.",
      },
      {
        title: "Resolver antes de judicializar",
        description: "A frente foi pensada para reduzir tempo, desgaste e custo sempre que houver espaco tecnico para acordo.",
      },
    ],
    proofStories: [
      {
        image: "/assets/proof/levantamento-campo.webp",
        alt: "Profissional da Autha em campo durante verificacao tecnica de divisa.",
        eyebrow: "Conflito no territorio",
        title: "A disputa precisa de base tecnica visivel",
        description: "Mediacao so ganha tracao quando ha leitura concreta do territorio e nao apenas tese abstrata de cada parte.",
      },
      {
        image: "/assets/proof/drone-missao.webp",
        alt: "Drone em missao sobre area rural para suporte tecnico a regularizacao complexa.",
        eyebrow: "Prova reproduzivel",
        title: "Captura robusta para reduzir subjetividade",
        description: "Levantamento e captura entram para tornar a discussao mais objetiva e mais dificil de contestar.",
      },
    ],
    faqs: [
      {
        question: "A mediacao substitui processo judicial?",
        answer:
          "Nem sempre. Mas pode reduzir tempo, custo e desgaste quando ha espaco tecnico para construir consenso.",
      },
      {
        question: "O que diferencia a Autha nesse tipo de caso?",
        answer:
          "A combinacao de leitura tecnica profunda, criterio metodologico e capacidade de traduzir isso em caminho pratico.",
      },
    ],
  },
  {
    slug: "infraestrutura-bim",
    name: "Infraestrutura, Terraplanagem e BIM",
    shortName: "Infraestrutura BIM",
    eyebrow: "Projeto e eficiencia de obra",
    heroImage: "/assets/images/infraestrutura-hero.webp",
    summary:
      "Projetos de infraestrutura com leitura de terreno, compatibilizacao e precisao de execucao.",
    lead:
      "Para obras e empreendimentos que precisam de previsibilidade, economia e rigor tecnico antes do canteiro.",
    cta: "Solicite um diagnostico tecnico",
    priority: 2,
    fitCases: [
      "Quando obra ou empreendimento dependem de base topografica robusta para decidir bem.",
      "Quando terraplanagem, drenagem e geometria precisam ser compatibilizadas antes da execucao.",
      "Quando o custo de erro em projeto ou canteiro e maior do que o custo de aprofundar a leitura.",
    ],
    narrative: [
      "A Autha desenvolve projetos de infraestrutura, estradas, drenagem e terraplanagem combinando levantamento centimetrico com leitura de projeto. Isso permite compatibilizar o terreno real antes do canteiro.",
      "BIM e LiDAR nao entram como vitrine. Entram para reduzir retrabalho, refinar geometria, antecipar conflito de interferencia e melhorar eficiencia economica do projeto.",
    ],
    stakes: [
      "Obras que comecam com base imprecisa e pagam caro por erro de execucao.",
      "Terraplanagem, drenagem e geometria sem compatibilizacao suficiente entre projeto e terreno real.",
      "Empreendimentos em que a economia relevante aparece antes da obra, e nao depois do problema.",
    ],
    audiences: [
      "Prefeitura",
      "Construtora",
      "Empresa agroindustrial",
      "Incorporador imobiliario",
    ],
    highlights: [
      "Integra LiDAR, leitura de terreno e modelagem de projeto",
      "Reduce risco de erro por imprecisao de base",
      "Capacidade de compatibilizar engenharia e viabilidade",
    ],
    subservices: [
      "Projetos de estradas e terraplanagem",
      "Modelagem BIM aplicada a infraestrutura",
      "Projetos de drenagem e urbanizacao",
      "Analise de eficiencia e leitura de obra",
    ],
    proofPoints: [
      { value: "R$ 200 mil", label: "Economia media em case de terraplanagem" },
      { value: "30-50%", label: "Economia em cenarios viaveis" },
      { value: "LiDAR", label: "Base centimetrica para decisao" },
    ],
    references: [
      {
        title: "R$ 200 mil economizados",
        description: "Caso de terraplanagem em que a leitura correta do terreno mudou a decisao de projeto antes da execucao.",
      },
      {
        title: "30-50% em cenarios viaveis",
        description: "A promessa e sempre condicionada ao cenario do projeto, mas mostra o impacto real da compatibilizacao bem feita.",
      },
      {
        title: "Projetos relevantes em Chapeco",
        description: "Terraplanagem do Presidio Regional e dos mercados VIA reforcam repertorio aplicado a obra real.",
      },
    ],
    proofStories: [
      {
        image: "/assets/proof/drone-controller.webp",
        alt: "Controle de drone com telemetria durante leitura tecnica de infraestrutura.",
        eyebrow: "Telemetria em obra",
        title: "O terreno real entra na decisao cedo",
        description: "Telemetria e captura precisa ajudam a evitar que a obra descubra no canteiro um problema que ja podia ter sido resolvido no projeto.",
      },
      {
        image: "/assets/proof/drone-missao.webp",
        alt: "Drone executando missao automatizada para levantamento de area de infraestrutura.",
        eyebrow: "Compatibilizacao",
        title: "LiDAR e BIM so importam quando economizam erro",
        description: "A sofisticacao vale quando reduz retrabalho, melhora geometria e aumenta previsibilidade antes da execucao.",
      },
    ],
    faqs: [
      {
        question: "BIM entra em qualquer projeto?",
        answer:
          "Nao como exibicao. Entra quando melhora compatibilizacao, previsibilidade e capacidade de decisao.",
      },
    ],
  },
  {
    slug: "ambiental-analise-territorial",
    name: "Ambiental e Analise Territorial 360",
    shortName: "Ambiental",
    eyebrow: "Leitura multidisciplinar",
    heroImage: "/assets/images/ambiental-hero.webp",
    summary:
      "Analise ambiental e territorial com cruzamento de dados topograficos, hidricos e geologicos.",
    lead:
      "Para propriedades e empreendimentos onde risco ambiental e valor patrimonial se cruzam.",
    cta: "Agende uma analise 360",
    priority: 2,
    fitCases: [
      "Quando restricao ambiental, APP ou nascente impactam diretamente a viabilidade do imovel.",
      "Quando o caso precisa cruzar topografia, hidrologia, geologia e ocupacao real da area.",
      "Quando licenciamento, revisao ou defesa tecnica dependem de leitura territorial completa.",
    ],
    narrative: [
      "A frente ambiental da Autha combina dados topograficos, geologicos e hidricos para esclarecer a condicao real de uma area, principalmente quando APP, nascente ou embargo colocam valor patrimonial em risco.",
      "Nao se trata apenas de licenciar. Trata-se de reduzir incerteza tecnica em casos onde a leitura simplificada do territorio costuma produzir erro, bloqueio ou perda de valor.",
    ],
    stakes: [
      "Areas embargadas ou restritas que podem estar sendo interpretadas de forma incompleta.",
      "APPs, nascentes e licenciamento exigindo leitura territorial mais profunda do que um parecer superficial.",
      "Decisoes patrimoniais e produtivas travadas por duvidas ambientais mal enquadradas.",
    ],
    audiences: [
      "Proprietario rural",
      "Incorporador",
      "Municipio",
      "Produtor agropecuario",
    ],
    highlights: [
      "Leitura integrada de territorio e restricao",
      "Capacidade de provar a natureza real da area",
      "Suporte para licenciamento e revisao de APP",
    ],
    subservices: [
      "Analise ambiental 360",
      "Delimitacao de APP e nascentes",
      "Licenciamento ambiental",
      "Leitura tecnica de areas embargadas",
    ],
    proofPoints: [
      { value: "R$ 7 mi", label: "Recuperados em desagravo de APP" },
      { value: "360°", label: "Analise territorial multidisciplinar" },
      { value: "Criterio", label: "Leitura baseada em dados cruzados" },
    ],
    references: [
      {
        title: "R$ 7 milhoes recuperados",
        description: "Caso emblematico em que a Autha comprovou que uma area embargada podia voltar a ser tratada como utilizavel.",
      },
      {
        title: "Topografia + geologia + hidrologia",
        description: "O diferencial aparece quando a leitura ambiental deixa de ser isolada e passa a ser territorial.",
      },
      {
        title: "Historico de uso do solo",
        description: "AuthaGrid tambem pode apoiar reconstituicao historica para qualificar defesa e enquadramento ambiental.",
      },
    ],
    proofStories: [
      {
        image: "/assets/proof/levantamento-campo.webp",
        alt: "Equipe da Autha em operacao de campo para leitura ambiental de area sensivel.",
        eyebrow: "Area sensivel",
        title: "Quando o territorio precisa ser lido com mais camadas",
        description: "Casos ambientais exigem leitura em campo e cruzamento tecnico, nao apenas uma delimitacao apressada.",
      },
      {
        image: "/assets/proof/drone-missao.webp",
        alt: "Drone em missao sobre territorio rural para analise ambiental.",
        eyebrow: "Analise 360",
        title: "A captura ajuda a esclarecer o que esta em jogo",
        description: "Imagem, relevo, hidrologia e ocupacao real precisam entrar no mesmo raciocinio para reduzir erro de enquadramento.",
      },
    ],
    faqs: [
      {
        question: "A Autha atua apenas em campo ambiental?",
        answer:
          "Nao. A empresa cruza leitura ambiental com engenharia territorial para sustentar decisao e valor patrimonial.",
      },
    ],
  },
  {
    slug: "assistencia-tecnica-pericias",
    name: "Assistencia Tecnica e Pericias",
    shortName: "Pericias",
    eyebrow: "Profundidade metodologica",
    heroImage: "/assets/images/pericias-hero.webp",
    summary:
      "Defesas tecnicas, laudos e analises periciais para casos que exigem robustez metodologica.",
    lead:
      "Para disputas e processos onde a qualidade da leitura tecnica muda o desfecho.",
    cta: "Fale com nosso corpo tecnico",
    priority: 3,
    fitCases: [
      "Quando laudo, parecer ou defesa tecnica precisam de metodo acima da media do mercado.",
      "Quando ha mapas antigos, bases conflitantes ou necessidade de reconstituicao tecnica detalhada.",
      "Quando processo judicial ou extrajudicial depende de prova melhor estruturada e defensavel.",
    ],
    narrative: [
      "A Autha presta assistencia tecnica judicial e extrajudicial com pareceres, contralaudos, avaliacoes e reconstituicoes que precisam suportar confronto tecnico serio.",
      "Aqui a diferenca esta na profundidade metodologica: uso de AuthaGrid, estatica avancada e leitura cartografica para desmontar fragilidade analitica e sustentar tese com mais robustez.",
    ],
    stakes: [
      "Laudos frageis ou superficiais que deixam margem para interpretacao e contestacao.",
      "Mapas antigos, bases conflitantes e historicos documentais que exigem reconstituicao com rigor.",
      "Processos em que o desfecho depende da qualidade da prova tecnica, nao apenas de opiniao.",
    ],
    audiences: [
      "Advogado imobiliario",
      "Parte em litigio",
      "Judiciario",
      "Promotoria",
    ],
    highlights: [
      "Uso do AuthaGrid como prova de criterio proprio",
      "Apoio a contralaudos e leitura de mapas antigos",
      "Profundidade tecnica acima da media",
    ],
    subservices: [
      "Assistencia tecnica judicial",
      "Laudos e pareceres periciais",
      "Avaliacao ABNT",
      "Reconstituicao tecnica de divisas e bases antigas",
    ],
    proofPoints: [
      { value: "7 algoritmos", label: "Base metodologica do AuthaGrid" },
      { value: "Alta margem", label: "Frente orientada por densidade tecnica" },
      { value: "Metodo", label: "Prova e defesa melhor estruturadas" },
    ],
    references: [
      {
        title: "7 algoritmos de ML",
        description: "AuthaGrid reforca a capacidade de reconstituir alinhamentos e divisas com criterio reproduzivel.",
      },
      {
        title: "13+ anos no setor publico",
        description: "Repertorio institucional ajuda a ler base historica, contexto urbano e origem de inconsistencias.",
      },
      {
        title: "Avaliacoes ABNT recorrentes",
        description: "A frente tambem sustenta laudos e pareceres patrimoniais em ambiente de exigencia tecnica elevada.",
      },
    ],
    proofStories: [
      {
        image: "/assets/proof/gnss-campo.webp",
        alt: "Base GNSS em campo durante captura para pericia e assistencia tecnica.",
        eyebrow: "Base defensavel",
        title: "Metodo robusto com lastro operacional",
        description: "Defesa tecnica forte precisa mostrar que a prova nao nasceu apenas de escritorio, mas de captura e criterio consistentes.",
      },
      {
        image: "/assets/proof/drone-controller.webp",
        alt: "Controle de drone com telemetria ativa durante operacao tecnica da Autha.",
        eyebrow: "Leitura critica",
        title: "A tecnologia entra para sustentar contestacao",
        description: "Telemetria, captura e metodologia ajudam a desmontar analises frageis e a reforcar contralaudos mais consistentes.",
      },
    ],
    faqs: [
      {
        question: "A Autha atua so como perito?",
        answer:
          "A frente inclui assistencia tecnica, pareceres, leitura critica e defesa metodologica de casos complexos.",
      },
    ],
  },
  {
    slug: "mapeamento-cartografia",
    name: "Mapeamento com Drone e LiDAR",
    shortName: "Mapeamento",
    eyebrow: "Escala e capacidade operacional",
    heroImage: "/assets/images/mapeamento-hero.webp",
    summary:
      "Mapeamento aereo e cartografia de alta precisao para municipios, concessionarias e grandes operacoes.",
    lead:
      "Para quando escala, precisao e leitura urbana ou territorial precisam andar juntas.",
    cta: "Fale com o time de mapeamento",
    priority: 3,
    fitCases: [
      "Quando a operacao exige cobertura ampla com precisao, consistencia e velocidade de captura.",
      "Quando municipio, concessionaria ou grande area precisam de base para planejar e priorizar.",
      "Quando drone, LiDAR e cartografia precisam virar informacao util para decisao real.",
    ],
    narrative: [
      "A Autha atua em mapeamento aereo, cartografia e digitalizacao 3D com escala operacional rara para o setor, convertendo captura em modelos, ortomosaicos, nuvens de pontos e bases cartograficas utilizaveis.",
      "O valor da frente nao esta apenas no voo. Esta na capacidade de transformar imagem e ponto em leitura urbana, territorial e decisoria para municipios, concessionarias e grandes operacoes.",
    ],
    stakes: [
      "Planejamento urbano ou territorial conduzido sobre base desatualizada ou incompleta.",
      "Grandes areas que exigem velocidade de captura sem perder consistencia geometrica.",
      "Projetos e operacoes que precisam de cartografia util, nao apenas de imagem bonita.",
    ],
    audiences: [
      "Prefeitura",
      "Governo estadual",
      "Concessionarias",
      "Grandes empreendimentos",
    ],
    highlights: [
      "600+ cidades mapeadas",
      "Operacao com drone enterprise e LiDAR",
      "Capacidade de transformar captura em base de decisao",
    ],
    subservices: [
      "Aerolevantamento e ortomosaico",
      "LiDAR e nuvem de pontos",
      "Modelos digitais de terreno",
      "Cartografia urbana e saneamento 3D",
    ],
    proofPoints: [
      { value: "600+", label: "Cidades mapeadas" },
      { value: "30.000 ha", label: "Mapeados por drone" },
      { value: "DJI + RTK", label: "Operacao enterprise" },
    ],
    references: [
      {
        title: "600+ cidades mapeadas",
        description: "Escala acumulada que diferencia a Autha nacionalmente em experiencia operacional de campo e cartografia.",
      },
      {
        title: "24 municipios atualizados",
        description: "Base cartografica efetivamente renovada para apoiar planejamento, gestao e decisao publica.",
      },
      {
        title: "Pioneirismo com AMOSC",
        description: "Primeira associacao do Brasil a mapear todo o territorio com drone, reforcando capacidade e pioneirismo.",
      },
    ],
    proofStories: [
      {
        image: "/assets/proof/drone-controller.webp",
        alt: "Controle de drone com missao automatizada em tela durante operacao de mapeamento.",
        eyebrow: "Missao ativa",
        title: "Cartografia com controle operacional real",
        description: "O valor do mapeamento aparece quando a operacao tem telemetria, padrao e capacidade de escala.",
      },
      {
        image: "/assets/proof/drone-missao.webp",
        alt: "Drone em voo sobre area territorial para captura cartografica.",
        eyebrow: "Escala territorial",
        title: "Captura em grande area sem perder criterio",
        description: "A Autha combina cobertura ampla com consistencia suficiente para transformar dado bruto em base decisoria.",
      },
    ],
    faqs: [
      {
        question: "Esse servico e so para governo?",
        answer:
          "Nao. Ele e especialmente forte para municipios e grandes operacoes, mas pode apoiar diversas demandas de engenharia territorial.",
      },
    ],
  },
];
