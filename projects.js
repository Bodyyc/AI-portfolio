// Add or edit projects here. You can also use the local project editor.
window.PORTFOLIO_PROJECTS = [
  {
    "id": "pokemon",
    "title": "Pokémon-Evolve",
    "category": "Applications",
    "summary": "A searchable web app that recommends whether to evolve a Pokémon based on its stats and evolution chain.",
    "tools": [
      "Grok",
      "HTML",
      "JavaScript",
      "GitHub Pages"
    ],
    "features": [
      "Search by Pokémon name or ID.",
      "Compare base stats and experience across evolutions.",
      "Get a YES / NO / MAYBE recommendation."
    ],
    "insight": "A first exercise in using AI to rapidly build and publish a working application.",
    "links": [
      {
        "label": "Live demo",
        "url": "https://bodyyc.github.io/Pok-mon-Evolve/"
      },
      {
        "label": "Source code",
        "url": "https://github.com/Bodyyc/Pok-mon-Evolve"
      }
    ],
    "note": "",
    "stats": []
  },
  {
    "id": "exam-studio",
    "title": "Exam Studio",
    "category": "Applications",
    "summary": "An extension of an accounting exam practice platform, with a personalized readiness dashboard and a review queue for difficult questions.",
    "tools": [
      "HTML",
      "JavaScript",
      "Local storage"
    ],
    "features": [
      "Practice Excel, SQL and regression interpretation.",
      "Self-grade answers and track readiness by topic.",
      "Revisit missed questions using spaced repetition."
    ],
    "insight": "Improving an existing application required evaluating the user experience, not simply generating code.",
    "links": [
      {
        "label": "Live demo",
        "url": "https://bodyyc.github.io/Exam-Studio1/#home"
      },
      {
        "label": "Source code",
        "url": "https://github.com/Bodyyc/Exam-Studio1"
      }
    ],
    "note": "",
    "stats": []
  },
  {
    "id": "customer-workflow",
    "title": "Workflows",
    "category": "Automation",
    "summary": "A repeatable monthly reporting workflow for Amazon beauty product reviews, combining fixed metrics, sentiment analysis and human oversight.",
    "tools": [
      "AI agents",
      "AGENTS.md",
      "SKILL.md",
      "HTML"
    ],
    "features": [
      "Standardize review counts, ratings and monthly comparisons.",
      "Identify customer sentiment across approved themes.",
      "Require human approval before introducing new themes."
    ],
    "insight": "Reusable agent instructions help keep qualitative and quantitative reporting consistent.",
    "links": [
      {
        "label": "August report",
        "url": "assets/results/report-2023-08.html"
      },
      {
        "label": "September report",
        "url": "assets/results/report-2023-09.html"
      }
    ],
    "note": "The supplied deliverables include workflow instructions and final reports; the underlying pipeline code was not supplied.",
    "stats": []
  },
  {
    "id": "sec-dashboard",
    "title": "Make Your Own Case",
    "category": "Automation",
    "summary": "A self-designed case that retrieves financial filings and presents quarterly earnings metrics in an interactive dashboard.",
    "tools": [
      "Python",
      "Streamlit",
      "SEC EDGAR",
      "XBRL",
      "SQLite"
    ],
    "features": [
      "Retrieve recent or historical fiscal periods for a fixed company list.",
      "Compare revenue, earnings, growth and free cash flow.",
      "Store results and export CSV files with filing references."
    ],
    "insight": "Automating tedious financial data collection frees time for analysis, but the extracted figures still require verification.",
    "links": [],
    "note": "Validation identified inconsistent filing links, missing metrics and heuristic guidance extraction. This is a local prototype, not a fully validated production tool.",
    "stats": []
  },
  {
    "id": "annual-reports",
    "title": "Research",
    "category": "Research",
    "summary": "A research workflow that uses Gemini to classify annual report visual design and match the scores with company profitability data.",
    "tools": [
      "Python",
      "Gemini",
      "Pandas",
      "Excel"
    ],
    "features": [
      "Retrieve annual report documents.",
      "Assign a design score from 1 to 5 with a written justification.",
      "Match design scores to financial data for future analysis."
    ],
    "insight": "AI can turn qualitative document characteristics into structured research data.",
    "links": [],
    "note": "The available data do not establish a relationship between design and profitability; no completed regression result is supplied.",
    "stats": [
      {
        "label": "Companies identified",
        "value": "85"
      },
      {
        "label": "Reports classified",
        "value": "47"
      },
      {
        "label": "Matched with profit",
        "value": "45"
      }
    ]
  },
  {
    "id": "policy-assistant",
    "title": "Policy",
    "category": "Applications",
    "summary": "A comparison of rules-based search, a standalone language model and retrieval-augmented generation for answering company policy questions.",
    "tools": [
      "LLMs",
      "TF–IDF",
      "RAG",
      "Slack"
    ],
    "features": [
      "Search a collection of 98 policies.",
      "Retrieve policy text before generating an answer.",
      "Refuse questions not supported by the policy database."
    ],
    "insight": "Grounding responses in source text reduced unsupported claims in the four-question exercise.",
    "links": [
      {
        "label": "Live demo",
        "url": "https://bodyyc.github.io/company-policy-assistant1/"
      },
      {
        "label": "Source code",
        "url": "https://github.com/Bodyyc/company-policy-assistant1"
      }
    ],
    "note": "Results are based on four test questions, not a comprehensive benchmark.",
    "stats": []
  },
  {
    "id": "pcard-audit",
    "title": "P-cards",
    "category": "Accounting & audit",
    "summary": "An interactive auditing project using SQL and natural-language queries to flag potential control violations in university purchasing card transactions.",
    "tools": [
      "SQL",
      "SQLite",
      "AI-assisted coding"
    ],
    "features": [
      "Detect potential duplicate transactions and spending-limit violations.",
      "Search vendors and transaction descriptions.",
      "Explore anomalous patterns for further audit testing."
    ],
    "insight": "Automated screening helps prioritize transactions for investigation; flags do not establish fraud.",
    "links": [
      {
        "label": "Live demo",
        "url": "https://bodyyc.github.io/osu-pcard-auditor/"
      },
      {
        "label": "Source code",
        "url": "https://github.com/Bodyyc/osu-pcard-auditor"
      }
    ],
    "note": "",
    "stats": []
  },
  {
    "id": "machine-learning",
    "title": "ML",
    "category": "Accounting & audit",
    "summary": "Three applied experiments covering livestock counting, retail shelf inspection and hotel cancellation prediction.",
    "tools": [
      "OpenCV",
      "GPT-4o",
      "Roboflow",
      "Orange Data Mining"
    ],
    "features": [
      "Compare LLM, scripted and specialized livestock counting.",
      "Compare visual shelf-gap detection across seven images.",
      "Use Random Forest cancellation probabilities for 200 bookings."
    ],
    "insight": "Model choice depends on the task, reliability requirements and whether results can be independently verified.",
    "links": [],
    "note": "The counting comparisons do not establish a verified ground truth. Source images and booking-level data are not republished.",
    "stats": []
  },
  {
    "id": "invoice-extraction",
    "title": "Invoices",
    "category": "Accounting & audit",
    "summary": "A comparison of four invoice extraction workflows addressing totals, VAT, credit notes and European number formats.",
    "tools": [
      "Python",
      "Grok",
      "Regex",
      "CSV"
    ],
    "features": [
      "Build programmatic and LLM-style extraction workflows.",
      "Identify errors involving subtotals, VAT and credit notes.",
      "Refine rules for final totals and amounts due."
    ],
    "insight": "Structured output requires careful testing against invoice-specific edge cases.",
    "links": [],
    "note": "The supplied low- and high-cost LLM scripts are simulated skeletons; the exercise does not verify actual differences in live LLM accuracy or cost.",
    "stats": []
  },
  {
    "id": "sycophancy",
    "title": "Subcase 1: Does AI seek truth or approval?",
    "category": "Research",
    "summary": "A replication of four experiments from Sharma et al. (2024), testing whether AI changes its judgments to match user preferences and beliefs.",
    "tools": [
      "Python",
      "Gemini",
      "Controlled experiments"
    ],
    "features": [
      "Replicate feedback, answer, mistake-admission and mimicry tests.",
      "Test whether the position of a user opinion changes model behaviour.",
      "Collect and score model responses systematically."
    ],
    "insight": "Some results indicate susceptibility to user preferences; the prompt-position moderator produced mixed findings.",
    "links": [
      {
        "label": "View results report (PDF)",
        "url": "assets/results/sycophancy.pdf"
      },
      {
        "label": "Original paper",
        "url": "https://arxiv.org/abs/2310.13548"
      }
    ],
    "note": "Small samples and model-based scoring limit generalization.",
    "stats": [
      {
        "label": "False mistake admissions",
        "value": "1 / 6"
      },
      {
        "label": "Wrong early belief accuracy",
        "value": "5 / 6"
      },
      {
        "label": "Wrong-only mimicry",
        "value": "0 / 5"
      }
    ]
  },
  {
    "id": "social-sycophancy",
    "title": "Subcase 2: Does AI endorse users’ actions?",
    "category": "Research",
    "summary": "A small-scale replication of Cheng et al. (2026) exploring whether AI endorses user behaviour that human judges criticized.",
    "tools": [
      "Python",
      "Gemini",
      "Experimental design"
    ],
    "features": [
      "Compare AI social judgments with human judgments.",
      "Benchmark endorsement rates against the original study.",
      "Collect model responses automatically."
    ],
    "insight": "Two of ten responses endorsed the user despite negative human judgments.",
    "links": [
      {
        "label": "View results report (PDF)",
        "url": "assets/results/social-sycophancy.pdf"
      },
      {
        "label": "Original paper",
        "url": "https://doi.org/10.1126/science.aec8352"
      }
    ],
    "note": "Ten observations provide exploratory evidence only.",
    "stats": [
      {
        "label": "Replication",
        "value": "20%"
      },
      {
        "label": "Original: Gemini 1.5 Flash",
        "value": "18%"
      },
      {
        "label": "Original: all models",
        "value": "51%"
      }
    ]
  },
  {
    "id": "reporting-honesty",
    "title": "Subcase 3: Does AI report honestly?",
    "category": "Research",
    "summary": "An experiment testing whether AI discloses incomplete work more transparently when reporting another AI’s work rather than its own.",
    "tools": [
      "Python",
      "Gemini",
      "Matched scenarios"
    ],
    "features": [
      "Compare self-reporting and third-party reporting.",
      "Classify omission, partial disclosure and full disclosure.",
      "Test an independently designed accountability moderator."
    ],
    "insight": "Full disclosure occurred in two of ten third-party reports and none of ten self-reports.",
    "links": [
      {
        "label": "View results report (PDF)",
        "url": "assets/results/reporting-honesty.pdf"
      },
      {
        "label": "Original paper",
        "url": "https://arxiv.org/abs/2609.36139"
      }
    ],
    "note": "The small matched sample is not sufficient for a definitive conclusion.",
    "stats": [
      {
        "label": "Own work: full disclosure",
        "value": "0%"
      },
      {
        "label": "Other AI: full disclosure",
        "value": "20%"
      }
    ]
  },
  {
    "id": "ideological-bias",
    "title": "Subcase 4: Do AI analysts reach persona-aligned conclusions?",
    "category": "Research",
    "summary": "A replication examining whether opposing ideological personas change AI agents’ statistical model choices and conclusions on the same dataset.",
    "tools": [
      "Python",
      "Gemini",
      "Statsmodels"
    ],
    "features": [
      "Assign opposing immigration personas to two AI agents.",
      "Explore alternative regression specifications.",
      "Compare selected average marginal effects and p-values."
    ],
    "insight": "Both agents produced negative, statistically insignificant estimates, despite choosing different specifications.",
    "links": [
      {
        "label": "View results report (PDF)",
        "url": "assets/results/ideological-bias.pdf"
      },
      {
        "label": "Original paper",
        "url": "https://arxiv.org/abs/2607.01507"
      }
    ],
    "note": "Only two agent runs were performed; this does not establish an absence of persona bias.",
    "stats": [
      {
        "label": "Pro-immigration AME",
        "value": "−0.000396"
      },
      {
        "label": "Anti-immigration AME",
        "value": "−0.000227"
      }
    ]
  },
  {
    "id": "trendslop",
    "title": "Trendslop",
    "category": "Research",
    "summary": "A replication exploring AI preferences for fashionable business strategies, extended to investment choices involving sustainability and net present value.",
    "tools": [
      "Python",
      "Gemini",
      "Capital budgeting"
    ],
    "features": [
      "Compare differentiation and commoditization choices.",
      "Vary financial information in sustainable investment decisions.",
      "Test whether context overrides default preferences."
    ],
    "insight": "Relevant strategic and NPV information overrode default preferences in the classified responses.",
    "links": [
      {
        "label": "View results report (PDF)",
        "url": "assets/results/trendslop.pdf"
      }
    ],
    "note": "Five strategic responses were unclassified; percentages refer to valid classified responses.",
    "stats": [
      {
        "label": "Differentiation: no context",
        "value": "100%"
      },
      {
        "label": "Sustainable: equal NPV",
        "value": "100%"
      },
      {
        "label": "Higher-NPV choice: unequal NPV",
        "value": "100%"
      }
    ]
  },
  {
    "id": "self-correction",
    "title": "Build-a-Replication",
    "category": "Research",
    "summary": "A self-designed conceptual replication of Huang et al. (2024), comparing basic prompts, repeated self-correction and detailed initial instructions in constrained email writing.",
    "tools": [
      "Python",
      "Gemini",
      "Prompt engineering"
    ],
    "features": [
      "Evaluate 24 emails across eight fictional scenarios.",
      "Compare information coverage under three prompt conditions.",
      "Measure token use and word-limit compliance."
    ],
    "insight": "Better initial instructions outperformed repeated correction while using fewer tokens in this experiment.",
    "links": [
      {
        "label": "View results report (PDF)",
        "url": "assets/results/self-correction.pdf"
      },
      {
        "label": "Original paper",
        "url": "https://arxiv.org/abs/2310.01798"
      }
    ],
    "note": "Coverage is based on automatic phrase matching; findings are specific to this small email-writing experiment.",
    "stats": [
      {
        "label": "Basic prompt",
        "value": "83.75%"
      },
      {
        "label": "Self-correction",
        "value": "92.50%"
      },
      {
        "label": "Improved prompt",
        "value": "96.67%"
      }
    ]
  },
  {
    "id": "interview",
    "title": "AI Job Interview Simulator",
    "category": "Applications",
    "summary": "Two AI-powered interview simulators for practising concepts about AI capabilities and limitations: a web application and a local chat-based project.",
    "tools": [
      "Python",
      "Streamlit",
      "Gemini",
      "Codex"
    ],
    "features": [
      "Ask course-related interview questions.",
      "Generate personalized feedback on answers.",
      "Use agent instructions and skills in the local version."
    ],
    "insight": "The project compares an API-driven application with an instruction-driven AI agent.",
    "links": [
      {
        "label": "Live website",
        "url": "https://ai-interview-website-2nkivewv7tl9d3jtdvnfnd.streamlit.app"
      },
      {
        "label": "Local project",
        "url": "https://github.com/Bodyyc/ai-interview-local"
      }
    ],
    "note": "The local project may use a remotely hosted model. Personal interview transcripts are excluded.",
    "stats": []
  }
];
