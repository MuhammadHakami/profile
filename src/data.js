export const profileData = {
    name: "MUHAMMAD HAKAMI",
    title: "Senior AI Engineer/Researcher",
    location: "Riyadh, Saudi Arabia",
    phone: "+966581336604",
    email: "EngMuhammadHakami@gmail.com",
    links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-hakami-b28a75166/" },
    ],
    summary: "Senior AI engineer and researcher with 8+ years of experience taking research projects from proof of concept to TRL 9+ deployments. Works on sensor fusion for agentic AI, computer vision, generative AI, multi-agent systems, optimal control and quantum machine learning. Projects have brought in over 1M SAR in direct revenue. Author of a WACV 2027 workshop paper, co-inventor on 6 US patent filings, and team lead at QEst Hack 2026 (award: The Quantum Random Walkers)."
};

export const skillsData = {
    categories: [
        {
            category: "Programming",
            items: ["Python", "C++", "Julia", "JavaScript (React, Node)", "SQL (PostgreSQL, MongoDB)", "Redis", "Linux/Command Line", "Ruby on Rails", "Java (Familiar)"]
        },
        {
            category: "ML Frameworks",
            items: ["PyTorch", "Keras", "TensorFlow", "Scikit-Learn", "StatsModels", "Pandas", "Numpy", "Scipy", "Matplotlib/Seaborn"]
        },
        {
            category: "GenAI & Agents",
            items: ["LangChain", "LangGraph", "vLLM / Ollama / SGLang", "Diffusers", "Hugging Face", "LiveKit", "FastAPI"]
        },
        {
            category: "Quantum",
            items: ["Qiskit", "NVIDIA CUDA-Q", "IBM Quantum Hardware", "QAOA", "Quantum RL", "Lean 4 (Formal Verification)"]
        },
        {
            category: "Big Data/Cloud",
            items: ["Zarr", "KvikIO", "AWS (Familiar)", "Hadoop/MapReduce (Familiar)", "Spark (Familiar)", "Hive", "Pig"]
        },
        {
            category: "AI/ML Specialisms",
            items: ["Computer Vision", "GenAI", "Multi-Agent Systems", "Optimal Control", "Reinforcement Learning", "NLP", "Data Mining", "Predictive Modeling", "Deep Learning", "Statistical Analysis"]
        },
        {
            category: "Tools",
            items: ["Git/GitHub", "Web Scraping", "APIs", "Data Visualization (Tableau)", "LaTeX"]
        }
    ]
};

export const experienceData = [
    {
        company: "Elm Company",
        location: "Riyadh, Saudi Arabia",
        role: "Research Scientist",
        duration: "Oct 2019 – Present",
        points: [
            "Led several MVPs from prototype to large-scale deployment (TRL 9+), bringing in over 1M SAR in direct revenue.",
            "Built agentic AI systems for tourism, logistics, agritech and autonomous systems using reinforcement learning and generative AI.",
            "Wrote 2 research papers, co-invented 6 US patent filings, and presented at industry conferences including the Aramco SPE symposium on Energy with AI."
        ]
    },
    {
        company: "Misk Academy & General Assembly",
        location: "Riyadh, Saudi Arabia",
        role: "Data Scientist BootCamp Teacher",
        duration: "June 2019 – Sep 2019",
        points: [
            "Taught 40 students in a 4-month Data Science bootcamp and guided them through practical data science and ML projects."
        ]
    },
    {
        company: "General Assembly",
        location: "Riyadh, Saudi Arabia",
        role: "Data Science Immersive (Student/Fellow)",
        duration: "Nov 2018 – Feb 2019",
        points: [
            "Coursework in Python, ML modeling, data visualization and data mining.",
            "Won two Kaggle competitions in advanced regression and classification."
        ]
    },
    {
        company: "King Abdulaziz International Airport",
        location: "Jeddah, Saudi Arabia",
        role: "Electrical Engineering Summer Training",
        duration: "Feb 2016 – May 2016",
        points: [
            "Training in airplane design, maintenance, navigation systems, scheduling, and regulation."
        ]
    },
    {
        company: "STC",
        location: "Makkah, Saudi Arabia",
        role: "Electrical Engineering Summer Training",
        duration: "Feb 2015 – May 2015",
        points: [
            "Training in telecommunication, internet algorithms, system maintenance, and network upgrades."
        ]
    }
];

export const educationData = [
    {
        institution: "Neuromatch Academy",
        degree: "NeuroAI Course",
        date: "",
        details: [{ text: "NeuroAI coursework and a final project (verify certificate)", url: "https://portal.neuromatchacademy.org/certificate/39ecdb5d-7a4a-4d6e-88eb-af1c4c02ba10" }]
    },
    {
        institution: "MIT xPRO",
        degree: "Professional Certificates",
        date: "2024",
        details: [
            { text: "Quantum Algorithms for Cybersecurity, Chemistry, and Optimization", url: "https://xpro.mit.edu/certificate/fdfe1a9a-b006-4950-8043-1b7fa459e2f6/" },
            { text: "Quantum Computing Fundamentals", url: "https://xpro.mit.edu/certificate/program/81cfb81a-7791-47ed-82ed-2f3f3d25c3aa/" }
        ]
    },
    {
        institution: "MITx",
        degree: "Certificate",
        date: "2023",
        details: ["Machine Learning with Python-From Linear Models to Deep Learning"]
    },
    {
        institution: "Udacity",
        degree: "NanoDegree",
        date: "2020",
        details: ["Deep Reinforcement Learning", "Trained a drone to maintain mid-air stability using RL."]
    },
    {
        institution: "Misk Academy & General Assembly",
        degree: "Full Stack Web Development Immersive",
        date: "2019",
        details: ["HTML, CSS, JavaScript, Ruby on Rails, React, Redux, NodeJs, MongoDB."]
    },
    {
        institution: "Udacity",
        degree: "NanoDegree",
        date: "2019",
        details: ["Machine Learning Engineer"]
    },
    {
        institution: "Udacity",
        degree: "NanoDegree",
        date: "2018",
        details: ["Introduction to Self-Driving Cars", "Optimized a Python auto-driving car code to run 10x faster using C++."]
    },
    {
        institution: "Umm Al-Qura University",
        location: "Makkah, Saudi Arabia",
        degree: "Bachelor of Science, Electrical Engineering (Electronics & Communication)",
        date: "2013 – 2018",
        details: [
            "Top of the class in Deep Learning coursework.",
            "Graduation project: a moving ground station that tracks low Earth orbit satellites in real time to keep maximum signal power for satellite imagery and communication."
        ]
    }
];

export const projectsData = [
    {
        title: "Same States, Different Choices (WACV 2027 Workshop)",
        description: "Accepted at the IEEE/CVF WACV 2027 Vision4Neuro workshop. Humans, rats, deep RL (PPO) and a biologically plausible insect mushroom-body circuit are compared on the same mazes: out-of-distribution generalization, catastrophic forgetting, continual learning, and vision-language-action geometry. Agents trained on human choices reach goals in unseen rooms 43% of the time vs 33% for legal-move labels (rats 29%). The mushroom-body circuit learns moved goals with local plasticity only and does better than backprop-trained PPO. The animation shows the bio-plausible agent in a maze next to its model, layer by layer: camera input, cortex backbone, Kenyon-cell expansion, plastic heads, next move.",
        date: "2026",
        tech: ["NeuroAI", "Continual Learning", "OOD Generalization", "Vision-Language-Action"],
        image: "bio_plausible_model.gif",
        link: "https://muhammadhakami.github.io/human_rat_choices/"
    },
    {
        title: "Quantum Trading Agent (QEst Hack 2026 Award)",
        description: "Team lead at QEst Hack 2026 in Tallinn (Metrosert, IBM, IQM) on the KratTrade challenge. Our team received the award \u201cThe Quantum Random Walkers\u201d. We built a quantum reinforcement-learning agent that trades an Estonian energy portfolio (100 MW / 200 MWh battery + 20 MW solar with storage). The 8-qubit circuit has 65 trained parameters and earned the same as a 4,801-parameter classical network on 144 held-out days (\u20ac4.73M vs \u20ac4.77M): 74x fewer parameters. Quantum parameters grow in a straight line with qubits (8n + 1), the classical network with the square (72n\u00b2), so the gap is projected at 3,458x by 384 qubits. On IBM quantum hardware the agent kept 96% of its daily revenue, and a rule proved in Lean 4 turns its output into buy, sell or wait.",
        date: "2026",
        tech: ["Quantum RL", "8 Qubits / 65 Params", "IBM Quantum", "NVIDIA CUDA-Q", "Lean 4"],
        image: "qest_scaling.jpg"
    },
    {
        id: "hajj-umrah-ai-glasses",
        title: "Hajj, Umrah and Tourism AI Glasses Assistant (Agentic Automation)",
        description: "A seamless, frictionless experience for anyone doing Hajj, Umrah or a trip in Saudi Arabia: they get things done by voice, without stopping to use the phone. The user speaks in Arabic or English; a full-duplex speech model answers while an agent runs real phone apps (Google Maps, Almosafer, food delivery) by reading the screen, tapping and typing, then lists the options on the glasses and waits for the user to choose. Nothing is ordered or booked without a yes. During Hajj and Umrah it guides each rite on a Makkah digital twin: directions, Tawaf and Sa'i round and step counts, the dua for each place with its Sunnah source, prayer halts and crowd warnings, from Mina and Arafat to the Jamarat and the farewell Tawaf. Passed all 250 end-to-end scenarios: 228 pilgrim and tourist errands on real Rokid glasses (hotels, flights, food, prayer times, nearby pharmacies and mosques) and 22 Hajj and Umrah rite scenarios. The image shows Sa'i: the pilgrim asks for iftar for the family, the phone agent (left) searches Google Maps and the glasses keep counting.",
        date: "2026",
        tech: ["Agentic AI", "Phone App Automation", "AI Glasses", "Speech-to-Speech", "Digital Twin"],
        image: "hajj_glasses.jpg"
    },
    {
        id: "sage",
        title: "SAGE: Agentic Satellite Analytics",
        description: "An LLM agent that runs geospatial AI models over satellite imagery. It counts, detects, segments and runs change detection over any area and drives the map, and passed 27/27 feature and 6/6 agent tests. Calibrated on 426 hand-counted containers, its estimate for the Jeddah container yard (26,954 boxes) matched the operator's own figure of about 27,000. The image shows container detection over a port yard.",
        date: "2026",
        tech: ["Agentic AI", "Satellite Imagery", "Segmentation", "Change Detection"],
        image: "sage_containers.jpg"
    },
    {
        id: "airport-twin",
        title: "King Khalid International Airport Live Twin (CLM-8B)",
        description: "A trained 8B controller model (CLM-8B) builds and maintains a live digital twin of the airport: it picks the next build job, calls detection, segmentation and Unreal Engine tools over MCP, and repairs its own output.",
        date: "2026",
        tech: ["Agentic AI", "MCP", "Digital Twin", "Unreal Engine"],
        image: "airport_twin.jpg"
    },
    {
        title: "Mixture-of-Agents Coding System (SWE-bench Pro)",
        description: "A coding system that combines five LLMs as a mixture of agents. It resolved 75% of SWE-bench Pro tasks.",
        tech: ["Agentic AI", "Mixture of Agents", "LLMs", "SWE-bench Pro"],
        image: "moa_swebench.jpg"
    },
    {
        id: "command-center",
        title: "Logistics AI Command Center",
        description: "Live digital twin for seaport operations that combines CCTV, AIS, remote sensing and sensor data and switches operational modes automatically. A copilot on a self-hosted LLM (vLLM) handles analysis, prioritization, BI, what-if and root-cause questions for operators.",
        tech: ["Agentic AI", "Digital Twin", "Sensor Fusion", "vLLM"],
        image: "command_center.jpg"
    },
    {
        title: "Riyadh Real Estate Valuation and Market Intelligence",
        description: "Every building in Riyadh (778k) classified by use and valued each quarter from official sources (GASTAT, REGA indicators, MoJ deals). Walk-forward backtests rerun on every new release: 2.0% next-quarter and 3.7% one-year error on the national index, with prediction bands calibrated to 85-91% coverage. Served through an API and a conversational agent; every value shows its source, date and measured error, and is labelled decision support.",
        date: "2026",
        tech: ["Decision Intelligence", "Forecasting", "Geospatial AI", "Responsible AI"],
        image: "riyadh_buildings.jpg"
    },
    {
        id: "makkah-energy",
        title: "Solar, Wind and Geothermal Energy Portfolio for Makkah",
        description: "Forecasts beat the Chronos-2 foundation model (17%, 5% and 2.7% lower error) for 300 MWp solar, 270 MW wind and 71 MW geothermal with battery and molten-salt storage, modeling dust soiling and wake losses. A stochastic MILP plans every hour of the year with 16 MW of demand response and a 254.5 MW firm block; molten-salt storage adds $4.7M a year, and quantum optimizers were benchmarked against the MILP. The chart shows Hajj week, hour by hour.",
        date: "2026",
        tech: ["Forecasting", "Stochastic MILP", "Energy", "Quantum Optimization"],
        image: "energy_portfolio.jpg"
    },
    {
        id: "hajj-crowd-twin",
        title: "Hajj 1447 Crowd Safety and Operations Twin",
        description: "Hourly crowd forecasts (+1 to +24 h) for 14 holy-site cameras using a time-series foundation model with prayer and ritual covariates, with crowd-density heatmaps so flow plans start before surges. Simulated all 1,707,301 pilgrims through metro, buses and holy sites within 10 minutes of reported timings, and sized Arafat and Mina power loads (464 / 375 MW).",
        date: "2026",
        tech: ["Crowd Forecasting", "Simulation", "Digital Twin"],
        image: "hajj_twin.jpg"
    },
    {
        id: "makkah-water-twin",
        title: "Makkah Water Reclamation Process Twin",
        description: "Process twin of a wastewater reclamation plant (MBR, RO, UV; 5,400 to 18,000 m³/day at Hajj peak) with minute-by-minute forecasts of inflow and 26 quality measures (BOD, COD, pH) driven by prayer times. GPU water chemistry gives pH and calcite saturation (Langelier index) at every stage, checked against PHREEQC, to predict scaling and corrosion; water-hammer analysis sizes surge vessels to keep the mains within PN40/PN25 ratings.",
        date: "2026",
        tech: ["Process Twin", "Corrosion Prediction", "Forecasting"],
        image: "water_twin.jpg"
    },
    {
        id: "edge-ai",
        title: "Edge AI for Infrastructure Damage & Visual Pollution",
        description: "Four teacher models (road damage by PCI standard, excavation detection, 68+ visual-distortion elements, asset tracking) distilled into one student model that runs on edge devices and scales to new cities.",
        tech: ["Computer Vision", "Knowledge Distillation", "Edge AI"],
        image: "edge_ai.jpg"
    },
    {
        title: "Zero-Shot Anomaly Detection (MVTec AD)",
        description: "98.6% image and 99.0% pixel AUROC on the MVTec AD manufacturing-defect benchmark with zero training images of the target product, above published zero-shot methods.",
        tech: ["Anomaly Detection", "Zero-Shot", "Computer Vision"],
        image: "anomaly_mvtec.jpg"
    },
    {
        title: "Large World Models Nuclear Simulation",
        description: "A world model for monitoring and predictive maintenance of molten salt nuclear reactors. Presented at the Aramco SPE symposium on Energy with AI.",
        date: "2025",
        tech: ["World Models", "Predictive Maintenance", "AI"],
        image: "nuclear_simulation.jpg"
    },
    {
        title: "Port Logistics Automation Digital Twin",
        description: "Multi-agent and swarm system for cooperative transport inside a port logistics digital twin. A world model cut Sim2Real adaptation from about 3 years to under 3 months.",
        date: "2025",
        tech: ["Multi-Agent Systems", "Swarm Intelligence", "Sim2Real"],
        image: "port_automation.jpg"
    },
    {
        id: "agentic-tour-guide",
        title: "Physical AI Agentic Tour Guide",
        description: "Agentic AI system that navigates mobile apps and websites to make purchases and bookings, with speech-to-action control on AR glasses.",
        date: "2025",
        tech: ["Agentic AI", "Speech-to-Action", "AR"],
        image: "neurihla.png",
        link: "https://muhammadhakami.github.io/NeuRihla/"
    },
    {
        id: "agritech",
        title: "Agritech Hyper-Spectral Sensing",
        description: "Estimates crop needs (water, nutrition, fertilizer) for every 9m² parcel across Saudi Arabia from satellite and drone data, with digital twin simulations for open farms.",
        date: "2025",
        tech: ["Remote Sensing", "Digital Twin", "Agritech"],
        image: "neuandalus.png",
        link: "https://muhammadhakami.github.io/NeuAndalus/"
    },
    {
        title: "Construction Progress Video Generation",
        description: "Generates construction-progress time-lapse videos from drone footage, trained on several construction projects together with text describing their current status.",
        tech: ["Video Generation", "GenAI", "Drones"],
        image: "construction_video.jpg"
    },
    {
        title: "Smart City Landscape Redesign with Generative AI",
        description: "Conditional image generation model that suggests street redesigns scored on greenery, privacy and walkability, trained on cities including New York, Dubai, Singapore, London and Riyadh.",
        date: "2024",
        tech: ["GenAI", "Computer Vision"],
        image: "smart_city_genai.jpg"
    },
    {
        id: "digital-city",
        title: "Digital Twin Digital City Pipeline",
        description: "HPC pipeline that builds city digital twins from drive-through, satellite and drone data using Gaussian Splatting and Structure from Motion. Built with KACST to keep a Riyadh digital twin updated at regular intervals.",
        date: "2024",
        tech: ["HPC", "Gaussian Splatting", "Digital Twin"],
        image: "digital_city_pipeline.jpg"
    },
    {
        title: "Time Series Market Prediction",
        description: "ARIMA and LSTM models that predict the next price steps, with attention to volatility and structural breaks.",
        date: "2019",
        tech: ["ARIMA", "LSTM", "Time Series"],
        link: "https://github.com/MuhammadHakami/Machine_Learning_Projects/blob/master/Market_Prediction/time_series.ipynb",
        image: "download.png"
    },
    // {
    //     title: "Flower Classification with Transfer Learning",
    //     description: "Classified 102 types of flowers using a VGG model and Transfer Learning in PyTorch, achieving high accuracy on complex datasets.",
    //     date: "2019",
    //     tech: ["VGG", "Transfer Learning", "PyTorch"],
    //     link: "https://github.com/MuhammadHakami/Machine_Learning_Projects/blob/master/Transfer_learning/transfer_learning_project.ipynb",
    //     image: "transfer_learning.png"
    // },
    {
        title: "Advanced Housing Regression & Classification",
        description: "Won first place in two offline Kaggle competitions with regression models for housing prices.",
        date: "2019",
        tech: ["Regression", "Kaggle", "XGBoost"],
        link: "https://github.com/MuhammadHakami/Machine_Learning_Projects/blob/master/Housing_advance_methods/Advance%20Regression%20and%20Classification.ipynb",
        image: "houses.png"
    },
    {
        title: "Customer Review Score Prediction",
        description: "Predicts customer ratings from review text with Multinomial Naive Bayes and Random Forest.",
        date: "2019",
        tech: ["NLP", "Naive Bayes", "Random Forest"],
        link: "https://github.com/MuhammadHakami/Machine_Learning_Projects/blob/master/NLP/NLP%20Project%20.ipynb",
        image: "text.png"
    },
    {
        title: "Data Science Salary Investigation",
        description: "Scraped data science job postings and classified salaries as high or low.",
        date: "2019",
        tech: ["Web Scraping", "Predictive Modeling", "Pandas"],
        link: "https://github.com/MuhammadHakami/Machine_Learning_Projects/blob/master/Data_Scientists_Salary_classification/Date_Science_salary_invistigation.ipynb",
        image: "salary.png"
    }
];

export const publicationsData = [
    {
        title: "Same States, Different Choices: Human Decisions Improve Same-Goal Maze Transfer and Shape Forgetting and Vision–Language–Action Geometry",
        authors: "Muhammad Y. Hakami",
        venue: "IEEE/CVF WACV 2027 Workshops (Vision4Neuro) · Accepted",
        link: "https://muhammadhakami.github.io/human_rat_choices/"
    }
];

export const awardsData = [
    {
        title: "“The Quantum Random Walkers” Award",
        event: "QEst Hack 2026 · KratTrade challenge · Team Lead",
        date: "Nov 2026",
        detail: "2.5-day quantum hackathon in Tallinn, Estonia, run by Metrosert with IBM, IQM, BDA and Universit\u00e9 de Sherbrooke. Our 8-qubit agent with 65 parameters matched a 4,801-parameter classical network."
    },
    {
        title: "Winner, Two Kaggle Competitions",
        event: "General Assembly Data Science Immersive",
        date: "2019",
        detail: "Advanced regression and classification challenges."
    }
];

export const patentsData = [
    { id: "US20230360246A1", title: "Method and System of Real-Timely Estimating Dimension of Signboards of Road-side Shops", link: "https://patents.google.com/patent/US20230360246A1/en" },
    { id: "US20230267750A1", title: "Vehicle Parking Violation Detection", link: "https://patents.google.com/patent/US20230267750A1/en" },
    { id: "US20260017883A1", title: "System and Method of 3D Reconstruction and Subregion Image Stitching", link: "https://patents.google.com/patent/US20260017883A1/en" },
    { id: "US20230297921A1", title: "Apparatus and Method with Artificial Intelligence-Based Inspection Scheduling", link: "https://patents.google.com/patent/US20230297921A1/en" },
    { id: "US20240428569A1", title: "Method and System for Identifying Visual Pollution", link: "https://patents.google.com/patent/US20240428569A1/en" },
    { id: "SAGE", title: "Agentic Satellite Imagery Analysis: an LLM agent over geospatial AI models" }
];
