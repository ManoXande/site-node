export const technologies = [
  {
    name: "AuthaGrid",
    description:
      "Metodologia proprietaria aplicada a reconstituicao de alinhamentos e leitura territorial complexa.",
  },
  {
    name: "LiDAR",
    description:
      "Digitalizacao 3D centimetrica para modelos de terreno, leitura de obra e mapeamento de alta precisao.",
  },
  {
    name: "Drone + RTK",
    description:
      "Imageamento aereo e fotogrametria com operacao precisa, escala e alta capacidade de captura.",
  },
  {
    name: "GNSS e engenharia aplicada",
    description:
      "Levantamento, verificacao e decisao tecnica orientados por criterio, nao apenas por ferramenta.",
  },
];

export const technologyProofMetrics = [
  {
    value: "7 algoritmos",
    label: "Pipeline do AuthaGrid para reconstituicao e leitura urbana robusta.",
  },
  {
    value: "600 a 1.500 h",
    label: "Tempo manual que o AuthaGrid pode reduzir para minutos em cidades medias.",
  },
  {
    value: "600+ cidades",
    label: "Escala acumulada de experiencia territorial e cartografica da Autha.",
  },
  {
    value: "TRL 4-5",
    label: "Maturidade tecnica do ativo proprietario como prova de desenvolvimento proprio.",
  },
];

export const technologyDecisionLayers = [
  {
    eyebrow: "Captura confiavel",
    title: "Ver melhor o territorio antes de falar em solucao",
    description:
      "Drone, LiDAR e GNSS entram para reduzir zonas cegas, corrigir leitura superficial e melhorar a qualidade da base tecnica.",
  },
  {
    eyebrow: "Processamento com criterio",
    title: "Transformar dado bruto em leitura defensavel",
    description:
      "A etapa intermediaria nao e apenas tratamento de arquivo. E onde a Autha organiza consistencia, filtra ruido e estrutura a prova.",
  },
  {
    eyebrow: "Decisao aplicada",
    title: "Fazer a tecnologia virar encaminhamento melhor",
    description:
      "O resultado precisa ajudar a regularizar, mediar, projetar, economizar ou defender tecnicamente com mais clareza.",
  },
];

export const technologyOutcomes = [
  {
    title: "Menos retrabalho de obra",
    description:
      "Leitura mais precisa do terreno reduz decisao tomada no escuro e evita desperdicio em terraplanagem, drenagem e implantacao.",
  },
  {
    title: "Menos subjetividade em casos sensiveis",
    description:
      "Quando ha divisa, conflito, APP ou impasse fundiario, a prova precisa ser robusta o suficiente para reorganizar a conversa.",
  },
  {
    title: "Mais previsibilidade para o cliente",
    description:
      "A tecnologia ganha valor quando ela encurta incerteza, melhora enquadramento e ajuda o cliente a enxergar o caminho com antecedencia.",
  },
];

export const authaGridPipeline = [
  { algorithm: "DBSCAN", role: "Agrupa pontos por edificacao com resistencia a outliers." },
  { algorithm: "PPHT", role: "Detecta eixos de rua mesmo quando nao ha base linear previa." },
  { algorithm: "RANSAC", role: "Calcula alinhamentos ignorando pontos fora do padrao." },
  { algorithm: "Theil-Sen", role: "Executa regressao robusta para grupos pequenos e ruidosos." },
  { algorithm: "KMeans", role: "Ajuda a separar os lados da via e estruturar a leitura urbana." },
  { algorithm: "Z-score", role: "Filtra desvios estatisticos antes do refinamento final." },
  { algorithm: "SVD", role: "Faz o refinamento geometrico para consolidar a saida final." },
];

export const technologyStack = [
  {
    name: "DJI Matrice 350 + Zenmuse L2",
    description: "LiDAR de ultima geracao para digitalizacao 3D centimetrica em operacoes de campo e mapeamento urbano.",
  },
  {
    name: "GNSS multifrequencia",
    description: "Base de georreferenciamento preciso para conferir consistencia metrico-posicional ao trabalho.",
  },
  {
    name: "Drones com RTK",
    description: "Imageamento, fotogrametria e captura em escala com controle operacional mais robusto.",
  },
  {
    name: "AutoCAD Civil 3D",
    description: "Ambiente de projeto e compatibilizacao usado quando a leitura precisa virar engenharia aplicavel.",
  },
  {
    name: "Scripts proprietarios",
    description: "Automacoes em Python e AutoLISP para reduzir repeticao e elevar consistencia tecnica.",
  },
  {
    name: "Authacad e Genesis",
    description: "Ativos internos que reforcam organizacao, automacao e criterio operacional alem do campo.",
  },
];
