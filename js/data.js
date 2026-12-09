/* ==========================================================
   CONTEÚDO DO PORTFÓLIO
   Edite só este arquivo para trocar textos, skills, projetos
   e a trajetória. O resto do site se monta sozinho.
   ========================================================== */
window.PORTFOLIO = {
  roles: ["Engenheiro de Dados", "Desenvolvedor Full Stack", "Automação & IA", "Explorador de trilhas"],

  // cat: "dev" | "dados" | "ferramentas"   level: 0–100
  // icons: nomes dos arquivos em assets/icons/ (sem .svg)
  skills: [
    { cat: "dev", name: "Python", icons: ["python"], level: 88 },
    { cat: "dev", name: "JavaScript", icons: ["javascript"], level: 78 },
    { cat: "dev", name: "TypeScript", icons: ["typescript"], level: 70 },
    { cat: "dev", name: "React", icons: ["react"], level: 70 },
    { cat: "dev", name: "Node.js", icons: ["nodejs"], level: 70 },
    { cat: "dev", name: "APIs REST", icons: ["fastapi"], level: 82 },
    { cat: "dev", name: "HTML & CSS", icons: ["html5", "css3"], level: 82 },
    { cat: "dados", name: "SQL", icons: ["sql"], level: 88 },
    { cat: "dados", name: "Google BigQuery", icons: ["bigquery"], level: 80 },
    { cat: "dados", name: "PostgreSQL", icons: ["postgresql"], level: 80 },
    { cat: "dados", name: "Firebird", icons: ["firebird"], level: 82 },
    { cat: "dados", name: "Apache Airflow", icons: ["apacheairflow"], level: 80 },
    { cat: "dados", name: "ETL / ELT", icons: ["etl"], level: 82 },
    { cat: "dados", name: "Power BI · DAX · Power Query", icons: ["powerbi"], level: 82 },
    { cat: "ferramentas", name: "n8n", icons: ["n8n"], level: 85 },
    { cat: "ferramentas", name: "IA generativa & MCP", icons: ["mcp"], level: 75 },
    { cat: "ferramentas", name: "Docker · Compose · Portainer", icons: ["docker"], level: 72 },
    { cat: "ferramentas", name: "Git & GitHub", icons: ["git", "github"], level: 80 },
  ],

  // Carrossel da seção "Destaques" (topo da página, antes de "Sobre").
  // project: nome exibido   tag: subtítulo curto   img: assets/...   title/text: o slide
  // cta (opcional): { label, url } -- link externo, abre em nova aba
  destaques: [
    {
      project: "Datateck Platform", tag: "Datateck · Base do Tech Lead",
      img: "assets/projetos/platform/admin-antes.jpg",
      title: "Um admin que ninguém se arriscava a mexer",
      text: "Painel administrativo da plataforma inteira no visual padrão do Django: sem dashboard, sem busca de verdade, sem nada pensado para quem usa todo dia — assim por meses.",
    },
    {
      project: "Datateck Platform", tag: "Datateck · Base do Tech Lead",
      img: "assets/projetos/platform/admin-dashboard.jpg",
      title: "Reconstruí o admin inteiro, de ponta a ponta",
      text: "Dashboard com mapa de modelos, fila de qualidade de dados, histórico de ações e um assistente embutido que aprende por confirmação/correção do usuário — sem IA generativa.",
    },
    {
      project: "Datateck Platform", tag: "Datateck · Base do Tech Lead",
      img: "assets/projetos/platform/admin-listagem.jpg",
      title: "Listagens, formulários e login também novos",
      text: "Busca que funciona de verdade, filtros usáveis, atalhos de teclado e um formulário sem widget quebrado — zero reskin de cor, estrutura nova sobre o Django puro.",
    },
    {
      project: "Pronto", tag: "Projeto pessoal · SaaS",
      img: "assets/projetos/pronto/hero.jpg",
      title: "Pronto: a papelada da agroindústria em dia",
      text: "SaaS que organiza boas práticas, lotes, validade e documentos que vencem para a agroindústria familiar do RS — e não parou de crescer desde a primeira versão.",
      cta: { label: "Ver o site", url: "https://pronto-site-doc.pages.dev" },
    },
    {
      project: "Pronto", tag: "Projeto pessoal · SaaS",
      img: "assets/projetos/pronto/compras.jpg",
      title: "Compras públicas: acha a chamada antes do prazo",
      text: "Lê o portal oficial do governo (PNCP) e mostra o que cada prefeitura do RS está comprando da agricultura familiar, com os documentos já conferidos.",
      cta: { label: "Ver o site", url: "https://pronto-site-doc.pages.dev" },
    },
    {
      project: "Pronto", tag: "Projeto pessoal · SaaS",
      img: "assets/projetos/pronto/rotulo.jpg",
      title: "Rótulo: tabela nutricional a partir da receita",
      text: "Digita os ingredientes e o peso final, e o Pronto calcula a tabela por porção, o %VD e avisa se o produto precisa da lupa de alto em açúcar, gordura ou sódio.",
      cta: { label: "Ver o site", url: "https://pronto-site-doc.pages.dev" },
    },
    {
      project: "Pronto", tag: "Projeto pessoal · SaaS",
      img: "assets/projetos/pronto/dossie.jpg",
      title: "Dossiê: o Selo Arte montado sozinho",
      text: "Junta a lista de documentos do Selo Arte com o que já está no cofre e no caderno, e mostra exatamente o que falta — sem recomeçar do zero a cada produto.",
      cta: { label: "Ver o site", url: "https://pronto-site-doc.pages.dev" },
    },
  ],

  // cat: "dev" | "dados" | "auto"   trail: 1 (leve) a 3 (pesada)
  // autoria: "pessoal" (meu, fora da empresa) | "solo" (feito inteiramente por mim) | "equipe" (em colaboração)
  // status (opcional): etiqueta extra, ex.: "Em desenvolvimento"
  // origem: "techlead" → app criado pelo Tech Lead e evoluído continuamente pela equipe
  // org: aparece no card.   img (opcional): "assets/projetos/arquivo.png"
  // gallery (opcional): [{ src, caption }] → clicar no card abre as telas
  // highlights: o que o sistema automatiza / agiliza (aparece com ⚡)
  // Os apps da Datateck são da empresa: aqui vai só o resumo, sem código.
  projects: [
    {
      title: "Pronto",
      cat: "dev", autoria: "pessoal", org: "Projeto pessoal · SaaS", status: "Em desenvolvimento", trail: 3,
      gallery: [
        { src: "assets/projetos/pronto/inicio.jpg", caption: "Página do Pronto: a papelada da agroindústria em dia, todo mês, no celular" },
        { src: "assets/projetos/pronto/pote-3d.jpg", caption: "Pote 3D animado: cada produção vira lote, validade e registro" },
        { src: "assets/projetos/pronto/recursos.jpg", caption: "O que o app faz e para quem: feira, propriedade e escola" },
        { src: "assets/projetos/pronto/entrar.jpg", caption: "Entrar e criar conta, com login por e-mail ou Google" },
      ],
      desc: "SaaS que coloca em dia, no celular, a papelada da agroindústria familiar do RS: boas práticas, lotes e validade, documentos que vencem e o fechamento do mês para o contador e a fiscalização.",
      highlights: [
        "Registrou a produção: o app gera o código do lote, calcula a validade, mostra a etiqueta e baixa o estoque",
        "Cofre de documentos (CAF, laudo da água, alvarás) que avisa 30 dias antes de vencer",
        "Fecha o mês com totais, estimativa do eSocial e planilhas prontas para o contador e a fiscalização",
      ],
      stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Three.js", "Cloudflare Pages"],
    },
    {
      title: "SafeStock",
      gallery: [
        { src: "assets/projetos/safestock/inicio.jpg", caption: "Início: entrega, devolução, estoque e histórico de EPIs num só fluxo" },
        { src: "assets/projetos/safestock/indicadores.jpg", caption: "Indicadores: painel executivo dentro do app, sem depender de BI externo" },
        { src: "assets/projetos/safestock/indicadores-baixo.jpg", caption: "Evolução do estoque, status das solicitações e alertas inteligentes" },
        { src: "assets/projetos/safestock/saida.jpg", caption: "Saída de EPIs: entrega guiada, validação final e rastreio do que saiu" },
        { src: "assets/projetos/safestock/devolucoes.jpg", caption: "Empréstimos e devoluções com prazo e histórico por colaborador" },
        { src: "assets/projetos/safestock/solicitacoes.jpg", caption: "Central de solicitações com aprovação e recusa em um clique" },
        { src: "assets/projetos/safestock/colaboradores.jpg", caption: "Colaboradores com validação digital concluída, pendente ou inválida" },
      ],
      cat: "dev", autoria: "solo", org: "Datateck", trail: 3,
      desc: "Portal de EPIs que tirou do papel toda a entrega de equipamentos de proteção: estoque, empréstimos e comprovantes assinados digitalmente, com rastreabilidade de ponta a ponta.",
      highlights: [
        "Assinatura digital na entrega substitui a ficha de EPI em papel",
        "Comprovantes arquivados sozinhos no Google Drive, sem digitalização manual",
        "Estoque e empréstimos em tempo real, com perfis Admin, Auxiliar e Membro",
      ],
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
    },
    {
      title: "CanhotoNF",
      gallery: [
        { src: "assets/projetos/canhotonf/registrar.jpg", caption: "Registrar: escaneia a NF, colhe a assinatura e segue viagem, mesmo sem sinal" },
        { src: "assets/projetos/canhotonf/consultar.jpg", caption: "Consultar: qualquer canhoto em segundos, com local, recebedor e selo SHA-256" },
        { src: "assets/projetos/canhotonf/celular.jpg", caption: "No celular do motorista: PWA que funciona offline" },
      ],
      cat: "dev", autoria: "solo", org: "Datateck", trail: 3,
      desc: "PWA offline-first que transforma o celular do motorista num coletor de comprovantes de entrega: lê a nota, colhe a assinatura do cliente e devolve tudo validado para a empresa.",
      highlights: [
        "Funciona sem internet: fila offline sincroniza quando o sinal volta",
        "Lê a chave da NF-e e confere a nota direto no ERP",
        "Assinatura na tela vira PDF no próprio celular e vai para o Google Drive com trilha de auditoria",
      ],
      stack: ["PWA", "JavaScript", "FastAPI", "Service Worker", "Google Drive API"],
    },
    {
      title: "Monitor Datateck",
      gallery: [
        { src: "assets/projetos/monitor/visao-geral.jpg", caption: "Visão geral: saúde das fontes, carga dos Airflows e pontos de atenção" },
        { src: "assets/projetos/monitor/dags.jpg", caption: "DAGs: quem roda, quando e quanto leva, com o normal (P95) aprendido" },
        { src: "assets/projetos/monitor/relacao.jpg", caption: "Relação: como a carga dos Airflows deixa as consultas lentas, hora a hora" },
      ],
      cat: "dev", autoria: "solo", org: "Datateck", trail: 3,
      desc: "Central de observabilidade que vigia a infraestrutura de dados inteira: os Airflows, a réplica do ERP, o banco de produção, os containers e a atividade no GitHub, num só painel.",
      highlights: [
        "Coletores automáticos para Airflow, réplica Firebird, PostgreSQL e containers",
        "Aprende o tempo normal de cada DAG, rota e consulta (baseline P95) e acusa desvios",
        "Detecta falhas consecutivas e degradação antes que o usuário perceba",
      ],
      stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Alembic"],
    },
    {
      title: "ToolGuard",
      gallery: [
        { src: "assets/projetos/toolguard/editor.jpg", caption: "Editor da base de ferramentas: toda mudança vira rascunho e solicitação" },
        { src: "assets/projetos/toolguard/solicitacoes.jpg", caption: "Solicitações de alteração aguardando aprovação" },
        { src: "assets/projetos/toolguard/grade.jpg", caption: "Grade oficial de ferramentas, sincronizada com o banco" },
      ],
      cat: "dev", autoria: "solo", org: "Datateck", trail: 2,
      desc: "Guardião da grade oficial de ferramentas da fábrica: toda mudança vira solicitação, passa por aprovação e só então entra em uso, com os dados sincronizados com o BigQuery.",
      highlights: [
        "Fluxo de solicitação e aprovação entre Operação, Manutenção e Compras",
        "Permissões por papel integradas ao login único da plataforma",
        "Grade oficial sincronizada com o data warehouse para análise",
      ],
      stack: ["React", "FastAPI", "PostgreSQL", "BigQuery"],
    },
    {
      title: "SmartProd",
      gallery: [
        { src: "assets/projetos/smartprod/board.jpg", caption: "Scheduling Board: planos de produção por dia e por ferramenta" },
        { src: "assets/projetos/smartprod/inicio.jpg", caption: "Início: operação, tracking, programação e lista de separação" },
        { src: "assets/projetos/smartprod/separacao.jpg", caption: "Lista de separação gerada automaticamente para o operador" },
      ],
      cat: "dev", autoria: "equipe", origem: "techlead", org: "Datateck", trail: 3,
      desc: "MES que organiza a produção da fábrica: ordens, jobs e carga de cada máquina por dia, com um motor de sequenciamento que decide a melhor ordem de execução.",
      highlights: [
        "Sequenciamento inteligente de jobs para reduzir setups de máquina",
        "Plano de produção com trava automática X dias antes da data",
        "Lista de separação de materiais gerada sozinha: cabos, terminais e ordem dos setups",
      ],
      stack: ["Django", "DRF", "PostgreSQL", "JavaScript"],
    },
    {
      title: "MRP-X",
      gallery: [
        { src: "assets/projetos/mrpx/analises.jpg", caption: "Análises do MRP por matéria-prima, com valor financeiro e pico da timeline" },
      ],
      cat: "dados", autoria: "equipe", org: "Datateck", trail: 3,
      desc: "Motor de análise que audita cada rodada do MRP do ERP legado: monta a timeline semanal de cada matéria-prima e diz exatamente o que fazer com cada ordem de compra.",
      highlights: [
        "Integrador detecta novos processamentos do MRP e dispara a análise sozinho",
        "Classifica cada semana em déficit, excedente ou ok e concilia a timeline inteira",
        "Sugere antecipar, adiar, dividir ou cancelar OCs, com otimizador de divisão (knapsack)",
      ],
      stack: ["Python", "Django", "PostgreSQL", "Otimização"],
    },
    {
      title: "Datateck API",
      cat: "dev", autoria: "equipe", org: "Datateck", trail: 3,
      desc: "Gateway único de leitura e escrita no ERP legado (Firebird). Nenhum sistema toca o banco direto: tudo passa por uma API padronizada, segura e documentada.",
      highlights: [
        "Documentação OpenAPI gerada do próprio código, com Swagger e versão em Markdown para IA (llms.txt)",
        "Teste automático quebra o build se alguma rota ficar sem documentação: 100% documentada",
        "Acesso à documentação fail-closed: configuração esquecida fecha a porta, não abre",
      ],
      stack: ["Python", "Flask", "Firebird", "OpenAPI", "Docker"],
    },
    {
      title: "Datateck Platform",
      gallery: [
        { src: "assets/projetos/platform/apphub.jpg", caption: "AppHub: a porta de entrada que reúne os apps da plataforma" },
        { src: "assets/projetos/platform/admin-antes.jpg", caption: "Antes: Django admin padrão, sem dashboard, sem busca — assim por meses" },
        { src: "assets/projetos/platform/admin-dashboard.jpg", caption: "Depois: dashboard com mapa de modelos, fila de qualidade e assistente embutido" },
        { src: "assets/projetos/platform/admin-listagem.jpg", caption: "Depois: listagens com busca, filtros e ações, no lugar do Django admin puro" },
      ],
      cat: "dev", autoria: "equipe", origem: "techlead", org: "Datateck", trail: 3,
      desc: "A esteira que transforma código em produção: junta todos os apps da casa numa imagem Docker única, construída, validada e publicada sem intervenção manual. Também onde reconstruí o admin inteiro, que seguia no visual padrão do Django havia meses sem ninguém se arriscar a mexer.",
      highlights: [
        "Merge vira release, que vira imagem: pipeline automático em runners self-hosted",
        "Valida o grafo de migrations em todo build. Imagem quebrada nunca é publicada",
        "Preflight compara registry, container e banco antes do deploy, que sobe sem downtime",
        "Redesenhei o admin inteiro (dashboard, listagens, formulários, login) — zero reskin, estrutura nova de ponta a ponta sobre o Django puro que ninguém tinha tocado",
        "Assistente embutido no admin que aprende sozinho: cada resposta pode ser confirmada ou corrigida, e a correção vira conhecimento permanente, sem IA generativa",
      ],
      stack: ["Docker", "GitHub Actions", "Django", "Portainer", "Shell", "CSS/JS"],
    },
    {
      title: "GearFlow",
      gallery: [
        { src: "assets/projetos/gearflow/inicio.jpg", caption: "Início: aplicadores, ferramentas e equipamentos do parque fabril" },
        { src: "assets/projetos/gearflow/ferramentas.jpg", caption: "Lista de ferramentas com categoria, equipamento e QR Code" },
        { src: "assets/projetos/gearflow/aplicadores.jpg", caption: "Movimentação de aplicadores: bipa o QR, escolhe o destino e confirma" },
      ],
      cat: "dev", autoria: "equipe", origem: "techlead", org: "Datateck", trail: 2,
      desc: "O gêmeo digital do chão de fábrica: postos de trabalho, equipamentos, ferramentas e operações interligados, representando virtualmente cada recurso fabril.",
      highlights: [
        "Mapa vivo de quais ferramentas e equipamentos atendem cada posto e operação",
        "API REST que alimenta o sequenciamento e o planejamento do SmartProd",
      ],
      stack: ["Django", "DRF", "PostgreSQL"],
    },
    {
      title: "Atlas",
      gallery: [
        { src: "assets/projetos/atlas/inicio.jpg", caption: "Início do Atlas: matéria-prima, faltas e relatórios" },
        { src: "assets/projetos/atlas/faltas.jpg", caption: "Fila de faltas de matéria-prima com triagem e responsáveis" },
        { src: "assets/projetos/atlas/materias-primas.jpg", caption: "Cadastro central de matérias-primas consumido pelos outros apps" },
      ],
      cat: "dev", autoria: "equipe", origem: "techlead", org: "Datateck", trail: 2,
      desc: "Fonte única da verdade da plataforma: empresas, produtos, células e postos de produção cadastrados uma vez e consumidos por todos os outros apps.",
      highlights: [
        "Importação em massa via CSV/Excel para qualquer app da plataforma",
        "Gera sozinho a planilha-modelo com as colunas de cada entidade",
        "Relatórios de parâmetros de MRP e atualizações de preço",
      ],
      stack: ["Django", "DRF", "PostgreSQL"],
    },
    {
      title: "TreeForge",
      gallery: [
        { src: "assets/projetos/treeforge/inicio.jpg", caption: "Início: componentes, circuitos e produtos finais" },
        { src: "assets/projetos/treeforge/componentes.jpg", caption: "Lista de componentes da árvore de produto" },
      ],
      cat: "dev", autoria: "equipe", origem: "techlead", org: "Datateck", trail: 2,
      desc: "Gestão da árvore de composição dos produtos: cada item fabricado destrinchado em componentes e subcomponentes, com as quantidades de cada um.",
      highlights: [
        "Estrutura hierárquica navegável do produto até o último componente",
        "Base para o cálculo automático de materiais na produção",
      ],
      stack: ["Django", "DRF", "PostgreSQL"],
    },
    {
      title: "PartLog",
      gallery: [
        { src: "assets/projetos/partlog/locacoes.jpg", caption: "Locações: onde cada item está, por compartimento e slot" },
      ],
      cat: "dev", autoria: "equipe", org: "Datateck", trail: 2,
      desc: "Controle de onde cada componente está e do que ele é composto: compartimentos, locações e composições, acabando com a caça a peças no almoxarifado.",
      highlights: [
        "Localização de cada item por compartimento, consultável na hora",
        "Login único da plataforma com perfis Admin, Líder e Auxiliar",
      ],
      stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    },
  ],

  // Apps que nasceram como protótipo nos setores e eu levei para produção:
  // revisão de arquitetura, adequação de código, deploy público e manutenção.
  deployed: [
    { title: "Craft Desk", sector: "Engenharia", desc: "Gestão de engenharia como camada complementar ao ERP, com etapas, templates e responsáveis.", stack: ["Next.js", "Prisma", "PostgreSQL"] },
    { title: "Central de Compras", sector: "Compras", desc: "Solicitações de compras indiretas e cotações num app próprio, substituindo o fluxo que rodava no Pipefy.", stack: ["FastAPI", "React", "PostgreSQL"] },
    { title: "Capacita Pro", sector: "RH", desc: "Capacitação e estrutura de equipes: a fonte da hierarquia gestor → subordinado que outros apps consomem.", stack: ["FastAPI", "React", "TypeScript"] },
    { title: "MagicBuyer", sector: "Compras", desc: "Motor de compras inteligente que entende as necessidades da empresa e decide o que comprar.", stack: ["FastAPI", "React", "PostgreSQL"] },
    { title: "Data Analyzer", sector: "Compras", desc: "Lê a planilha de negociação, decide quais itens precisam de cotação, acha os fornecedores homologados e dispara RFQs por e-mail com portal do fornecedor.", stack: ["FastAPI", "React", "PostgreSQL"] },
    { title: "ReStock", sector: "Almoxarifado", desc: "Controle de insumos e ferramentas consumíveis com geração automática de ordens de compra enviadas por e-mail.", stack: ["FastAPI", "React", "BigQuery"] },
    { title: "StockBoss", sector: "Estoque", desc: "Saúde do estoque: giro, contagem, ajustes e recolhimento de material parado. O MagicBuyer decide o que comprar; o StockBoss, o que fazer com o que já existe.", stack: ["FastAPI", "React", "TypeScript"] },
    { title: "Task Manager", sector: "Gestão", desc: "Tarefas no estilo Jira com épicos, SLA, assistente pessoal com IA, criação de tarefas pelo WhatsApp e integração com o Jira.", stack: ["FastAPI", "React", "PostgreSQL", "IA"] },
  ],

  // Outras frentes de trabalho (não são apps, são o dia a dia)
  frentes: [
    { icon: "pipeline", title: "Pipelines ETL/ELT", desc: "Ingestão de APIs REST e do ERP em Python, com carga incremental no BigQuery orquestrada em DAGs do Airflow. Dados em camadas bronze/silver, staging e produção.", stack: ["Python", "Airflow", "BigQuery"] },
    { icon: "chart", title: "BI e dashboards", desc: "Modelos e dashboards em Power BI (Power Query, DAX, KPIs) e relatórios migrados para páginas próprias em HTML/CSS, mais rápidos de entregar e sem depender de licença.", stack: ["Power BI", "DAX", "HTML/CSS"] },
    { icon: "database", title: "Camada analítica no ERP", desc: "Views e junções complexas no Firebird para alimentar relatórios e automações, com investigação de divergências até a origem do dado.", stack: ["Firebird", "SQL", "IB Expert"] },
    { icon: "bot", title: "Datinha", desc: "Bot da equipe em n8n que integra Discord, GitHub, BigQuery e Airflow para automatizar comunicação, aprovações e rotinas administrativas.", stack: ["n8n", "Discord", "GitHub"] },
    { icon: "sparkles", title: "Agentes de IA com MCP", desc: "Skills e agentes de IA sobre Model Context Protocol que automatizam tarefas e consultam informações da empresa de forma inteligente.", stack: ["MCP", "LLMs", "IA generativa"] },
    { icon: "zap", title: "Automação de setores", desc: "Processos de RH, Compras, Vendas e Comercial automatizados com n8n e Python, integrando ERP, WhatsApp, Google Drive, bancos de dados e webhooks.", stack: ["n8n", "Python", "Webhooks"] },
    { icon: "server", title: "Infraestrutura", desc: "Unificação dos servidores da empresa (Airflows, apps da plataforma e ambiente legado) com HTTPS, containers Docker e stacks no Portainer.", stack: ["Docker", "Portainer", "Nginx"] },
  ],

  timeline: [
    { year: "2023", title: "Começo da trilha", text: "As primeiras linhas de código, lógica de programação e muita curiosidade." },
    { year: "2024", title: "Técnico em TI · Dr. Solon Tavares", text: "Formação técnica em Tecnologia da Informação em Guaíba, concluída em dezembro de 2025." },
    { year: "Jul 2025", title: "Menor Aprendiz em Dados · Datateck", text: "Entrada na Datateck: protótipo do SafeStock, Hub de Aplicações, views no Firebird, dashboards em Power BI e o bot Datinha em n8n." },
    { year: "Mar 2026", title: "Assistente de Dados Jr · Datateck", text: "Promovido após 8 meses. Datateck API, Datateck Platform em Docker, SmartProd, Atlas, GearFlow e TreeForge. Também comecei Engenharia de Software na Descomplica." },
    { year: "Nov 2026", title: "Assistente de Dados Pleno · Datateck", text: "Promovido de novo após mais 8 meses. Hoje levo automação e agentes de IA (MCP) para RH, Compras, Vendas e Comercial, e sigo evoluindo a plataforma." },
  ],
};
