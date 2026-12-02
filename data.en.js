/* =========================================================
   PORTFOLIO CONTENT — ENGLISH VERSION (used by en.html)
   Same structure as data.js: when you change data.js,
   make the same change here.
   ========================================================= */
window.CONFIG = {
  name: "Molka Amara",
  role: "Data Engineer · BI, AI & RPA",
  photo: "assets/molka.png",
  cv: null,                    // e.g. "assets/CV-Molka-Amara-EN.pdf"
  introVideo: null,            // e.g. "assets/presentation.mp4"
  email: "molkaamara30@gmail.com",
  linkedin: "https://www.linkedin.com/in/amara-molka-b002902a2",
  linkedinLabel: "in/amara-molka",
  github: "https://github.com/molka0000",
  city: "Tunis, Tunisia",
  openToWork: true
};

window.TOOLS = [
  ["Python","#3d5a99"],["Power BI","#8fb3e0"],["Qlik Sense","#6b8fc9"],["UiPath","#4b3b7a"],
  ["LangChain","#7a6bb3"],["ChromaDB","#4b3b7a"],["Talend","#7a6bb3"],["SQL Server","#4b3b7a"],
  ["scikit-learn","#8fb3e0"],["LightGBM","#6b8fc9"],["Power Automate","#3d5a99"],["Streamlit","#4b3b7a"],
  ["Flask","#7a6bb3"],["Angular","#4b3b7a"],["OpenCV","#6b8fc9"],["Git","#4b3b7a"]
];

window.PROJECTS = [
{
  id:"amayas", featured:true, hot:"Flagship project",
  title:"AI assistant for bank advisors",
  ctx:"Final-year internship · Amayas Consulting, Paris · 2025",
  domain:"Generative AI", cats:["ia"],
  short:"A chatbot that answers bank advisors' regulatory questions, summarizes industry news for them and suggests the right products for each client.",
  lede:"My final-year project, built on my own in six months. The idea: a bank advisor should no longer have to dig through 300-page PDFs to answer a client. They ask their question, and the assistant answers by citing the right article of law.",
  tags:["Python","LangChain","ChromaDB","Llama 3 (Groq)","LightGBM","Streamlit","SQLite","pytest"],
  cover:"assets/amayas-accueil.jpg",
  kpis:[["3","integrated modules"],["90%","classification precision"],["85%","recommendation accuracy"],["~11 ms","semantic search"]],
  parts:[
    {t:"The starting point", s:"Too many texts, not enough time", h:`<p>A bank advisor is expected to know the French Insurance Code, Monetary and Financial Code and Consumer Code, keep up with the news, and on top of that give each client good advice. In practice, they spend a lot of time searching through PDFs and institutional websites. That is the time I wanted to give back to them.</p>`},
    {t:"Architecture", s:"Streamlit, LangChain, two vector databases", h:`<p>The Streamlit interface relies on LangChain to orchestrate the LLM. Two ChromaDB databases keep regulation and news separate, and SQLite stores the history. Three external services: the Groq API for the LLM, the Banque de France Webstat API for interest rates, and NewsAPI plus RSS feeds for the news.</p>`},
    {t:"Regulatory chat (RAG)", s:"Answers sourced from the official codes", h:`<ul>
      <li><strong>Knowledge base</strong> built from the codes published on Légifrance.</li>
      <li><strong>Hierarchical chunking</strong> into 800-character passages (100-character overlap), with the article number stored as metadata.</li>
      <li><strong>Embeddings</strong> with all-MiniLM-L6-v2 in ChromaDB, cosine search (k = 5, threshold 0.5).</li>
      <li><strong>Query rewriting</strong> using the chat history, then a streamed answer from Llama 3.3 70B, with its sources.</li>
      <li><strong>Two summarization strategies</strong> compared: iterative refinement and asynchronous tree summarization.</li>
      <li><strong>Function calling</strong>: for a rate (Livret A, usury rate…), the model queries the Banque de France API instead of making up a number.</li></ul><figure class="pfig" data-zoom><img src="assets/amayas-archi-rag.jpg" alt="Architecture of the regulatory RAG chatbot" loading="lazy"><figcaption>Architecture of the regulatory RAG chatbot</figcaption></figure><figure class="pfig" data-zoom><img src="assets/amayas-create-refine.jpg" alt="Summarization by iterative refinement" loading="lazy"><figcaption>Summarization by iterative refinement</figcaption></figure><figure class="pfig" data-zoom><img src="assets/amayas-archi-function-calling.jpg" alt="Function calling to the Banque de France Webstat API" loading="lazy"><figcaption>Function calling to the Banque de France Webstat API</figcaption></figure>`},
    {t:"Proactive news watch", s:"Banking news turned into Q&A", h:`<ul>
      <li>Collection through NewsAPI and institutional RSS feeds (AMF, Les Échos, French Ministry of the Economy…).</li>
      <li>Cleaning, deduplication and a relevance score based on keywords and source.</li>
      <li><strong>Hybrid classification</strong>: a domain dictionary first, then Llama 3.1 8B for ambiguous cases (90% precision).</li>
      <li>Generated questions and answers, sorted into 5 families and 18 sub-families.</li></ul><figure class="pfig" data-zoom><img src="assets/amayas-archi-proactif.jpg" alt="Architecture of the proactive news watch module" loading="lazy"><figcaption>Architecture of the proactive news watch module</figcaption></figure>`},
    {t:"Product recommendation", s:"Machine learning, explained by the LLM", h:`<ul>
      <li><strong>5 models compared</strong> on a simulated client dataset (~5,400 profiles): <strong>LightGBM selected</strong>, 85.25% accuracy, macro F1 0.857.</li>
      <li>Financial indicators computed: debt ratio, disposable income, savings and borrowing capacity.</li>
      <li>Eligibility rules per product: mortgage, car loan, life insurance, Livret A and LDDS savings accounts, protection insurance.</li>
      <li>Top 3 products with a personalized explanation written by the LLM, sent to the client by email.</li></ul>
      <p>The engine runs in three steps, orchestrated by a <strong>Recommandation_Engine</strong> called from the Streamlit interface:</p>
      <ol class="steps"><li><strong>Validation</strong>: the ProfileAnalyzer checks the profile entered by the advisor (JSON schema) and computes its financial health.</li><li><strong>Prediction</strong>: the Product_Matcher loads the LightGBM model and its encoder, then ranks the products by score.</li><li><strong>Formatting</strong>: the LLM_Formatter (Llama via Groq) writes the advice that goes with the best option.</li></ol>
      <figure class="pfig" data-zoom><img src="assets/amayas-archi-recommandation.jpg" alt="Architecture of the recommendation system" loading="lazy"><figcaption>Architecture of the recommendation system: Streamlit interface and three-step backend</figcaption></figure>`},
    {t:"What I took away", s:"Honestly", h:`<p>When I started, I knew almost nothing about LLMs or chatbots. I took Coursera courses in the evenings, read a lot of documentation, and ended up delivering a complete assistant. It is probably the project I am proudest of.</p>
      <p>The hardest part was not the code. It was making sure the chatbot did not say just anything. I checked its answers one by one against the legal texts, and ran a huge number of tests before I was satisfied.</p>`}
  ],
  results:[["Semantic search","average time over 50 queries","~11 ms"],["RAG, preliminary evaluation","7 reference questions","F1 84%"],["LLM choice","4 models compared","Llama 3.3 70B"],["News classification","precision","90%"],["Recommendation","accuracy / macro F1","85.25% / 0.857"]],
  next:"Integrate the recommendation directly into the chat, broaden the RAG evaluation, automate updates to the regulatory base, then containerize with Docker and publish an online demo.",
  gallery:[
    {src:"assets/amayas-archi-rag.jpg",cap:"Architecture of the regulatory RAG chatbot"},
    {src:"assets/amayas-archi-proactif.jpg",cap:"Architecture of the proactive news watch"},
    {src:"assets/amayas-archi-function-calling.jpg",cap:"Function calling to the Banque de France"},
    {src:"assets/amayas-create-refine.jpg",cap:"Summarization by iterative refinement"},
    {src:"assets/amayas-accueil.jpg",cap:"Chatbot home page and available topics"},
    {src:"assets/amayas-themes.jpg",cap:"News questions sorted by topic"},
    {src:"assets/amayas-profils.jpg",cap:"Sample client profiles to start an analysis"},
    {src:"assets/amayas-recommandation.jpg",cap:"Financial analysis and recommended products"},
    {src:"assets/amayas-synthese-llm.jpg",cap:"Personalized summary written by the LLM"}
  ],
  videos:[]
},
{
  id:"depression", featured:true, hot:"New",
  title:"NLP pipeline analyzing #Depression posts",
  ctx:"Data Engineer technical assignment · hiring process · 2026",
  domain:"Data engineering & AI", cats:["de","ia"],
  short:"Collecting social media posts, cleaning them, analyzing sentiment and topics with Hugging Face, storing them in MongoDB and serving a FastAPI API, all with Docker Compose.",
  lede:"An end-to-end pipeline around a sensitive subject: collect posts published with the #Depression hashtag, clean them, detect their sentiment and the topics they cover, then expose the results through an API. Four containerized services that start with a single command.",
  tags:["Python","FastAPI","Pydantic","Hugging Face","RoBERTa","BART-MNLI","MongoDB","Docker Compose","pytest"],
  cover:"assets/depression-architecture.svg",
  repo:"https://github.com/molka0000/social-media-nlp-pipeline",
  kpis:[["4","Docker services"],["2","Hugging Face models"],["10","topics detected"],["6","API endpoints"]],
  parts:[
    {t:"Collection", s:"Several sources, one interface", h:`<ul>
      <li>Connectors for the <strong>X API v2</strong>, <strong>twikit</strong>, the <strong>Facebook Graph API</strong> and a set of mock posts for demonstration.</li>
      <li>Raw posts are stored in MongoDB, then sent to the API for analysis.</li>
      <li><strong>Pseudonymization</strong>: the author ID is replaced with a salted hash; texts are only used for aggregate analysis.</li>
      <li>Limitations documented honestly: search on X is paid and scraping without the API is forbidden by its terms of service; Facebook no longer allows hashtag search. The pipeline therefore also runs on a mock dataset, with no real data at all.</li></ul>`},
    {t:"Cleaning", s:"Two levels of text", h:`<ul>
      <li><strong>clean_text</strong>: URLs, mentions and emojis removed, but case and punctuation kept, because Transformer models work better on natural text.</li>
      <li><strong>normalized_text</strong>: lowercase, no accents or punctuation, for search and statistics.</li>
      <li>Hashtags are kept as words (#MentalHealth becomes "Mental Health") because they carry meaning.</li></ul>`},
    {t:"NLP analysis", s:"Sentiment and topics with Hugging Face", h:`<ul>
      <li><strong>Sentiment</strong>: a RoBERTa model trained on tweets (cardiffnlp), suited to social media language: positive, neutral or negative.</li>
      <li><strong>Topics</strong>: multi-label <strong>zero-shot</strong> classification with BART-MNLI, with no labeled data. Ten configurable topics: loneliness, symptoms, anxiety, psychological support, treatment, work and studies, relationships, suicidal thoughts, hope and recovery, awareness.</li>
      <li>Detection threshold adjustable through an environment variable, batch processing.</li></ul>`},
    {t:"API and storage", s:"FastAPI and MongoDB", h:`<ul>
      <li>Six routes: <code>/health</code>, <code>/clean</code>, <code>/analyze</code>, <code>/posts/process</code>, <code>/posts</code> (filters by sentiment, topic and source) and <code>/stats</code>.</li>
      <li>Input validation with <strong>Pydantic</strong> and automatic Swagger documentation.</li>
      <li>MongoDB with a <strong>unique index</strong> on the post ID (collection can be rerun without duplicates) and indexes on sentiment, topic and date.</li>
      <li>Unit tests with pytest.</li></ul>`},
    {t:"Deployment", s:"Four services, one command", h:`<p>Docker Compose starts the scraper, the API, MongoDB and mongo-express (a web interface to browse the database). Hugging Face models are cached in a volume, and the scraper waits for the API to be ready before sending posts.</p>
      <p>Possible improvements: scheduling with Airflow, a message queue between the scraper and the API, a multilingual model for French and Arabic, a dashboard and alerts on at-risk posts.</p>`}
  ],
  gallery:[{src:"assets/depression-architecture.svg",cap:"Pipeline architecture"}],
  videos:[]
},
{
  id:"toxicite", featured:true,
  title:"Toxicity analysis pipeline for news articles",
  ctx:"Data Engineer technical assignment · hiring process · 2026",
  domain:"Data engineering & AI", cats:["de","ia"],
  short:"From collecting articles on 8 news sites to a containerized prediction API, with MongoDB, FastAPI, a Hugging Face model and Docker.",
  lede:"A hiring assignment due in two days, which I treated as a real project: collect recent articles, build an API that tells whether a text is toxic, analyze the results by site, then deploy everything with Docker.",
  tags:["Python","requests","trafilatura","MongoDB","FastAPI","Pydantic","Hugging Face","DistilBERT","pandas","Docker"],
  cover:"assets/toxicite-architecture.svg",
  kpis:[["146","articles collected"],["7 / 8","sites collected"],["4","building blocks: collection, API, analysis, Docker"],["0%","toxic articles"]],
  parts:[
    {t:"Collecting the articles", s:"8 sites, from RSS to full text", h:`<ul>
      <li>Recent articles discovered through <strong>RSS feeds</strong>, falling back to the home page when no feed exists.</li>
      <li>Title and text extracted with <strong>trafilatura</strong>, one generic solution rather than eight hand-written extractors.</li>
      <li>Robust HTTP client: timeout, <strong>retries with exponential backoff</strong> on 429 and 5xx errors, and logging of every failure.</li>
      <li>Storage in <strong>MongoDB</strong> with a unique index on the URL: collection is incremental and duplicate-free.</li>
      <li>Sites protected against bots: I did not bypass their protections. I used the summary published in their RSS feed and flagged it in the data.</li></ul>`},
    {t:"Prediction API", s:"FastAPI and a pre-trained model", h:`<ul>
      <li>A <strong>multilingual DistilBERT</strong> model from Hugging Face, trained on the Jigsaw dataset: it handles French and English and runs on CPU.</li>
      <li>Long texts split into 200-word chunks; the score kept is that of the <strong>most toxic passage</strong>, so that a toxic paragraph is not diluted.</li>
      <li>Input validation with <strong>Pydantic</strong>, clear error codes (422, 500, 503), a <code>/health</code> endpoint and automatically generated Swagger documentation.</li>
      <li>Model loaded once at startup; every prediction is saved in MongoDB with the model name, for traceability.</li></ul>`},
    {t:"Analysis by site", s:"pandas and matplotlib", h:`<p>Each article gets a score, classified as "slightly toxic" (0.5 to 0.8) or "very toxic" (above 0.8). Results by site are stored in MongoDB and exported to CSV and as a chart.</p>
      <p><strong>Result: no article is toxic</strong> (maximum score of 0.17). That makes sense: these are professional news articles, which sometimes cover violent topics but in a neutral tone. I did not lower the thresholds to "produce" toxic articles.</p>
      <figure class="pfig" data-zoom><img src="assets/toxicite-resultats.jpg" alt="Toxicity scores of the articles by site" loading="lazy"><figcaption>One dot per article; the black line shows the site's average score.</figcaption></figure>`},
    {t:"Docker deployment", s:"API and MongoDB in one command", h:`<ul>
      <li><code>python:3.12-slim</code> image, CPU-only PyTorch, model downloaded at build time so it can start offline.</li>
      <li>Runs as a non-root user, configurable port.</li>
      <li><strong>Docker Compose</strong>: the API waits for MongoDB to be ready (healthcheck), restarts automatically, and data is kept in a volume.</li></ul>`},
    {t:"What I took away", s:"Limitations matter as much as the code", h:`<p>I tested the model on the same threat in two languages: "Go die." is detected as toxic (0.94), its French equivalent "Va mourir." is not (0.18). The model is therefore less reliable in French, and I stated that plainly in the documentation rather than hiding it.</p>
      <p>Next steps: a model fine-tuned on labeled French texts, analysis of reader comments, scheduled collection and automated tests.</p>`}
  ],
  gallery:[
    {src:"assets/toxicite-architecture.svg",cap:"Pipeline architecture"},
    {src:"assets/toxicite-resultats.jpg",cap:"Toxicity scores by site"}
  ],
  videos:[]
},
{
  id:"prepa", featured:true, hot:"Personal project",
  title:"Data interview preparation platform",
  ctx:"Personal project · 2026 · live on GitHub Pages",
  domain:"Web & data", cats:["de","ia"],
  short:"A web app to prepare for data, BI and AI interviews: detailed courses, 269 questions, SQL and Python exercises run in the browser, HR preparation and mini-projects.",
  lede:"To prepare for my own interviews, I designed a complete revision platform: courses, quizzes, role-based interview simulations and, above all, real coding exercises, run and graded directly in the browser, with no server. (The platform's content is in French.)",
  tags:["JavaScript","HTML / CSS","SQLite (sql.js)","Python (Pyodide)","Web Worker","Markdown","GitHub Pages"],
  cover:"assets/prepa-accueil.jpg",
  demo:"https://molka0000.github.io/prepa-entretiens-data/",
  repo:"https://github.com/molka0000/prepa-entretiens-data",
  kpis:[["13","detailed courses"],["269","questions"],["42","SQL exercises"],["19","Python exercises"]],
  parts:[
    {t:"The need", s:"Revising very different fields efficiently", h:`<p>Data interviews cover many topics: SQL, Python, ETL, Power BI, machine learning, generative AI, MLOps, RPA, but also probability and HR questions. I wanted a single place to revise, practice under technical-test conditions and track my progress.</p>`},
    {t:"Courses and practice", s:"From course to interview simulation", h:`<ul>
      <li><strong>13 courses</strong> written in Markdown, with a table of contents, code examples and frequently asked questions.</li>
      <li><strong>269 questions</strong>: multiple choice, numeric answers and case studies with detailed solutions, filterable by topic and level.</li>
      <li><strong>Role-based simulations</strong> (Data Engineer, Data Analyst, BI, AI, Data Scientist, MLOps, RPA…): 15 shuffled, timed questions, followed by a breakdown by topic.</li>
      <li><strong>Flashcard</strong> mode and targeted review of mistakes.</li></ul>`},
    {t:"SQL Gym and Python Gym", s:"Real code, run in the browser", h:`<ul>
      <li><strong>SQL Gym</strong>: an e-commerce, HR and product database loaded into <strong>SQLite compiled for the browser</strong> (sql.js). 42 exercises, up to LeetCode- and StrataScratch-style problems (consecutive streaks, retention, funnel, median, pivot). The query is run and compared with the expected result, taking row order into account when required.</li>
      <li><strong>Python Gym</strong>: 19 exercises (algorithms, data processing, pandas) run with <strong>Pyodide</strong> in a <strong>Web Worker</strong>, so an infinite loop can be stopped without freezing the page. Each solution is graded by automated tests.</li></ul>`},
    {t:"HR, mini-projects and learning paths", s:"Beyond the technical side", h:`<ul>
      <li>26 behavioral questions with the STAR method, saved personal answers and timed speaking practice, in French or English.</li>
      <li>8 typical mini-projects, like the ones companies send out, with checklists and evaluation criteria.</li>
      <li>Role-based learning paths with progress tracking by module.</li></ul>`},
    {t:"Architecture", s:"A static, serverless application", h:`<p>A single HTML and JavaScript page, with no framework, that loads its content from JSON files. Progress is saved in the browser, with a backup code to switch devices. Free hosting on GitHub Pages.</p>`}
  ],
  gallery:[
    {src:"assets/prepa-accueil.jpg",cap:"Home: progress and modules"},
    {src:"assets/prepa-cours.jpg",cap:"A detailed course with its table of contents"},
    {src:"assets/prepa-entrainement.jpg",cap:"Practice: multiple choice, filters and role-based simulations"},
    {src:"assets/prepa-sql-gym.jpg",cap:"SQL Gym: query run and checked in the browser"},
    {src:"assets/prepa-python-gym.jpg",cap:"Python Gym: exercises graded by automated tests"},
    {src:"assets/prepa-entretien-rh.jpg",cap:"HR interview: speaking practice and the STAR method"},
    {src:"assets/prepa-mini-projets.jpg",cap:"Typical mini-projects with steps and criteria"},
    {src:"assets/prepa-parcours.jpg",cap:"Role-based learning paths"}
  ], videos:[]
},
{
  id:"amaris", featured:true,
  title:"Four UiPath robots in production",
  ctx:"RPA Consultant · Amaris Consulting, Tunis · 2026",
  domain:"RPA & automation", cats:["rpa"],
  short:"Four robots that handle repetitive Excel and Outlook tasks every day, in place of the teams, for major telecom operators.",
  lede:"Six months, four robots in production. I followed each robot from start to finish: understanding the task with the team, writing it down in detail, developing it, testing it, then monitoring it once in production. As the clients are confidential, everything is presented anonymously.",
  tags:["UiPath Studio","Excel & Outlook","Office 365","Regex","Python","Power Automate","Planner","SharePoint"],
  cover:"assets/amaris-workflow-cro-doe.svg",
  kpis:[["4","robots in production"],["6 months","from spec to run"],["~170 h/year","saved by a single robot"],["0","manual assignments left"]],
  parts:[
    {t:"My role, end to end", s:"From business need to support", h:`<ol class="steps"><li><strong>Requirements gathering</strong> with the business teams.</li><li><strong>Specifications</strong>: PDD (process) and SDD (technical design).</li><li><strong>Development</strong> in UiPath Studio.</li><li><strong>Testing</strong> and user acceptance with the business.</li><li><strong>Go-live</strong>, support and incident management.</li></ol>`},
    {t:"Fair distribution of cases", s:"Robot 1", h:`<p>It reads unprocessed emails in Outlook, identifies the type of request and extracts the case number with <strong>regular expressions</strong>. It then assigns each case <strong>to the same consultant</strong> if the site is already being handled and that person is available, otherwise <strong>to the least busy available consultant</strong>. It updates the tracking files and marks the emails as processed.</p><p>Best practices: externalized configuration, file checks, error handling, logging and a single final Excel write for performance.</p>
      <p>In practice, it handles two flows on each run: <strong>CRO</strong> emails and <strong>DOE</strong> emails, each in its own Outlook folder. Out-of-scope emails are skipped and recorded in the log.</p>
      <figure class="pfig" data-zoom><img src="assets/amaris-workflow-cro-doe.svg" alt="Workflow of the CRO / DOE robot" loading="lazy"><figcaption>Logic of the main workflow, rebuilt from Main.xaml (no client data)</figcaption></figure>`},
    {t:"Automatic assignment in Planner", s:"Robot 2", h:`<p>Triggered by an incoming email, it downloads the list of cases, removes duplicates, finds the consultant in charge (SharePoint tracking file or Planner history) and creates their task in Microsoft Planner with its due date. <strong>Estimated savings: about 170 hours per year</strong>, and no more forgotten cases.</p>`},
    {t:"Checking a schedule of thousands of sites", s:"Robot 3", h:`<p>Every week, it consolidates two workbooks, calculates lead times in business days and applies a business decision tree (factory, deadlines, exemptions) to give each site a status and a comment: outdated, OK, pending or non-compliant.</p>`},
    {t:"Preparing network migrations", s:"Robot 4", h:`<p>It reads the requests received by email, applies a mapping table and the business rules, then generates the output file in the strict expected format. No more data-entry errors on data that looks very similar from one site to the next.</p>`},
    {t:"What I took away", s:"Honestly", h:`<p>On my first day, I didn't even know what RPA was. Six months later, my robots were running in production. What I enjoyed most was working directly with the teams: seeing someone save an hour a day thanks to a robot you built is very motivating.</p>`}
  ],
  gallery:[], videos:[]
},
{
  id:"resolvi", featured:true,
  title:"Employee Insights Hub: HR BI from A to Z",
  ctx:"ESPRIT project for the startup ResolVI · 2024",
  domain:"BI & data engineering", cats:["bi","de","ia"],
  short:"A complete HR solution: from data scraped from the web to an Angular app, through Talend, SQL Server and Power BI.",
  lede:"A school project for a real startup, and my most complete BI project. We started from scattered HR files and ended up with an application where every manager finds their own figures.",
  tags:["Talend","SQL Server","PostgreSQL","Power BI Service","Selenium","BeautifulSoup","scikit-learn","Flask","Angular"],
  cover:"assets/resolvi-recrutement2.jpg",
  kpis:[["4","decision-maker dashboards"],["12","HR KPIs"],["9","tables (2 facts, 7 dimensions)"],["5","ML models explored"]],
  parts:[
    {t:"The problem and the approach", s:"GIMSI method", h:`<p>HR data was spread across several files, with no consolidated view. We followed the GIMSI method: analysis of the context and of a competing HRIS, an objectives tree (costs, turnover, skills, attendance, recruitment, diversity) aligned with UN SDGs 4, 5 and 10, then mockups for each decision-maker.</p>`},
    {t:"Data collection and warehouse", s:"Web scraping, Talend, SQL Server", h:`<ul><li><strong>Web scraping</strong> (Selenium, BeautifulSoup) of the Coursera and Udemy catalogs to compare price, difficulty, ratings and skills.</li><li><strong>Galaxy schema</strong>: 2 fact tables and 7 dimensions.</li><li><strong>Talend ETL</strong>: staging per source, one job per dimension (deduplication, filters, mapping) and a master job that orchestrates the load.</li></ul><figure class="pfig" data-zoom><img src="assets/resolvi-talend-dimformation.jpg" alt="Talend job for the Training dimension: merging, deduplicating and sorting the internal, Coursera and Udemy catalogs" loading="lazy"><figcaption>Talend job for the Training dimension: merging, deduplicating and sorting the internal, Coursera and Udemy catalogs</figcaption></figure><figure class="pfig" data-zoom><img src="assets/resolvi-talend-fact-employee.jpg" alt="Loading the employee fact table with lookups on the dimensions" loading="lazy"><figcaption>Loading the employee fact table with lookups on the dimensions</figcaption></figure><figure class="pfig" data-zoom><img src="assets/resolvi-talend-fact-training.jpg" alt="Loading the training fact table" loading="lazy"><figcaption>Loading the training fact table</figcaption></figure>`},
    {t:"Dashboards and application", s:"Power BI Service, Angular, Flask", h:`<p>Four dashboards (HR, recruitment, training, payroll) track 12 KPIs: gender parity, pay gap, turnover, training participation, absenteeism, recruitment channel effectiveness… They are published on Power BI Service and embedded in an <strong>Angular</strong> application with a <strong>Flask</strong> back end.</p>`},
    {t:"Exploratory machine learning", s:"Recommendation, segmentation, prediction", h:`<ul><li><strong>Training recommendation</strong> with KNN (collaborative filtering).</li><li><strong>Employee segmentation</strong>: PCA, K-means and hierarchical clustering, 4 profiles.</li><li>Classification of leave usage (~65% accuracy) and time series on absenteeism.</li><li>Salary prediction: the available variables did not explain it, a data limitation that we documented.</li></ul>`}
  ],
  gallery:[
    {src:"assets/resolvi-talend-dimformation.jpg",cap:"Talend: Training dimension job"},
    {src:"assets/resolvi-talend-fact-employee.jpg",cap:"Talend: employee fact table"},
    {src:"assets/resolvi-talend-fact-training.jpg",cap:"Talend: training fact table"},
    {src:"assets/resolvi-accueil.jpg",cap:"Home page: one dashboard per decision-maker"},
    {src:"assets/resolvi-recrutement2.jpg",cap:"Recruitment: contracts, hiring sources, departments"},
    {src:"assets/resolvi-turnover.jpg",cap:"Turnover, departures and open positions"},
    {src:"assets/resolvi-conges.jpg",cap:"Leave by type, grade and department"},
    {src:"assets/resolvi-formation2.jpg",cap:"Training: participation, difficulty, Coursera vs Udemy"},
    {src:"assets/resolvi-paie2.jpg",cap:"Payroll: salaries, training budget, top 5"}
  ],
  videos:[]
},
{
  id:"talan", featured:true,
  title:"Sales performance dashboards for a bank in Qlik Sense",
  ctx:"Engineering internship · Talan Tunisia · 2024",
  domain:"Business Intelligence", cats:["bi","de"],
  short:"Six dashboards and more than 35 indicators to help a bank's sales team track its clients, accounts and sales.",
  lede:"My engineering internship, done on my own. A major bank's sales team had its figures scattered across about ten files; I brought them together in Qlik Sense. In the screenshots, the names of the bank, its staff and its clients are blurred.",
  tags:["Qlik Sense","Load script","QVD","Set Analysis","Data modeling","GIMSI"],
  cover:"assets/talan-clients.jpg",
  kpis:[["35+","business KPIs"],["6","dashboards"],["10","sources integrated"],["1","ETL audit table"]],
  parts:[
    {t:"Approach (GIMSI method)", s:"From business needs to indicators", h:`<ol class="steps"><li><strong>Business understanding</strong>: decision-makers and objectives (outstanding balances, client base, products, performance).</li><li><strong>Review of existing tools</strong>: critical analysis of three reference banking dashboards.</li><li><strong>Data analysis</strong>: 10 source files.</li><li><strong>Star schema modeling</strong>, designed in Lucidchart.</li><li><strong>ETL</strong> in Qlik, from CSV and XLSX to QVD files.</li><li><strong>KPIs and dashboards</strong>.</li></ol>`},
    {t:"Data model", s:"A 360° view of the client", h:`<p>A client fact table surrounded by dimensions: branch, account, product, equipment, resources and loans, service level and calendar.</p><div class="star"><div>Branch</div><div>Account</div><div>Product</div><div>Calendar</div><div class="fact">Fact_Client</div><div>Equipment</div><div>Service</div><div>Resources</div><div>Client</div></div>`},
    {t:"ETL and traceability", s:"An audit table", h:`<p>Every load is recorded: source file, target QVD, start and end times, number of rows. This makes it possible to check data freshness and completeness at every refresh.</p>`},
    {t:"More than 35 indicators", s:"Set Analysis and dynamic dates", h:`<ul><li><strong>Outstanding balances</strong>: daily, day-on-day, month-on-month and year-on-year changes, overdrawn balances, unpaid amounts, commitments, classified receivables.</li><li><strong>Clients</strong>: active base, acquisition, churn.</li><li><strong>Accounts</strong>: total, openings, closures, overdrawn, inactive.</li><li><strong>Products</strong>: sales and cancellations of bundles and online banking.</li></ul>`},
    {t:"Six dashboards", s:"Filterable by year, month, branch and market", h:`<p>Clients, accounts, online banking, deposits, totals, client acquisition. They were delivered to the sales team to monitor its activity.</p>`},
    {t:"What I took away", s:"Honestly", h:`<p>Before this internship, Power BI was the only tool I swore by. I had to learn Qlik Sense on my own, and I ended up loving it. Today I am comfortable with both, and it taught me that switching tools doesn't scare me.</p>`}
  ],
  gallery:[
    {src:"assets/talan-clients.jpg",cap:"Clients dashboard: base, acquisitions and churn"},
    {src:"assets/talan-comptes.jpg",cap:"Accounts dashboard: openings and closures"},
    {src:"assets/talan-banque-distance.jpg",cap:"Online banking: totals, sales and cancellations"},
    {src:"assets/talan-depots.jpg",cap:"Deposits: balances and additions, day vs prior year"},
    {src:"assets/talan-stocks.jpg",cap:"Account and client totals (day, prior month, prior year)"},
    {src:"assets/talan-conquetes.jpg",cap:"Client acquisition details"},
    {src:"assets/talan-audit.jpg",cap:"ETL audit table: every load tracked"}
  ], videos:[]
},
{
  id:"anomalies",
  title:"Anomaly detection on pedestrian walkways",
  ctx:"ESPRIT project · Deep learning · team of 6",
  domain:"Deep learning", cats:["ia"],
  short:"Seven deep learning architectures compared to spot a bike, a skateboarder or a cart in surveillance videos.",
  lede:"In surveillance videos of pedestrian walkways, anything that isn't a person walking is an anomaly: a bike, a skateboarder, a wheelchair, a cart. We trained and compared seven deep learning architectures to detect them automatically.",
  tags:["Python","Deep learning","Autoencoders","RNN / LSTM / Bi-LSTM","GAN (WGAN)","VAE","3D CNN"],
  cover:"assets/anomalies-cover.jpg",
  kpis:[["7","architectures compared"],["98","UCSD Peds1 and Peds2 videos"],["61%","recall with the VAE"],["0.59","best F1 score"]],
  parts:[
    {t:"The subject", s:"Videos, very few anomalies", h:`<p>We worked on the <strong>UCSD Anomaly Detection</strong> dataset: Peds1 (34 training videos, 36 test videos, pedestrians walking toward or away from the camera) and Peds2 (16 and 12 videos, pedestrians moving across the frame). Each clip has about 200 frames, with the abnormal intervals labeled.</p>
      <p>The difficulty comes from the imbalance: the vast majority of frames are normal. So the models are trained on normal scenes, and anything they fail to reconstruct or predict is treated as an anomaly.</p>
      <figure class="pfig" data-zoom><img src="assets/anomalies-exemples.jpg" alt="Examples of anomalies in Peds1" loading="lazy"><figcaption>Examples of anomalies in Peds1: cart, wheelchair, skateboarder, bike</figcaption></figure>`},
    {t:"Data preparation", s:"From videos to sequences", h:`<ul><li>Videos split into frames, each paired with its normal or abnormal label.</li><li>Pixels normalized between 0 and 1 and resized to a fixed size (128 × 128).</li><li>Exploratory analysis: visual inspection, distribution of the number of frames per video.</li><li>Official annotations (.m files, as frame intervals) realigned to our test format.</li></ul>
      <figure class="pfig" data-zoom><img src="assets/anomalies-echantillons.jpg" alt="Peds1 and Peds2 training samples" loading="lazy"><figcaption>Training samples: Peds1 on top, Peds2 below</figcaption></figure>`},
    {t:"The models", s:"Reconstruct, predict or generate", h:`<ul><li><strong>Convolutional autoencoder</strong>: reconstructs the frame; a high reconstruction error signals an anomaly.</li><li><strong>RNN, LSTM and Bi-LSTM</strong>: predict what comes next in a sequence; a high prediction error signals an anomaly.</li><li><strong>GAN</strong>, Wasserstein version (a critic instead of a discriminator): the generator learns normal scenes, the critic spots what deviates from them.</li><li><strong>VAE</strong>: models the distribution of normal frames and flags unlikely ones.</li><li><strong>3D CNN</strong> based on ResNet-18: captures space and time together.</li></ul>
      <p>Hyperparameters were tuned with grid search and random search.</p>`},
    {t:"Results", s:"The VAE performs best", h:`<p>The sequential models are very precise when they flag an anomaly (close to 80%), but they miss almost 9 out of 10. The <strong>VAE</strong> is the most balanced: it finds 61% of anomalies, with an F1 score of 0.59.</p>
      <figure class="pfig" data-zoom><img src="assets/anomalies-vae-loss.jpg" alt="VAE loss curves" loading="lazy"><figcaption>VAE: training and validation losses over 100 epochs</figcaption></figure>
      <figure class="pfig" data-zoom><img src="assets/anomalies-vae-matrice.jpg" alt="VAE confusion matrix" loading="lazy"><figcaption>VAE: confusion matrix on the test frames</figcaption></figure>`},
    {t:"What pushed back", s:"The real difficulties", h:`<ul><li><strong>GAN</strong>: mode collapse (the generator keeps producing the same images) and unstable training, mitigated with WGAN with gradient penalty and learning rate tuning.</li><li><strong>VAE</strong>: exploding gradients, fixed with gradient clipping and better weight initialization.</li><li><strong>LSTM</strong>: long temporal dependencies that are hard to learn.</li></ul>`}
  ],
  results:[["RNN","precision 79%, recall 13%","F1 0.22"],["LSTM","precision 80%, recall 12%","F1 0.21"],["Bi-LSTM","precision 79%, recall 12%","F1 0.20"],["3D CNN","no anomaly found","recall 0%"],["VAE","precision 56%, recall 61%","F1 0.59"]],
  next:"Hybrid models (VAE and LSTM), attention mechanisms, then locating anomalies within the frame rather than only detecting abnormal frames.",
  gallery:[], videos:[]
}
];

window.OTHER_PROJECTS = [
  ["FST Hackathon 3.0 (GoMyCode)","Real estate price prediction in Tunisia, as a team: 2nd place in the competition.","2nd place"],
  ["Pharmaceutical leaflet checks · HLi Consulting","Compliance checks on leaflets through image comparison (OpenCV, SSIM, SIFT).",""],
  ["Production defect prediction · HLi Consulting","Random Forest on production data: 87% accuracy, plus Power BI quality dashboards.",""]
];

window.EXPERIENCES = [
  {when:"09/2026 – present", where:"Online", now:true, title:"Data Analyst Instructor, Power BI (PL-300)", org:"GOMYCODE", logo:"assets/logo-gomycode.png",
   bullets:["I teach the full preparation track for the Microsoft PL-300 certification.","From data fundamentals to AI: relational databases and SQL, data warehouses and OLAP, the SQL Server BI stack.","Power BI end to end: Power Query, data modeling, DAX, advanced visualization, Python and AI in Power BI."],
   tags:["Power BI","DAX","Power Query","SQL","SSIS","SSAS"]},
  {when:"03/2026 – 08/2026", where:"Tunis", title:"RPA Consultant", org:"Amaris Consulting", logo:"assets/logo-amaris.png",
   bullets:["Designed, developed and deployed 4 UiPath robots in 6 months for major telecom operators.","Requirements gathering, PDD and SDD writing, testing, go-live and support."],
   tags:["UiPath","Power Automate","Python","Excel","Outlook"], link:"amaris"},
  {when:"06/2025 – 11/2025", where:"Paris, France", title:"Final-year internship in artificial intelligence", org:"Amayas Consulting", logo:"assets/logo-amayas.png",
   bullets:["AI assistant for bank advisors: regulatory RAG, proactive news watch, ML-based recommendation.","Project carried out on my own, from design to evaluation."],
   tags:["RAG","LangChain","ChromaDB","LightGBM","Streamlit"], link:"amayas"},
  {when:"06/2024 – 09/2024", where:"Tunis", title:"Business Intelligence intern", org:"Talan Tunisia", logo:"assets/logo-talan.png",
   bullets:["Qlik Sense BI solution for a bank's sales team.","Star schema, tracked ETL, 35+ KPIs and 6 dashboards."],
   tags:["Qlik Sense","Set Analysis","ETL"], link:"talan"},
  {when:"08/2023 – 09/2023", where:"Tunis", title:"Networks and security intern", org:"Attijari bank", logo:"assets/logo-attijari.png",
   bullets:["Virtual network architecture in EVE-NG.","FortiGate firewalls: VLAN segmentation, routing, NAT rules and security policies."],
   tags:["EVE-NG","FortiGate","VLAN","NAT"]},
  {when:"02/2022 – 04/2022", where:"Ariana", title:"Data scientist intern", org:"HLi Consulting", logo:"assets/logo-hli.png",
   bullets:["Production defect prediction and Power BI quality dashboards.","Additional assignment: vision-based compliance checks on pharmaceutical leaflets."],
   tags:["scikit-learn","Power BI","OpenCV"]}
];

window.EDUCATION = [
  {title:"Engineering degree in computer science, Business Intelligence track", org:"ESPRIT", when:"2022 – 2025 · Tunis", text:"Data warehousing and BI, big data (Hadoop, Hive, Spark), ERP (SAP BW, HANA, Fiori), CRM (Dynamics 365), Java / Spring Boot, .NET, networking."},
  {title:"Bachelor's degree in applied mathematics, data science", org:"Faculty of Sciences of Tunis", when:"2019 – 2022 · Tunis", text:"Statistics, probability, optimization and the foundations of data science. Member of FST Startup and IEEE IAS FST."}
];

window.SKILLS = [
  {t:"BI & visualization", c:"var(--blue)", items:["Power BI","Power Query","DAX","Power BI Service","Qlik Sense","Set Analysis","GIMSI","KPI design"], proof:["talan","resolvi"]},
  {t:"Data engineering", c:"var(--blue)", items:["Talend","SSIS","SQL Server","PostgreSQL","SQL","PL/SQL","Star schema modeling","Data warehousing","Web scraping"], proof:["resolvi","talan"]},
  {t:"Machine learning", c:"var(--blue)", items:["scikit-learn","LightGBM","XGBoost","pandas","NumPy","Clustering","OpenCV"], proof:["amayas","anomalies"]},
  {t:"Generative AI", c:"var(--blue)", items:["RAG","LangChain","ChromaDB","Embeddings","Llama 3 / Groq","Function calling","Prompt engineering"], proof:["amayas"]},
  {t:"RPA & automation", c:"var(--blue)", items:["UiPath Studio","Power Automate","Regex","PDD / SDD","Production deployment"], proof:["amaris"]},
  {t:"Development & methods", c:"var(--blue)", items:["Python","Streamlit","Flask","Angular","pytest","Git","Scrum","CRISP-DM"], proof:["amayas","resolvi"]}
];

window.STACK = [["Power BI","powerbi"],["Qlik Sense","qlik"],["Talend","talend"],["SSIS","ssis"],["PostgreSQL","postgresql"],["Python","python"],["UiPath","uipath-mark"],["Power Automate","powerautomate"]];

window.LANGS = [["Arabic","Native",100],["French","Fluent (C1)",88],["English","Upper intermediate (B2)",72]];

window.CERTS = [
  {title:"Data Analysis and Visualization with Power BI", issuer:"Microsoft · Coursera", date:"January 2026", state:"done", stateLabel:"Earned", img:"assets/cert-powerbi.jpg", url:"https://coursera.org/verify/S7295HHWGQ4K"},
  {title:"Talend Data Integration Certification Preparation", issuer:"Talend · Coursera", date:"January 2026", state:"done", stateLabel:"Earned", img:"assets/cert-talend.jpg", url:"https://coursera.org/verify/NYALZM9B340Z"},
  {title:"Basics of Chatbots with Machine Learning & Python", issuer:"Packt · Coursera", date:"June 2025", state:"done", stateLabel:"Earned", img:"assets/cert-chatbots.jpg", url:"https://coursera.org/verify/6K6XITDDB5YE"},
  {title:"Implementing an SAP Solution", issuer:"SAP · Coursera", date:"November 2024", state:"done", stateLabel:"Earned", img:"assets/cert-sap.jpg", url:"https://coursera.org/verify/YPVPEDNH99SY"},
  {title:"MLOps Tools: MLflow and Hugging Face", issuer:"Duke University · Coursera", date:"November 2024", state:"done", stateLabel:"Earned", img:"assets/cert-mlops-tools.jpg", url:"https://coursera.org/verify/ZAAUU3GPNVN6"},
  {title:"MLOps Platforms: Amazon SageMaker and Azure ML", issuer:"Duke University · Coursera", date:"October 2024", state:"done", stateLabel:"Earned", img:"assets/cert-mlops-platforms.jpg", url:"https://coursera.org/verify/H03QL3H6XBZ6"},
  {title:"DevOps, DataOps, MLOps", issuer:"Duke University · Coursera", date:"October 2024", state:"done", stateLabel:"Earned", img:"assets/cert-devops-dataops-mlops.jpg", url:"https://coursera.org/verify/0W437YDT66YT"},
  {title:"Python Essentials for MLOps", issuer:"Duke University · Coursera", date:"October 2024", state:"done", stateLabel:"Earned", img:"assets/cert-mlops-python.jpg", url:"https://coursera.org/verify/RE5L3UHDQ9LB"},
  {title:"Applications of AI for Anomaly Detection", issuer:"NVIDIA Deep Learning Institute", date:"October 2024", state:"done", stateLabel:"Earned", img:"assets/cert-nvidia.jpg", url:null},
  {title:"DP-600: Microsoft Fabric Analytics Engineer", issuer:"Microsoft", date:"", state:"prep", stateLabel:"In preparation", img:null, url:null}
];
