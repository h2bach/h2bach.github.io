import lineageSvg from '../assets/bquant-lineage.svg?raw';
import heartcareSvg from '../assets/heartcare-architecture.svg?raw';

// Projects in display order. `gallery` holds the images of the carousel, first one first; each has a short
// title, a caption that says what the picture shows, and alt text for screen readers.
export const projects = [
  {
    slug: 'heartcare', title: 'HeartCare AI', subtitle: 'A hospital information assistant that cites its sources',
    kind: 'LLM agent & retrieval', period: 'July 2026', role: 'Tech Lead · AI Lead · Core Engineer',
    tags: ['Go', 'Python', 'RAG', 'BGE-M3', 'MCP', 'React / TypeScript', 'Docker'],
    summary: 'A Vietnamese-language assistant for patients of Hanoi Heart Hospital. An LLM agent answers questions about services, prices, health-insurance (BHYT) coverage, procedures and doctor schedules, cites the passages it used, and refuses or redirects when evidence is missing or a question sounds like an emergency.',
    gallery: [
      { src: 'figures/heartcare/demo-1.webp', title: 'Price and coverage, with the source row.',
        alt: 'HeartCare AI chat answering a question about pacemaker implantation: the reference price, BHYT coverage note and the cited source row.',
        caption: 'A patient asks whether insurance pays for a pacemaker and what it costs. The answer quotes the reference price and shows the row it came from.' },
      { src: 'figures/heartcare/demo-2.webp', title: 'Emergency routing.',
        alt: 'Answer to a report of severe chest pain telling the user to call 115 and giving no treatment advice.',
        caption: 'Emergency symptoms are sent straight to 115, with no medical advice.' },
      { src: 'figures/heartcare/demo-3.webp', title: 'Hospital procedure.',
        alt: 'Answer describing outpatient reception steps from the hospital procedure document.',
        caption: 'A question about outpatient reception, answered step by step from the hospital process document.' }
    ],
    galleryNote: 'Screenshots from a local run of the repository’s retrieval-only demo mode, which answers from retrieved passages without calling an LLM. Sidebar cropped.',
    facts: [['0.96', 'Recall@1 after reranking'], ['0.98', 'MRR@5'], ['16', 'MCP tools']],
    repository: 'https://github.com/h2bach/hospital-chatbot',
    glance: [
      'A Go agent calls an LLM (DeepSeek, Gemini or FPT) with tool calling and reaches its data through an MCP layer: one retrieval tool, 14 hospital-data tools and a clock tool.',
      'The retrieval service indexes the hospital price list, BHYT coverage data with its legal basis, and the patient reception process, with no duplicate ids.',
      'Every answer carries numbered citations; opening one shows the cited passage and its neighbours from the same section.',
      'It runs on a Linux server as a research demo. It is not a hospital service.'
    ],
    question: 'How can a hospital assistant answer patients’ administrative questions quickly without inventing prices, rules or schedules?',
    contribution: 'I came up with HeartCare AI and built the path from documents to cited answers: a BHYT index that keeps each covered service linked to its legal basis, evidence retrieval over MCP with inline citations and a “view context” API, reranking and the retrieval evaluation. I also wrote the synthetic hospital dataset and the data-service API schema used during development, and prepared the repository for public release.',
    sections: [
      { heading: 'Architecture', text: 'Four services run under Docker Compose. Only the chat and the data dashboard are exposed; the retrieval core and the hospital information service talk inside the Docker network. Retrieval runs on CPU by default.', svg: heartcareSvg },
      { heading: 'From question to cited answer', text: 'The agent never passes a source to the reader on the model’s word alone. It records what each tool returned, and only citations that match that record reach the answer.', bullets: ['The agent works in a loop: the model asks for a tool, the agent runs it and returns the result, up to 30 turns per question.', 'Each tool result is stored as evidence with its own id. The model cites ids; the agent validates them and turns them into numbered citations.', 'The retrieval core labels each result as exact, approximate, insufficient or blocked, so the assistant knows when it should not answer.', 'Requests rotate across the configured LLM providers and move to the next one after a failure. A tool-calling sequence stays with one provider so its context is not broken.', 'Questions can also be spoken: the chat records audio and a speech-to-text service turns it into a question.'] },
      { heading: 'Keeping hospital data current', text: 'Doctors, rooms, schedules and scheduling rules live in 10 structured datasets behind a Go service, so changing facts are looked up rather than remembered by the model.', bullets: ['Every edit carries the version it started from. If someone else changed the data first, the save is refused instead of overwriting their work.', 'Primary keys and references between datasets are checked before anything is saved, and files are replaced in one step.', 'The dashboard receives changes as they happen through server-sent events.'] },
      { heading: 'Retrieval that can be checked', text: 'Questions are answered from three sources. Each chunk keeps its source line and, for BHYT entries, the legal documents it rests on, so a citation can point back to the exact row.', table: [['Source', 'What it holds'], ['BHYT coverage data', 'Covered services, prices and the legal documents linked to them'], ['Hospital price list', 'Service names and prices, normalised from the published list'], ['Reception process', 'Steps of the patient intake procedure']] },
      { heading: 'Measuring the retriever', text: 'Retrieval was tested against a golden set of 28 questions. Lexical BM25 and BGE-M3 dense retrieval were fused with reciprocal rank fusion, then re-scored with bge-reranker-v2-m3 over the top 20 candidates. Reranking lifted Recall@1 from 0.79 to 0.96. On a separate process-and-price subset it lowered Recall@1 (0.77 to 0.69), which is why the evaluation scripts are kept in the repository and run per source.', table: [['Retrieval setup', 'Recall@1', 'MRR@5'], ['BM25 (lexical)', '0.82', '0.82'], ['BGE-M3 dense', '0.89', '0.91'], ['Hybrid (reciprocal rank fusion)', '0.79', '0.87'], ['Hybrid + bge-reranker-v2-m3', '0.96', '0.98']] },
      { heading: 'Safety and scope', text: 'The assistant is not a medical device. It does not diagnose, prescribe or read medical records.', bullets: ['Emergency symptoms such as chest pain or fainting get an instruction to call 115 or go to the emergency department, with no treatment advice.', 'When retrieved evidence is not enough, the assistant says so and points to the hospital’s own channels.', 'Chat sessions are kept apart by device, so one device does not see another’s conversation.', 'API keys stay in environment variables; the public repository has security and contribution guides and an Apache 2.0 licence.'] },
      { heading: 'Testing and delivery', text: 'Each part has its own test suite, and the system starts with one docker compose command. Health checks hold the agent back until the services it depends on are ready.', table: [['Part', 'Test functions', 'Tool'], ['Agent and data service', '52', 'Go test'], ['Retrieval core', '34', 'pytest'], ['Chat and dashboard', '9', 'Vitest']] }
    ]
  },
  {
    slug: 'bquant', title: 'BQuant', subtitle: 'A stock-market platform with DL and LLM agent analytics, and portfolio optimisation using QAOA',
    kind: 'Data engineering & agents', period: '2025 - present', role: 'Sole developer · personal project',
    tags: ['Python', 'SQL / dbt', 'DuckDB', 'LLM agents', 'Qiskit / QAOA'],
    summary: 'A Vietnamese stock-market research platform with deep-learning and LLM agent analytics on a tested market-data warehouse, and portfolio optimisation using QAOA.',
    gallery: [
      { src: 'figures/bquant.webp', title: 'How BQuant fits together.',
        alt: 'Illustration of BQuant: market data flowing through a data warehouse into charts, AI agents and a portfolio.',
        caption: 'Market data flows through a tested warehouse into analytics and AI agents, then into portfolio optimisation. Illustration.' },
      { src: 'figures/bquant/index-chart.webp', dark: true, title: 'Market page.',
        alt: 'BQuant market page: one year of VN-Index candles with 50 and 200 session averages and a colour strip marking the trend.',
        caption: 'One year of the VN-Index with 50 and 200 session averages. The strip below the chart marks the trend of each session.' },
      { src: 'figures/bquant/data-quality.webp', dark: true, title: 'Data quality page.',
        alt: 'BQuant data quality page: a bar chart of flagged symbol-days by reason, with untraded days the most common.',
        caption: 'Why some days are flagged and kept away from strategies. Most are days without trading.' }
    ],
    galleryNote: 'App screens taken on 28 December 2026. Signals and ticker-level results are left out on purpose.',
    facts: [['99.94%', 'VN30 rows passing checks'], ['71%', 'QAOA solves at the exact optimum']],
    repository: 'https://github.com/h2bach/BQuant',
    report: 'projects/bquant/report/',
    glance: [
      'The running app holds multi-year daily data for every ticker that has been in VN30, delisted names included.',
      'Layered dbt models (staging, intermediate, marts) are guarded by automated data tests, all passing in the latest public build.',
      'A web app built on this data has five sections: market, signals, symbols, portfolio and data quality. Backtests follow Vietnamese trading rules, and the final 12 months stay locked.'
    ],
    question: 'How can market data, quantitative signals, AI reasoning and constrained portfolio construction work together in one research and decision-support platform?',
    contribution: 'I designed and built BQuant alone: the market-data foundation, the SQL analytics, custom Python agents, simulated trading and backtesting, learned ranking models, a QAOA portfolio optimisation prototype and the web app that shows all of it.',
    sections: [
      { heading: 'The data solution', text: 'The public repository holds an earlier snapshot: multi-year daily VN30 history plus 15-minute bars. Canonical market observations live in DuckDB, with Parquet files for downstream charting. Intraday delta data is kept apart from the stable base and reconciled at the end of the day. A file manifest records coverage and supports freshness checks. The same models also run on BigQuery through a second dbt target.', bullets: ['Python workflows handle daily, intraday, universe and market-index data.', 'Five staging models normalise source data; six intermediate models compute reusable features; five marts expose analytical outputs.', 'SQL uses CTEs, joins, lag-based returns, rolling windows and conditional quality classifications.'] },
      { heading: 'Lineage', text: 'Six warehouse tables flow through staging, intermediate and mart layers. The diagram is generated from the dbt manifest.', svg: lineageSvg },
      { heading: 'Modelling decisions', text: 'The daily grain is symbol × trading date; intraday observations use symbol × bar time. Universe membership is kept separately so calculations follow the active VN30 universe. Data quality is an output of its own, not an assumption.', table: [['Layer', 'Examples', 'Purpose'], ['Staging · 5', 'Daily OHLCV, intraday, index, universe, manifest', 'Normalise keys and source observations'], ['Intermediate · 6', 'Returns, liquidity, breadth, freshness', 'Reuse calculations across outputs'], ['Marts · 5', 'Features, market regime, technical signals, quality, agent context', 'Provide consistent downstream datasets']] },
      { heading: 'Data quality as a feature', text: 'Prices are checked before any strategy may use them. A flag uses only what was known on that day, so later knowledge does not leak into past decisions. For stocks while they were in VN30, 99.94% of rows pass, and 98.3% pass across every tracked ticker.', table: [['Flag', 'What it catches'], ['Untraded', 'Days with no trading in the stock'], ['Source mismatch', 'Data sources that disagree'], ['Outside limits', 'Prices beyond the daily price limits'], ['Invalid OHLC', 'Open, high, low and close that contradict each other'], ['After gap', 'The day that follows a gap in the data']] },
      { heading: 'Index membership with evidence', text: 'A backtest on today’s VN30 list would quietly favour companies that survived. BQuant stores when each ticker joined and left the index, and links the exchange document or press report behind each change. Entries before the first documented change are marked as derived.' },
      { heading: 'Backtests with local trading rules', text: 'Simulated portfolios pay fees and tax, wait for T+2.5 settlement, and respect price limits and volume caps. I make no performance claim here: the last 12 months are a locked holdout that has not been opened.', bullets: ['Learned ranking models (GRU, LightGBM, ridge) are compared with rule-based selection and classical allocation: equal weight, mean-variance, risk parity and minimum variance.', 'Every strategy is measured against equal weight with a 95% interval, so a difference that could be chance is shown as such.', 'A small-account study measures what whole lots of 100 shares and costlier odd lots do to each portfolio.'] },
      { heading: 'Checking the quantum optimiser', text: 'Asset selection is written as a QUBO and solved with QAOA in simulation. Exact enumeration gives the true optimum for the same problem, so the quantum result can be graded. Over 96 solves with 12,870 feasible portfolios each, QAOA found the exact optimum 71% of the time.', table: [['Solver', 'Solves', 'Found the optimum', 'Median rank', 'Worst rank'], ['Exact enumeration', '96', '100%', '1', '1'], ['QAOA (simulated)', '96', '71%', '1', '11']] },
      { heading: 'Asking the data', text: 'The market page has a question box that accepts Vietnamese or English. Answers quote stored rows only, so a reply can be traced to the warehouse.' },
      { heading: 'Agents and optimisation on top of the marts', text: 'Research components sit on the marts and stay separate from the data foundation:', bullets: ['Technical-indicator signals and market context.', 'Walk-forward backtesting with a simulated trading ledger.', 'Custom Python LLM agents for market, symbol and risk analysis, with persisted knowledge and recommendation records.', 'A QAOA portfolio-selection prototype (Qiskit simulation) with a classical fallback.'] }
    ]
  },
  {
    slug: 'neoantigen', title: 'MHPE', subtitle: 'Neoantigen prediction with a Mixture-of-Experts model',
    kind: 'Deep learning research', period: 'June 2024 - present', role: 'First author · model design and evaluation',
    tags: ['PyTorch', 'BiLSTM', 'Cross-attention', 'Mixture-of-Experts', 'Bioinformatics'],
    summary: 'Research on peptide-HLA prediction that combines sequence representations and several expert groups, published at ICCBB 2025 (ACM).',
    gallery: [
      { src: 'figures/mhpe.webp', title: 'The paper.',
        alt: 'First page of the MHPE paper at ICCBB 2025, showing the title, authors and abstract.',
        caption: 'First page of the MHPE paper, published at ACM ICCBB 2025.' },
      { src: 'figures/mhpe/architecture.webp', title: 'Model architecture.',
        alt: 'MHPE architecture diagram: HLA and peptide sequences pass through BLOSUM62 encoding, Bi-LSTM and cross-attention, are concatenated, go to three experts and a softmax gate network, and give a binding prediction.',
        caption: 'HLA and peptide sequences are encoded, linked by cross-attention, then passed to three experts: binding affinity, antigen processing and presentation. A gate weights their outputs.' },
      { src: 'figures/mhpe/results.webp', title: 'Accuracy and AUC-ROC.',
        alt: 'Two bar charts comparing a single model with MHPE. Multi-allelic: accuracy 97.6% and 98.9%, AUC-ROC 75.2% and 71.8%. Mono-allelic: accuracy 97.5% and 98.9%, AUC-ROC 85.6% and 79.7%.',
        caption: 'Against a single model, MHPE raises accuracy to 98.9% on both benchmark sets while AUC-ROC falls, a trade-off the paper discusses.' },
      { src: 'figures/mhpe/gate-weights.webp', title: 'What the gate listens to.',
        alt: 'Bar charts of average gate weights for twelve experts on the multi-allelic and mono-allelic sets; antigen-processing expert AP-1 has the largest weight in both, 0.163 and 0.133.',
        caption: 'Average weight given to each expert. One antigen-processing expert (AP-1) leads on both sets.' }
    ],
    galleryNote: 'Figures from the ICCBB 2025 paper by Bach Huu Hoang and Thanh Hai Dang.',
    facts: [['ICCBB 2025', 'ACM publication'], ['5-fold', 'grouped validation']], repository: null, publication: 'https://doi.org/10.1145/3789938.3789948',
    question: 'How can a model combine different biological signals when predicting peptide-HLA interactions for neoantigen candidate prioritisation?',
    contribution: 'Designed and implemented a Mixture-of-Experts framework in PyTorch that combines sequence encoding, recurrent modelling and peptide-HLA cross-attention, and evaluated it with grouped five-fold validation and ablations.',
    sections: [
      { heading: 'Biologically informed inputs', text: 'Peptide and HLA sequences are encoded with BLOSUM62, which brings amino-acid similarity into the model and gives it a starting point for learning peptide-HLA relationships.' },
      { heading: 'Sequence modelling and cross-attention', text: 'BiLSTM encoders model sequence context. Peptide-HLA cross-attention links the two inputs, so the prediction considers their relationship instead of treating them as isolated sequences.' },
      { heading: 'Expert groups and gating', text: 'Several expert groups each contribute a prediction or representation; a gating network learns how to weight them for the final output.' },
      { heading: 'Evaluation', text: 'Accuracy and ROC-AUC were reported at ICCBB 2025. Continuing ablation work examines how each expert group contributes.', bullets: ['Grouped five-fold validation to test generalisation.', 'Ablations that remove individual signals and experts.'] }
    ]
  },
  {
    slug: 'biodiversity', title: 'BiodiversityVN', subtitle: 'From species records to phylogenetic trees',
    kind: 'Scientific data platform', period: 'May 2025 - June 2026', role: 'Platform extension and integration · Project CN.3780, Ministry of Science and Technology',
    tags: ['Node.js', 'MongoDB', 'Elasticsearch', 'BLAST', 'IQ-TREE'],
    summary: 'Extension of an existing biodiversity platform that connects structured species data, genetic-sequence search and phylogenetic analysis for conservation research.',
    gallery: [
      { src: 'figures/biodiversity/home.webp', title: 'Home page.',
        alt: 'Biodiversity Vietnam home page with a short introduction in Vietnamese and two buttons: search by DNA and search species information.',
        caption: 'The platform opens on two routes: search by DNA sequence or search by species.' },
      { src: 'figures/biodiversity/dna-search.webp', title: 'DNA search.',
        alt: 'DNA search form with a sample name, the Cytochrome B gene selected, a pasted sequence, and BLAST and IQ-TREE buttons.',
        caption: 'Paste a sequence or upload a FASTA file, choose the gene, then run BLAST or build a tree.' },
      { src: 'figures/biodiversity/blast.webp', title: 'BLAST match.',
        alt: 'BLAST result for accession KJ425277, Muntiacus truongsonensis, with 99.65% identity and the base-by-base alignment.',
        caption: 'The closest record is the Annamite muntjac (Muntiacus truongsonensis), at 99.65% identity, with the full alignment.' },
      { src: 'figures/biodiversity/tree.webp', title: 'Phylogenetic tree.',
        alt: 'Phylogenetic tree with four leaves; the query sequence sits next to KJ425277, apart from KJ425282 and KJ425284.',
        caption: 'MUSCLE aligns the matches and IQ-TREE infers the tree. The query sits beside the Annamite muntjac, apart from the other two muntjacs.' },
      { src: 'figures/biodiversity/species-search.webp', title: 'Species search.',
        alt: 'Species search results for the Vietnamese word voọc, listing four langur and snub-nosed monkey species.',
        caption: 'A search for “voọc” (langur) returns matching species by Vietnamese, English and scientific name.' }
    ],
    galleryNote: 'Screens from a local run on 28 December 2026 with the species records in the repository. The query is a reference sequence already held in the database, used as a test sample.',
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
  { date: 'Oct 2026 - now', title: 'Lecturer', company: 'PTIT · Faculty of Information Technology 1', points: [
    'Teach in the Department of Software Engineering.',
    'Research machine learning for cancer genomics, natural language processing, and model optimisation and quantisation.'
  ] },
  { date: 'Aug 2023 - Sep 2026', title: 'Researcher & TA', company: 'VNU University of Engineering and Technology', points: [
    'Cancer genomics: deep learning for neoantigen prediction and discovery (ACM ICCBB 2025).',
    'Quantum optimisation: QUBO formulations, applied to maximum parsimony phylogenetic trees (Springer FDSE 2024).',
    'Natural language processing research.',
    'Teaching: Introduction to Programming (Practice), Data Structures and Algorithms (Practice), Computational Thinking (Practice), and Probability and Statistics.'
  ] },
  { date: 'Feb - Aug 2024', title: 'Data crawling collaborator', company: 'LEXENGINE', points: [
    'Collected Vietnamese legal documents for the LEXCentra retrieval system.',
    'Organised the corpus with word2vec-based classification.'
  ] },
  { date: 'Oct 2023 - Feb 2024', title: 'Data operations intern', company: 'Singapore-based hedge fund', points: [
    'Prepared datasets for researchers with Python and SQL.',
    'Built Plotly and Tableau charts and deployed a Dash dashboard for research outputs.'
  ] },
  { date: 'Jun - Nov 2023', title: 'Technical support specialist', company: 'Synodus JSC', points: [
    'Reproduced platform issues for users and escalated them to developers.'
  ] },
  { date: 'May - Sep 2022', title: 'AI engineer intern', company: 'GHTK Tech · NLP department', points: [
    'Used fastText for Vietnamese address retrieval and search suggestions.',
    'Optimised lookups to run about 300× as fast as Elasticsearch full-text search alone.'
  ] }
];

export const publications = [
  { title: 'Neo-antigen prediction using Mixture of Experts for HLA-peptides interactions with multi-factors incorporated', venue: 'ICCBB 2025 · ACM', url: 'https://doi.org/10.1145/3789938.3789948', authors: 'Bach Huu Hoang, Thanh Hai Dang', detail: '2025 9th International Conference on Computational Biology and Bioinformatics (ICCBB 2025), Tokyo, Japan, pp. 76-81. ACM, 2025', doi: '10.1145/3789938.3789948' },
  { title: 'Quantum Approach for Constructing Phylogenetic Maximum Parsimony Tree', venue: 'FDSE 2024 · Springer', url: 'https://doi.org/10.1007/978-981-96-0437-1_12', authors: 'Hoang Huu Bach, Duc Kien Nguyen, Nghiem Nguyen Viet Dung', detail: 'Future Data and Security Engineering (FDSE 2024), Communications in Computer and Information Science, vol. 2310, pp. 158-170. Springer, 2024', doi: '10.1007/978-981-96-0437-1_12' },
  { title: 'An Empirical Heuristic Algorithm for Solving the Student-Project Allocation Problem with Ties', venue: 'ICAART 2023', url: 'https://doi.org/10.5220/0011731800003393', authors: 'Hoang Huu Bach, Nguyen Thi Thuong, Son Thanh Cao', detail: 'Proceedings of the 15th International Conference on Agents and Artificial Intelligence (ICAART 2023), vol. 3, pp. 665-672. SCITEPRESS, 2023', doi: '10.5220/0011731800003393' },
  { title: 'An Improved Reverse Distillation Model for Unsupervised Anomaly Detection', venue: 'IMCOM 2023 · IEEE', url: 'https://doi.org/10.1109/IMCOM56909.2023.10035610', authors: 'Nguyen Van Duc, Hoang Huu Bach, Le Hong Trang', detail: '2023 17th International Conference on Ubiquitous Information Management and Communication (IMCOM), pp. 1-6. IEEE, 2023', doi: '10.1109/IMCOM56909.2023.10035610' }
];

export const skills = [
  ['Deep learning', 'PyTorch, representation learning, BERT, fastText and word2vec embeddings, BiLSTM, GRU, cross-attention, Mixture-of-Experts'],
  ['Retrieval and search', 'Vector retrieval, Elasticsearch, BM25, BGE-M3, reranking, retrieval evaluation'],
  ['LLM systems', 'RAG, tool calling, MCP, validated citations, provider failover'],
  ['Machine learning', 'LightGBM, ridge regression, grouped cross-validation, ablations, holdout discipline'],
  ['Data', 'Python, SQL, dbt, DuckDB, Parquet, BigQuery target, data tests'],
  ['Software', 'Go, Python, TypeScript/React, Node.js, FastAPI, MongoDB, Docker Compose, Git, Linux deployment']
];

// Teaching: courses taught and open course materials.
export const teaching = {
  intro: 'I have taught programming, algorithms and statistics since 2023, first as a teaching assistant at VNU-UET and, since October 2026, as a lecturer at PTIT. I write my own lab materials so students learn by running code on real data.',
  materials: [
    {
      title: 'Probability and Statistics labs (UET.MAT1052)', place: 'VNU-UET · 2026', lang: 'Vietnamese',
      gallery: [
        { src: 'figures/teaching/lab-scatter.webp', title: 'Lab 1: three penguin species.',
          alt: 'Scatter plot of penguin bill length against bill depth, coloured by species: Adelie, Chinstrap and Gentoo.',
          caption: 'Bill length against bill depth separates the species, a pattern that one overall trend line would hide.' },
        { src: 'figures/teaching/lab-violin.webp', title: 'Lab 1: comparing groups.',
          alt: 'Violin plots with box plots inside for bill length in Adelie, Chinstrap and Gentoo penguins.',
          caption: 'A violin shows the shape of the data and the box inside shows median and quartiles.' },
        { src: 'figures/teaching/lab-binomial.webp', title: 'Lab 10: hypothesis testing.',
          alt: 'Binomial distribution centred on 50 with the right tail from 62 upwards highlighted.',
          caption: 'The highlighted tail is the chance of a result of 62 or more if the null hypothesis is true.' },
        { src: 'figures/teaching/lab-overfitting.webp', title: 'Lab 15: overfitting.',
          alt: 'Line chart on a log scale: training error keeps falling with polynomial degree while validation error rises sharply after degree 8.',
          caption: 'Training error keeps falling as the polynomial grows, while validation error shoots up after degree 8.' }
      ],
      text: 'A full semester of Jupyter labs for the course: 14 weekly notebooks plus a supplementary lab, each opening with a concrete question, from summarising data and conditional probability to bootstrap, hypothesis tests, causal effects, regression and logistic models. Every lab opens in Google Colab and comes in two plotting versions (Plotnine, and Matplotlib with Plotly).',
      facts: [['14', 'weekly labs'], ['24', 'datasets'], ['2', 'plotting versions']],
      note: 'Content follows the UET.MAT1052 syllabus and course materials translated by lecturers of the Faculty of IT, VNU-UET; the topic order draws on UC Berkeley’s Stat 20.',
      links: [['Course repository', 'https://github.com/h2bach/UET.MAT1052-Labs-Materials'], ['Open week 1 in Colab', 'https://colab.research.google.com/github/h2bach/UET.MAT1052-Labs-Materials/blob/main/W1_CauHoiVaDuLieu.ipynb']]
    },
    {
      title: 'AI for Beginners', place: 'Short course · Sep - Oct 2026', lang: 'Vietnamese',
      gallery: [],
      text: 'A weekly course on machine-learning fundamentals for beginners, with slides, teaching scripts, homework and a student hub, from first models to neural networks.',
      facts: [],
      links: []
    }
  ],
  courses: [
    ['PTIT · since Oct 2026', 'Lecturer, Department of Software Engineering, Faculty of Information Technology 1'],
    ['VNU-UET · 2023 - 2026', 'INT1008 Introduction to Programming (Practice) · INT2210 Data Structures and Algorithms (Practice) · COM1050 Computational Thinking (Practice) · MAT1052 / MAT1101 Probability and Statistics']
  ]
};
