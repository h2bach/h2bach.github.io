import lineageSvg from '../assets/bquant-lineage.svg?raw';

// Projects in display order. `image` is the illustration shown on cards and at the top of each case study;
// while it is null, a plain colour panel with the project name is shown instead.
export const projects = [
  {
    slug: 'heartcare', title: 'HeartCare AI', subtitle: 'A hospital information assistant that cites its sources',
    kind: 'LLM agent & retrieval', period: 'July 2026', role: 'Tech Lead · AI Lead · Core Engineer',
    tags: ['Go', 'Python', 'RAG', 'BGE-M3', 'MCP', 'React / TypeScript', 'Docker'],
    summary: 'A Vietnamese-language assistant for patients of Hanoi Heart Hospital. An LLM agent answers questions about services, prices, health-insurance (BHYT) coverage, procedures and doctor schedules, cites the passages it used, and refuses or redirects when evidence is missing or a question sounds like an emergency.',
    image: 'figures/heartcare/demo-1.webp',
    imageAlt: 'HeartCare AI chat answering a question about pacemaker implantation: the reference price, BHYT coverage note and the cited source row.',
    shots: [
      { src: 'figures/heartcare/demo-2.webp', alt: 'Answer to a report of severe chest pain telling the user to call 115 and giving no treatment advice.', caption: 'Emergency symptoms are routed to 115 with no medical advice.' },
      { src: 'figures/heartcare/demo-3.webp', alt: 'Answer describing outpatient reception steps from the hospital procedure document.', caption: 'A procedure question, answered from the reception process document.' }
    ],
    shotsNote: 'Screenshots from a local run of the repository’s retrieval-only demo mode, which answers from retrieved passages without calling an LLM. Sidebar cropped. The screenshot at the top shows a price and coverage question answered with its source row.',
    facts: [['12,757', 'indexed chunks'], ['0.96', 'Recall@1 after reranking'], ['16', 'MCP tools']],
    repository: 'https://github.com/h2bach/hospital-chatbot',
    glance: [
      'A Go agent calls an LLM (DeepSeek or Gemini) with tool calling and reaches its data through an MCP layer: one retrieval tool, 14 hospital-data tools and a clock tool.',
      'The retrieval service indexes the hospital price list, BHYT coverage data with its legal basis, and the patient reception process: 12,757 chunks with 0 duplicate ids.',
      'Every answer carries numbered citations; opening one shows the cited passage and its neighbours from the same section.'
    ],
    question: 'How can a hospital assistant answer patients’ administrative questions quickly without inventing prices, rules or schedules?',
    contribution: 'I came up with HeartCare AI and built the path from documents to cited answers: a BHYT index that keeps each covered service linked to its legal basis, evidence retrieval over MCP with inline citations and a “view context” API, reranking and the retrieval evaluation. I also wrote the synthetic hospital dataset and the data-service API schema used during development, and prepared the repository for public release.',
    sections: [
      { heading: 'Architecture', text: 'Four services run under Docker Compose. Only the chat (port 8080) and the data dashboard (port 8082) are exposed; the retrieval core and the hospital information service talk inside the Docker network. Retrieval runs on CPU by default.', bullets: ['Web chat (React, Vite, TypeScript) → AI agent and API (Go) with an LLM provider (DeepSeek or Gemini).', 'Agent → MCP layer: searchRAG, 14 hospital-data tools and a clock tool.', 'MCP → retrieval core (Python: BM25, BGE-M3, fusion, reranking) and hospital info service (Go: doctors, rooms, schedules).', 'A React data dashboard reads the hospital info service.'] },
      { heading: 'Retrieval that can be checked', text: 'Questions are answered from three sources. Each chunk keeps its source line and, for BHYT entries, the legal documents it rests on, so a citation can point back to the exact row.', table: [['Source', 'Chunks', 'What it holds'], ['BHYT coverage data', '9,750', 'Covered services, prices and 19 linked legal documents'], ['Hospital price list', '2,946', 'Service names and prices, normalised from the published list'], ['Reception process', '61', 'Steps of the patient intake procedure']] },
      { heading: 'Measuring the retriever', text: 'Retrieval was tested against a golden set of 28 questions. Lexical BM25 and BGE-M3 dense retrieval were fused with reciprocal rank fusion, then re-scored with bge-reranker-v2-m3 over the top 20 candidates. Reranking lifted Recall@1 from 0.79 to 0.96. On a separate process-and-price subset it lowered Recall@1 (0.77 to 0.69), which is why the evaluation scripts are kept in the repository and run per source.', table: [['Retrieval setup', 'Recall@1', 'MRR@5'], ['BM25 (lexical)', '0.82', '0.82'], ['BGE-M3 dense', '0.89', '0.91'], ['Hybrid (reciprocal rank fusion)', '0.79', '0.87'], ['Hybrid + bge-reranker-v2-m3', '0.96', '0.98']] },
      { heading: 'Safety and scope', text: 'The assistant is not a medical device. It does not diagnose, prescribe or read medical records.', bullets: ['Emergency symptoms such as chest pain or fainting get an instruction to call 115 or go to the emergency department, with no treatment advice.', 'When retrieved evidence is not enough, the assistant says so and points to the hospital’s own channels.', 'API keys stay in environment variables; the public repository has security and contribution guides and an Apache 2.0 licence.'] },
      { heading: 'Testing and delivery', text: 'The repository has test suites for each part: Go tests for the agent and the data service, pytest for the retrieval core, and Vitest for both web front ends. The system starts with one docker compose command.' }
    ]
  },
  {
    slug: 'bquant', title: 'BQuant', subtitle: 'Market data, LLM agents and portfolio optimisation for VN30',
    kind: 'Data engineering & agents', period: '2025–present', role: 'Sole developer · personal project',
    tags: ['Python', 'SQL / dbt', 'DuckDB', 'LLM agents', 'Qiskit / QAOA'],
    summary: 'A Vietnamese equity research platform that combines a tested market-data warehouse, quantitative signals, custom LLM agents and a QAOA-based portfolio optimisation prototype.',
    image: null, // drop an illustration in public/figures/ and set e.g. 'figures/bquant.webp'
    imageAlt: 'Illustration of BQuant: market data flowing through a data warehouse into charts, AI agents and a portfolio.',
    facts: [['16', 'dbt models'], ['79', 'data tests'], ['95/95', 'dbt build passing']],
    repository: 'https://github.com/h2bach/BQuant',
    report: 'projects/bquant/report/',
    glance: [
      'Python ETL loads 10 years of VN30 market data (146,058 daily rows across 62 historical constituents, plus 15-minute bars) into DuckDB and Parquet.',
      '16 dbt models in three layers are guarded by 79 data tests; the latest dbt build completed 95/95 nodes without a failure.',
      'The marts feed a VN30 market report, a FastAPI/NiceGUI analytics app, walk-forward backtesting, LLM agents and a QAOA portfolio prototype.'
    ],
    question: 'How can market data, quantitative signals, AI reasoning and constrained portfolio construction work together in one research and decision-support platform?',
    contribution: 'Built the market-data foundation, the SQL analytics, custom Python agents, simulated trading and backtesting, and a QAOA portfolio optimisation prototype for Vietnamese equities.',
    sections: [
      { heading: 'The data solution', text: 'Canonical market observations live in DuckDB, with Parquet files for downstream charting. Intraday delta data is kept apart from the stable base and reconciled at the end of the day. A file manifest records coverage and supports freshness checks. The same models also run on BigQuery through a second dbt target.', bullets: ['Python workflows handle daily, intraday, universe and market-index data.', 'Five staging models normalise source data; six intermediate models compute reusable features; five marts expose analytical outputs.', 'SQL uses CTEs, joins, lag-based returns, rolling windows and conditional quality classifications.'] },
      { heading: 'Lineage', text: 'Six warehouse tables flow through staging, intermediate and mart layers. The diagram is generated from the dbt manifest.', svg: lineageSvg },
      { heading: 'Modelling decisions', text: 'The daily grain is symbol × trading date; intraday observations use symbol × bar time. Universe membership is kept separately so calculations follow the active VN30 universe. Data quality is an output of its own, not an assumption.', table: [['Layer', 'Examples', 'Purpose'], ['Staging · 5', 'Daily OHLCV, intraday, index, universe, manifest', 'Normalise keys and source observations'], ['Intermediate · 6', 'Returns, liquidity, breadth, freshness', 'Reuse calculations across outputs'], ['Marts · 5', 'Features, market regime, technical signals, quality, agent context', 'Provide consistent downstream datasets']] },
      { heading: 'Agents and optimisation on top of the marts', text: 'Research components sit on the marts and stay separate from the data foundation:', bullets: ['Technical-indicator signals and market context.', 'Walk-forward backtesting with a simulated trading ledger.', 'Custom Python LLM agents for market, symbol and risk analysis, with persisted knowledge and recommendation records.', 'A QAOA portfolio-selection prototype (Qiskit simulation) with a classical fallback.'] }
    ]
  },
  {
    slug: 'neoantigen', title: 'MHPE', subtitle: 'Neoantigen prediction with a Mixture-of-Experts model',
    kind: 'Deep learning research', period: 'June 2024–present', role: 'First author · model design and evaluation',
    tags: ['PyTorch', 'BiLSTM', 'Cross-attention', 'Mixture-of-Experts', 'Bioinformatics'],
    summary: 'Research on peptide–HLA prediction that combines sequence representations and several expert groups, published at ICCBB 2025 (ACM).',
    image: null, // drop an illustration in public/figures/ and set e.g. 'figures/mhpe.webp'
    imageAlt: 'Illustration of MHPE: a peptide and an HLA molecule feeding several expert networks that are combined into one prediction.',
    facts: [['ICCBB 2025', 'ACM publication'], ['5-fold', 'grouped validation']], repository: null, publication: 'https://doi.org/10.1145/3789938.3789948',
    question: 'How can a model combine different biological signals when predicting peptide–HLA interactions for neoantigen candidate prioritisation?',
    contribution: 'Designed and implemented a Mixture-of-Experts framework in PyTorch that combines sequence encoding, recurrent modelling and peptide–HLA cross-attention, and evaluated it with grouped five-fold validation and ablations.',
    sections: [
      { heading: 'Biologically informed inputs', text: 'Peptide and HLA sequences are encoded with BLOSUM62, which brings amino-acid similarity into the model and gives it a starting point for learning peptide–HLA relationships.' },
      { heading: 'Sequence modelling and cross-attention', text: 'BiLSTM encoders model sequence context. Peptide–HLA cross-attention links the two inputs, so the prediction considers their relationship instead of treating them as isolated sequences.' },
      { heading: 'Expert groups and gating', text: 'Several expert groups each contribute a prediction or representation; a gating network learns how to weight them for the final output.' },
      { heading: 'Evaluation', text: 'Accuracy and ROC-AUC were reported at ICCBB 2025. Continuing ablation work examines how each expert group contributes.', bullets: ['Grouped five-fold validation to test generalisation.', 'Ablations that remove individual signals and experts.'] }
    ]
  },
  {
    slug: 'biodiversity', title: 'BiodiversityVN', subtitle: 'From species records to phylogenetic trees',
    kind: 'Scientific data platform', period: 'May 2025–June 2026', role: 'Platform extension and integration',
    tags: ['Node.js', 'MongoDB', 'Elasticsearch', 'BLAST', 'IQ-TREE'],
    summary: 'Extension of an existing biodiversity platform that connects structured species data, genetic-sequence search and phylogenetic analysis for conservation research.',
    image: null, // drop an illustration in public/figures/ and set e.g. 'figures/biodiversity.webp'
    imageAlt: 'Illustration of BiodiversityVN: species records and DNA sequences turning into a phylogenetic tree.',
    facts: [], repository: 'https://github.com/h2bach/dnatracker_clone',
    question: 'How can researchers search species records and move from genetic sequences to a phylogenetic tree within one platform?',
    contribution: 'Refactored and extended an existing Node.js/AngularJS platform for a new database and a phylogenetic-inference workflow, connecting species records with search and analysis tools.',
    sections: [
      { heading: 'The data solution', text: 'Species and genetic records are stored through Mongoose models, indexed in Elasticsearch, and exposed through a Node.js/Express API and an AngularJS interface.', bullets: ['Records connect names, classifications, descriptions, accession identifiers and gene sequences.', 'CSV import maps columns, filters empty genetic data, and merges or deduplicates records.', 'Search combines record retrieval with local DNA matching and an NCBI fallback.'] },
      { heading: 'From data to analysis', text: 'The sequence workflow prepares FASTA inputs, parses BLAST results, normalises accession identifiers and passes selected sequences to MUSCLE and IQ-TREE. Trees are written in Newick format.', table: [['Stage', 'Implementation', 'Purpose'], ['Structured data', 'Species and gene models', 'Keep records usable across workflows'], ['Retrieval', 'Elasticsearch + BLAST', 'Text and sequence search'], ['Analysis', 'MUSCLE + IQ-TREE', 'Align sequences and infer trees']] },
      { heading: 'Context', text: 'Research funding: Ministry of Science and Technology project CN.3780.' }
    ]
  }
];

export const experience = [
  { date: 'Oct 2026–now', title: 'Lecturer', company: 'PTIT · Faculty of Information Technology 1', text: 'Department of Software Engineering. Research in machine learning for cancer genomics, natural language processing, and model optimisation and quantisation.' },
  { date: 'Aug 2023–Sep 2026', title: 'Research and teaching assistant', company: 'VNU University of Engineering and Technology', text: 'Deep learning for neoantigen discovery. Taught programming, data structures and algorithms, computational thinking, and probability and statistics.' },
  { date: 'Feb–Aug 2024', title: 'Data crawling collaborator', company: 'LEXENGINE', text: 'Collected Vietnamese legal documents for the LEXCentra retrieval system and organised the corpus with word2vec-based classification.' },
  { date: 'Oct 2023–Feb 2024', title: 'Data operations intern', company: 'Singapore-based hedge fund', text: 'Prepared datasets for researchers with Python and SQL, built Plotly and Tableau charts, and deployed a Dash dashboard for research outputs.' },
  { date: 'Jun–Nov 2023', title: 'Technical support specialist', company: 'Synodus JSC', text: 'Reproduced platform issues for users and escalated them to developers.' },
  { date: 'May–Sep 2022', title: 'AI engineer intern', company: 'GHTK Tech · NLP department', text: 'Used fastText for Vietnamese address retrieval and search suggestions; the optimised lookups ran about 300× as fast as Elasticsearch full-text search alone.' }
];

export const publications = [
  { title: 'Neo-antigen prediction using Mixture of Experts for HLA-peptides interactions with multi-factors incorporated', venue: 'ICCBB 2025 · ACM', url: 'https://doi.org/10.1145/3789938.3789948' },
  { title: 'Quantum Approach for Constructing Phylogenetic Maximum Parsimony Tree', venue: 'FDSE 2024 · Springer', url: 'https://doi.org/10.1007/978-981-96-0437-1_12' },
  { title: 'An Empirical Heuristic Algorithm for Solving the Student-Project Allocation Problem with Ties', venue: 'ICAART 2023', url: 'https://doi.org/10.5220/0011731800003393' },
  { title: 'An Improved Reverse Distillation Model for Unsupervised Anomaly Detection', venue: 'IMCOM 2023 · IEEE', url: 'https://doi.org/10.1109/IMCOM56909.2023.10035610' }
];

export const skills = [
  ['LLM systems', 'Retrieval (BM25, BGE-M3, reranking), tool calling, MCP, citations, retrieval evaluation'],
  ['Machine learning', 'PyTorch, sequence models, attention, Mixture-of-Experts, ablations'],
  ['Data', 'Python, SQL, dbt, DuckDB, Parquet, BigQuery target, data tests'],
  ['Software', 'Go, Python, TypeScript/React, Node.js, Docker Compose, Git, Linux']
];

// Teaching: courses taught and open course materials.
export const teaching = {
  intro: 'I have taught programming, algorithms and statistics since 2023, first as a teaching assistant at VNU-UET and, since October 2026, as a lecturer at PTIT. I write my own lab materials so students learn by running code on real data.',
  materials: [
    {
      title: 'Probability and Statistics labs (UET.MAT1052)', place: 'VNU-UET · 2026', lang: 'Vietnamese',
      image: 'figures/teaching/mat1052-labs.webp', imageAlt: 'Four charts from the labs: a penguin scatter plot, violin plots by species, a binomial tail region and training versus validation error.',
      text: 'A full semester of Jupyter labs for the course: 14 weekly notebooks plus a supplementary lab, each opening with a concrete question, from summarising data and conditional probability to bootstrap, hypothesis tests, causal effects, regression and logistic models. Every lab opens in Google Colab and comes in two plotting versions (Plotnine, and Matplotlib with Plotly).',
      facts: [['14', 'weekly labs'], ['24', 'datasets'], ['2', 'plotting versions']],
      note: 'Content follows the UET.MAT1052 syllabus and course materials translated by lecturers of the Faculty of IT, VNU-UET; the topic order draws on UC Berkeley’s Stat 20.',
      links: [['Course repository', 'https://github.com/h2bach/UET.MAT1052-Labs-Materials'], ['Open week 1 in Colab', 'https://colab.research.google.com/github/h2bach/UET.MAT1052-Labs-Materials/blob/main/W1_CauHoiVaDuLieu.ipynb']]
    },
    {
      title: 'AI for Beginners', place: 'Short course · Sep–Oct 2026', lang: 'Vietnamese',
      image: null, imageAlt: '',
      text: 'A weekly course on machine-learning fundamentals for beginners, with slides, teaching scripts, homework and a student hub. It ends with two mini projects done in 14 days: a CNN that classifies clothing images and an LSTM that classifies Vietnamese feedback, each starting from a working classical-ML baseline.',
      facts: [['2', 'mini projects'], ['14', 'days to finish']],
      links: [['Mini-project repository', 'https://github.com/h2bach/ai4b_mini_prj']]
    }
  ],
  courses: [
    ['PTIT · since Oct 2026', 'Lecturer, Department of Software Engineering, Faculty of Information Technology 1'],
    ['VNU-UET · 2023–2026', 'INT1008 Introduction to Programming · INT2210 Data Structures and Algorithms · COM1050 Computational Thinking · MAT1052 / MAT1101 Probability and Statistics']
  ]
};
