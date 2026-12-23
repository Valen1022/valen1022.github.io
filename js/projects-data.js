/* All projects live here. To add one, copy a block and edit it.
   featured: true  -> also shown on the main page (keep it to 3)
   status: "completed" or "planned"
   kind: "web" or "data" (decides the icon on cards that have no image)
   image: optional card image (file in assets/); fit: 'contain' shows the whole image instead of cropping
   github: the project's repository or folder URL.
   sections: { title, text } or { title, list: [...] }; wide: true spans both columns.
   gallery: optional photos shown under "Project photos" in See more, up to 6:
            gallery: [ { src: 'assets/projects/crm-1.jpg', alt: 'what the photo shows', caption: 'optional' } ]
            Without it, three empty photo areas appear that look for assets/projects/<id>-1.jpg, -2.jpg and -3.jpg. */
window.PROJECTS = [
  {
    id: 'crm',
    featured: true,
    status: 'completed',
    kind: 'data',
    category: 'Data analytics',
    stack: 'Python',
    date: 'Aug 2025',
    by: 'Personal project',
    title: 'CRM Sales Opportunities',
    image: 'assets/projects/crm-1.jpg',
    fit: 'contain',
    summary: 'Analyzed 8,800 CRM opportunity records from a fictitious company to see where deals are lost in the sales pipeline and how regions compare.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
    github: "https://github.com/Valen1022/Data-Projects/blob/main/Project%20Codes/Python/V's_CRM%20Sales%20Opportunities/crm_sales_opportunities.ipynb",
    sections: [
      {
        title: 'Business problem',
        text: "A fictitious company's sales team could not see where opportunities were being lost in the sales pipeline. The CRM data had been collected consistently but never turned into insight for decision making."
      },
      {
        title: 'Objective',
        text: 'Analyze historical CRM opportunity data to find patterns, measure sales performance, uncover bottlenecks in the sales funnel and support better sales strategies. The dataset has 8,800 opportunity records, with deals closing between March and December 2017.'
      },
      {
        title: 'What I did',
        list: [
          'Collected and explored the CRM opportunity data',
          'Cleaned it with NumPy and Pandas',
          'Handled missing values, inconsistent formats and duplicate records',
          'Ran exploratory data analysis',
          'Built multiple visualizations with Matplotlib and Seaborn',
          'Summarized findings into business-oriented insights',
          'Published the documentation on Medium and LinkedIn'
        ]
      },
      {
        title: 'Key insights',
        list: [
          'Identified the stages with the highest opportunity loss',
          'Compared sales performance across regions',
          'Analyzed customer behavior trends',
          'Highlighted improvements supported by the data'
        ]
      }
    ],
    skills: ['Data Cleaning', 'EDA', 'Business Analysis', 'Data Visualization', 'Analytical Thinking', 'Communication', 'Documentation'],
    links: [
      { label: 'Read the write-up on Medium', url: 'https://valenezekiel.medium.com/process-thoughts-2-how-i-do-data-analysis-using-python-40c8ae2baea9' }
    ]
  },
  {
    id: 'expense-tracker',
    featured: true,
    status: 'completed',
    kind: 'web',
    category: 'Web application',
    stack: 'React + Spring Boot',
    date: 'Dec 2026',
    by: 'Personal project',
    title: 'Expense Tracker System',
    image: 'assets/projects/expense-tracker-1.png',
    fit: 'contain',
    summary: 'A full stack web app for recording income and expenses, setting monthly budgets and seeing where the money went.',
    tools: [
      'React',
      'TypeScript',
      'Vite',
      'Java',
      'Spring Boot',
      'MySQL',
      'Flyway',
      'REST API',
      'JWT',
      'JUnit',
      'Vitest',
      'Docker',
      'GitHub Actions',
      'Postman',
      'Git',
      'GitHub'
    ],
    github: 'https://github.com/Valen1022/expense-tracker',
    sections: [
      {
        title: 'Business problem',
        text: 'Many people find it hard to keep track of daily spending and to see where their money goes. A small, focused tracker solves this without unnecessary features.'
      },
      { title: 'Objective', text: 'Deliver a web app where users record transactions, organize them by category, set budgets and review a monthly summary.' },
      {
        title: 'Key features',
        list: [
          'Registration and login',
          'Income and expense tracking with filters and search',
          'Custom categories',
          'Monthly dashboard with charts and month-on-month comparison',
          'Category budgets with over-budget alerts',
          'CSV export and a phone-friendly layout'
        ]
      },
      {
        title: 'What I did',
        wide: true,
        list: [
          'Built the project with AI assistance, from requirements to release',
          'Defined user stories, acceptance criteria and business rules',
          'Designed a four-table MySQL data model and a 16-endpoint REST API',
          'Built the backend in Java and Spring Boot: JWT login, password hashing, per-user data isolation, monthly summaries, budgets and CSV export',
          'Built the frontend in React and TypeScript: charts, forms, filters and a responsive, keyboard-friendly layout',
          'Wrote automated tests, including integration tests against a real MySQL database',
          'Set up Docker Compose and a GitHub Actions CI pipeline',
          'Set feature priorities and visual direction, including the logo',
          'Managed branches, pull requests and merges after CI checks',
          'Performed user acceptance testing',
          'Wrote the documentation and Postman collection, and released v0.1.0 with a demo recording'
        ]
      },
      { title: 'Quality', list: ['289 backend and 262 frontend automated tests', '99% line coverage on the service layer', 'CI checks on every pull request'] }
    ],
    skills: [
      'Requirement Analysis',
      'System Design',
      'Database Design',
      'API Design',
      'Testing',
      'Git Workflow',
      'User Acceptance Testing',
      'Project Planning',
      'Problem Solving'
    ],
    gallery: [
      { src: 'assets/projects/expense-tracker-1.png', alt: 'Expense tracker dashboard with balance, cash flow, charts and budgets' },
      { src: 'assets/projects/expense-tracker-2.png', alt: 'List of transactions with category icons' },
      { src: 'assets/projects/expense-tracker-3.png', alt: 'Dashboard on a phone screen' }
    ],
    links: [{ label: 'Demo and release notes', url: 'https://github.com/Valen1022/expense-tracker/releases/tag/v0.1.0' }]
  },
  {
    id: 'belitung',
    featured: true,
    status: 'completed',
    kind: 'data',
    category: 'Data analytics',
    stack: 'Python',
    date: 'Feb - Jun 2025',
    by: 'Big Data course project',
    title: "Belitung's Meteorology Data",
    image: 'assets/projects/belitung-1.jpg',
    fit: 'contain',
    summary: 'Collected and cleaned fifteen years (2010-2024) of daily weather data from BMKG for Belitung City, then explored seasonal trends with Python.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Microsoft Excel'],
    github: "https://github.com/Valen1022/Data-Projects/blob/main/Project%20Codes/Python/V's_Big_Data_Final_Project.ipynb",
    sections: [
      { title: 'Data', text: 'Daily weather observations for Belitung City from the official BMKG site, 2010-2024.' },
      {
        title: 'What I did',
        list: [
          'Downloaded the data month by month from the BMKG official site for 2010-2024 and combined it into one Excel file',
          'Cleaned it with NumPy and Pandas: summaries, plus handling of missing data and values in different formats',
          'Built visualizations with Matplotlib and Seaborn, including yearly trends for each weather variable and a Pearson correlation heatmap across nine variables',
          'Performed time-series analysis in Python to model seasonal trends'
        ]
      }
    ],
    links: [{ label: 'Read the full paper (PDF, in Indonesian)', url: 'assets/projects/belitung-paper.pdf' }]
  },
  {
    id: 'job-survey',
    featured: false,
    status: 'completed',
    kind: 'data',
    category: 'Data analytics',
    stack: 'Power BI',
    date: 'Aug 2025',
    by: 'Personal project',
    title: 'Professional Job Survey Breakdown',
    image: 'assets/projects/job-survey-1.jpg',
    fit: 'contain',
    summary: 'An interactive dashboard that breaks down job satisfaction by job type from 630 survey responses, mostly from the technology industry.',
    tools: ['Power BI'],
    github: 'https://github.com/Valen1022/Data-Projects/tree/main/Visuals/Power%20BI%20and%20Tableau%20Projects',
    sections: [
      { title: 'Data', text: "A survey on people's job satisfaction, especially in the technology industry." },
      {
        title: 'What I did',
        list: [
          'Removed and added the columns the analysis needed using table view',
          'Built an interactive dashboard that shows the details of each job type from 630 responses',
          'Turned stakeholder questions into clear visualizations'
        ]
      }
    ]
  },
  {
    id: 'layoffs',
    featured: false,
    status: 'completed',
    kind: 'data',
    category: 'Data analytics',
    stack: 'MySQL',
    date: 'Aug 2025',
    by: 'Guided project',
    title: 'Global Company Layoffs',
    image: 'assets/projects/layoffs-1.jpg',
    fit: 'contain',
    summary: 'SQL analysis of global company layoffs from 2020 to 2023: data cleaning, then window functions and CTEs for yearly rankings and rolling totals.',
    tools: ['MySQL', 'SQL'],
    github: "https://github.com/Valen1022/Data-Projects/blob/main/Project%20Codes/SQL/layoffs_V's_exploratory%20data%20analysis.sql",
    sections: [
      { title: 'Data', text: 'Global company layoffs from 2020 to 2023, in a simulated data warehouse setting.' },
      {
        title: 'What I did',
        list: [
          'Cleaned the data to make it usable for analysis',
          'Used window functions, CTEs and combinations of both for specific findings',
          'Produced the top 5 companies by layoffs for each year',
          'Calculated rolling totals by month from 2020 to 2023'
        ]
      },
      {
        title: 'Key insights',
        list: [
          '383,159 recorded layoffs between March 2020 and March 2023',
          'January 2023 was the worst month, with 84,714 people laid off',
          'Top company by year: Uber (2020), Bytedance (2021), Meta (2022), Google (2023)',
          'Consumer and Retail were the hardest-hit industries'
        ]
      }
    ]
  },
  {
    id: 'spotify',
    featured: false,
    status: 'completed',
    kind: 'data',
    category: 'Data analytics',
    stack: 'Excel',
    date: 'Jul 2025',
    by: 'Personal project',
    title: 'Spotify Streaming History',
    image: 'assets/projects/spotify-1.jpg',
    fit: 'contain',
    summary:
      'Analyzed a public Spotify streaming history dataset in Excel to see how the top artist shifted between years, which song was played the most and when listening peaked.',
    tools: ['Microsoft Excel'],
    github: 'https://github.com/Valen1022/Data-Projects/blob/main/Excel/spotify_excel%20link%20(file%20size%20exceeded%2025mb).txt',
    sections: [
      { title: 'Data', text: "A user's Spotify streaming history from a public dataset (Maven Analytics), covering 2013 - 2024." },
      {
        title: 'What I did',
        list: [
          'Used pivot tables for simple summaries and more detailed data behind the charts',
          'Added a timeline to filter specific years',
          'Published and shared the work on Medium and LinkedIn'
        ]
      },
      {
        title: 'Key insights',
        list: ['The top artist shifted between 2023 and 2024', 'Identified the most-played song', 'Listening peaked late at night and in the evening']
      }
    ],
    links: [
      {
        label: 'Read the step-by-step guide on Medium',
        url: 'https://valenezekiel.medium.com/how-i-do-basic-data-analysis-in-microsoft-excel-detailed-step-by-step-23521669c547'
      }
    ]
  }
];
