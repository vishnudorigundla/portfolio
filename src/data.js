// ALL of your portfolio content lives in this file.
// Unfinished values are marked with a placeholder tag. `npm run check` lists them,
// and deploying is blocked until none remain.

export const profile = {
  name: 'Vishnu Dorigundla',
  title: 'Data Engineer',
  focus: ['Azure', 'Microsoft Fabric', 'Databricks', 'AWS', 'Power BI'],
  photo: 'photo.jpg', // file lives in /public
  photoAlt: 'Portrait of Vishnu Dorigundla',
  headline: 'I build cloud data pipelines and Power BI reporting, plus ML and GenAI apps.',
  openTo: 'Open to data engineering roles focused on Azure, Microsoft Fabric and AWS.',
  location: 'Chennai, India',
  github: 'https://github.com/vishnudorigundla',
  linkedin: 'https://www.linkedin.com/in/vishnu-vardhan-reddy-dorigundla-353bb1255/',
  email: 'vishnudorigundla453@gmail.com',
  resume: '', // optional: put resume.pdf in /public and set this to './resume.pdf'
}

export const about = [
  'Data and analytics professional with hands-on experience designing cloud data pipelines on Azure, Microsoft Fabric and Databricks, building Power BI reporting solutions, and developing ML and GenAI applications.',
  'At HCLTech in Chennai I deliver Power BI dashboards, Power Platform solutions and Power Automate workflows, with work in Microsoft Fabric and Databricks. I am looking for data engineering roles focused on Azure, Microsoft Fabric and AWS.',
]

export const facts = [
  { label: 'Based in', value: 'Chennai, India' },
  { label: 'Right now', value: 'Data Scientist Analyst at HCLTech' },
  { label: 'Looking for', value: 'Data engineering roles on Azure, Fabric and AWS' },
]

// Numbers shown under the hero. Keep them true and checkable.
export const stats = [
  { value: '6', label: 'featured projects' },
  { value: '6', label: 'certifications' },
  { value: '99.9%', label: 'pipeline reliability at HCLTech' },
]

// Add your hackathon wins here and a "Hackathon wins" section appears on the site.
// While this list is empty, the section stays hidden. Example entry:
// {
//   year: '2025',
//   event: 'Hackathon name',
//   result: '1st place',
//   project: 'Project name',
//   summary: 'What the team built, the problem it solved, and your part in it.',
//   stack: ['Python'],
//   link: 'https://www.linkedin.com/posts/...',
// },
export const hackathons = []

const gh = (repo) => `https://github.com/vishnudorigundla/${repo}`

export const projects = [
  {
    name: 'Incremental e-commerce lakehouse with demand forecasting',
    flow: 'ADF → ADLS landing → Bronze → Silver → Gold (Unity Catalog) → Reporting views + Prophet forecast → CI/CD',
    summary:
      'Daily files land in ADLS through one parameterised ADF pipeline, move through Bronze, Silver and Gold on Databricks, and feed a Prophet sales forecast. CI/CD deploys the job to dev and prod.',
    points: [
      'Parameterised ADF pipelines (Get Metadata, If Condition, ForEach, Copy with wildcard) and a tumbling-window trigger land daily files in ADLS Gen2. One pipeline handles every table instead of a separate copy activity per source.',
      'Bronze uses Auto Loader with SHA-256 file hashing, a file log, and schema-drift and audit tables, so re-delivered files are detected and every run is traceable.',
      'Silver casts with try_cast and applies data-quality rules (quarantine, warn or fail). Bad rows go to quarantine tables with their raw JSON, loads are incremental on an ingest-timestamp watermark, and changing records are kept as SCD2 versions.',
      'Gold is a star schema of three SCD2 dimensions (customer, product, seller) and four facts (orders, order items, payments, reviews), with Unknown members, xxhash64 surrogate keys and DECIMAL money. It loads incrementally with Delta MERGE, and watermarks advance only when every merge succeeds.',
      'The Prophet daily sales forecast was chosen by a rolling-origin backtest against baselines. Intervals are calibrated from backtest ratio quantiles, and the model is registered in MLflow with a Unity Catalog champion alias. Forecasts are stored by day, week and month and exposed through reporting views.',
      'A Databricks Asset Bundle defines the 4-task daily job for dev and prod. GitHub Actions runs lint, tests and bundle validation on pull requests. Merges to main deploy to dev, then to prod after a reviewer approves, using a service principal with OAuth M2M.',
    ],
    stack: ['Azure Data Factory', 'ADLS Gen2', 'Databricks', 'Delta Lake', 'Unity Catalog', 'Prophet', 'MLflow', 'GitHub Actions'],
    links: [{ label: 'Source code', href: gh('ecom-lakehouse') }],
  },
  {
    name: 'Metadata-driven healthcare analytics lakehouse on Microsoft Fabric',
    flow: 'GitHub and Lakehouse files → Landing → Bronze → Silver → Gold → Semantic model → Power BI',
    summary:
      'One set of Fabric pipelines and three parameterized PySpark notebooks load five healthcare sources. Config tables drive every load, so adding a source takes one config row.',
    points: [
      'Loads five healthcare sources (patients, doctors, hospitals, claims, pharmacy) in CSV, JSON and Parquet, instead of a separate copy activity per source.',
      'Config tables in a Fabric SQL warehouse (Metadata_Config, Watermark_Control, Pipeline_Run_Log) drive what loads, from where, in which format and since when.',
      'Incremental loads use a ModifiedDate watermark. Silver and Gold upsert on the business key with Delta MERGE, with schema evolution turned on.',
      'Gold is a star schema (Gold_Dim_Patient, Gold_Dim_Doctor, Gold_Dim_Hospital, Gold_Fact_Claims, Gold_Fact_Pharmacy) feeding a semantic model and a Power BI report.',
    ],
    stack: ['Microsoft Fabric', 'PySpark', 'Delta Lake', 'Fabric SQL warehouse', 'Power BI'],
    links: [{ label: 'Source code', href: gh('healthcare-files') }],
  },
  {
    name: 'Spotify medallion pipeline on Azure',
    flow: 'Azure SQL → Azure Data Factory → ADLS Gen2 → Databricks (PySpark, declarative pipelines)',
    summary:
      'Incremental loads from Azure SQL through ADF into ADLS Gen2, then silver and gold tables on Databricks with data-quality expectations.',
    points: [
      'ADF pipelines load data incrementally using a change-date column and a lookup of the last load, and loop over a list of tables with a ForEach. A web activity is wired in for alerts.',
      'Databricks builds silver dimensions in a notebook and gold tables (DimDate, DimTrack, DimUser, FactStream) as declarative pipeline tables with data-quality expectations.',
      'The Databricks side is deployed as an Asset Bundle (databricks.yml).',
    ],
    stack: ['Azure SQL', 'Azure Data Factory', 'ADLS Gen2', 'Databricks', 'PySpark', 'Asset Bundles'],
    links: [{ label: 'Source code', href: gh('azureproject') }],
  },
  {
    name: 'Microsoft Fabric lakehouse for an LMS portal',
    flow: 'Raw → Landing → Bronze → Silver → Gold',
    summary:
      'Four Fabric notebooks chained in one end-to-end pipeline with a dynamic run-date parameter, plus a Power BI report on the gold layer.',
    points: [
      'Four Fabric notebooks (raw to landing, landing to bronze, silver, gold) chained in one end-to-end pipeline with a dynamic run-date parameter.',
      'The bronze, silver and gold notebooks use MERGE upserts, so re-delivered records update instead of duplicating.',
      'Power BI report on the gold layer (LMS_report.pbix).',
    ],
    stack: ['Microsoft Fabric', 'PySpark', 'Delta Lake', 'Power BI'],
    links: [{ label: 'Source code', href: gh('Fabric-end-to-end-project-for-LMS-portal') }],
  },
  {
    name: 'Blinkit sales dashboard in Power BI',
    flow: '',
    summary:
      'KPI cards (total sales, average sales, number of items, average rating) built with DAX, plus charts by item type, fat content, outlet size, outlet age and location.',
    points: [],
    stack: ['Power BI', 'DAX'],
    links: [{ label: 'Source code', href: gh('blinkit-power-bi-dashboard') }],
  },
  {
    name: 'GenAI apps with Streamlit',
    flow: '',
    summary: 'Three small apps built on the Gemini API and LangChain.',
    points: [
      'AI Email Reply Assistant: drafts replies in English or Telugu with Gemini.',
      'YouTube Video Summarizer: pulls a video transcript and summarizes it with Gemini.',
      'AI Travel Planner: itinerary drafts from Perplexity through LangChain, with Google Places links and WhatsApp delivery.',
    ],
    stack: ['Python', 'Streamlit', 'Gemini API', 'LangChain'],
    links: [{ label: 'All repositories', href: 'https://github.com/vishnudorigundla?tab=repositories' }],
  },
]

export const skills = [
  { group: 'Azure data platform', items: ['Azure Data Factory', 'ADLS Gen2', 'Azure SQL Database', 'Microsoft Fabric', 'Azure Databricks'] },
  { group: 'Data engineering', items: ['PySpark', 'Spark SQL', 'Delta Lake', 'Medallion architecture', 'Incremental loads', 'MERGE upserts', 'Data-quality checks', 'Pipeline orchestration'] },
  { group: 'BI and automation', items: ['Power BI', 'DAX', 'Power Query', 'Semantic models', 'Power Automate', 'Requirements gathering'] },
  { group: 'Machine learning', items: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'TensorFlow', 'Keras', 'PyTorch'] },
  { group: 'GenAI', items: ['Gemini API', 'LangChain', 'Prompt design', 'Streamlit'] },
  { group: 'Databases, languages and tools', items: ['SQL', 'Python', 'Git and GitHub', 'VS Code', 'Jupyter', 'Databricks Asset Bundles'] },
]

export const learningAws = {
  intro: 'Building the same patterns on AWS, with a focus on data engineering and ML.',
  items: [
    { group: 'Data engineering', text: 'S3 (data lake), AWS Glue (ETL and catalog), Athena, Redshift, Lambda, Step Functions' },
    { group: 'Machine learning', text: 'Amazon SageMaker (training, deployment and pipelines)' },
  ],
}

export const certifications = [
  { name: 'Azure Data Scientist Associate', issuer: 'Microsoft', focus: 'Building and deploying machine learning models on Azure' },
  { name: 'Databricks Associate', issuer: 'Databricks', focus: 'Spark and Delta Lake on the Databricks lakehouse' },
  { name: 'Fabric Data Engineer', issuer: 'Microsoft', focus: 'Ingestion, transformation, lakehouses and pipelines in Fabric' },
  { name: 'Fabric Data Analyst', issuer: 'Microsoft', focus: 'Semantic models and analytics on Fabric' },
  { name: 'Power BI Data Analyst', issuer: 'Microsoft', focus: 'Data modelling, DAX and reporting in Power BI' },
  { name: 'GitHub Copilot', issuer: 'GitHub', focus: 'AI-assisted development' },
]

export const otherLearning = [
  'IBM Data Science Professional Certificate (Coursera)',
  'Microsoft AI Skills Certification',
  'HCLTech Training Certification',
]

// Newest first.
export const experience = [
  {
    when: 'Oct 2025 to present',
    title: 'Data Scientist Analyst',
    place: 'HCLTech, Chennai (on-site)',
    points: [
      'Work with clinical leads and data engineers to gather requirements and turn healthcare operational needs into specifications for Power Platform solutions.',
      'Design star-schema semantic models in Power BI and Microsoft Fabric with centralized business metrics, row-level security and optimized DAX.',
      'Build Power BI reports for executive leadership and clinical teams covering patient throughput, resource utilization and risk indicators.',
      'Moving data onto Microsoft Fabric with OneLake, Lakehouses and DirectLake to unify operational and clinical data.',
      'Built event-driven ADF triggers, Databricks Jobs and error-handling monitoring, reaching 99.9% pipeline reliability.',
      'Built data prep workflows in Python and PySpark, and helped build ML models (patient readmission prediction, length-of-stay estimation) with scikit-learn and MLflow, validated with cross-validation and ROC-AUC.',
    ],
  },
  {
    when: 'Jul 2025 to Sep 2025',
    title: 'Trainee',
    place: 'HCLTech (remote)',
    points: [],
  },
  {
    when: 'Jun 2024 to Aug 2024',
    title: 'Data Analyst Intern',
    place: 'Accenture',
    points: [
      'Data analysis and visualization with Jupyter Lab, Google Colab, GitHub and VS Code.',
      'Helped manage project scopes and requirements.',
    ],
  },
]

export const education = [
  { when: '2021 to May 2025', title: 'BTech, Artificial Intelligence and Data Science', place: 'Saveetha Engineering College' },
  { when: '2019 to 2021', title: 'Intermediate, MPC', place: 'Narayana Junior College' },
]
