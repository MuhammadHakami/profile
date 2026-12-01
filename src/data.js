export const profileData = {
    name: "MUHAMMAD HAKAMI",
    title: "Senior AI Engineer/Researcher",
    location: "Riyadh, Saudi Arabia",
    phone: "+966581336604",
    email: "EngMuhammadHakami@gmail.com",
    links: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-hakami-b28a75166/" },
    ],
    summary: "Senior AI engineer and researcher with 8+ years of experience taking research projects from proof of concept to TRL 9+ deployments. Works on sensor fusion for agentic AI, computer vision, generative AI, multi-agent systems, optimal control and quantum machine learning. Projects have brought in over 1M SAR in direct revenue. Author of a WACV 2027 workshop paper, co-inventor on 5 US patents, and team lead at QEst Hack 2026 (award: The Quantum Random Walkers)."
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
            "Wrote 2 research papers, co-invented 5 patents, and presented at industry conferences including the Aramco SPE symposium on Energy with AI."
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
        details: ["NeuroAI coursework and a final project."]
    },
    {
        institution: "MIT xPRO",
        degree: "Professional Certificates",
        date: "2024",
        details: [
            "Quantum Algorithms for Cybersecurity, Chemistry, and Optimization",
            "Quantum Computing Fundamentals"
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
        details: ["Top of the class in Deep Learning coursework."]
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
        title: "Logistics AI Command Center",
        description: "Live digital twin for seaport operations that combines CCTV, remote sensing and sensor data and switches operational modes automatically. An agentic AI layer handles analysis, prioritization, BI, what-if and root-cause questions.",
        tech: ["Agentic AI", "Digital Twin", "Sensor Fusion"]
    },
    {
        title: "Edge AI for Infrastructure Damage & Visual Pollution",
        description: "Four teacher models (road damage by PCI standard, excavation detection, 68+ visual-distortion elements, asset tracking) distilled into one student model that runs on edge devices and scales to new cities.",
        tech: ["Computer Vision", "Knowledge Distillation", "Edge AI"]
    },
    {
        title: "Construction Progress Video Generation",
        description: "Generates construction-progress time-lapse videos from drone footage, trained on several construction projects together with text describing their current status.",
        tech: ["Video Generation", "GenAI", "Drones"]
    },
    {
        title: "Physical AI Agentic Tour Guide",
        description: "Agentic AI system that navigates mobile apps and websites to make purchases and bookings, with speech-to-action control on AR glasses.",
        date: "2025",
        tech: ["Agentic AI", "Speech-to-Action", "AR"],
        image: "neurihla.png",
        link: "https://muhammadhakami.github.io/NeuRihla/"
    },
    {
        title: "Agritech Hyper-Spectral Sensing",
        description: "Estimates crop needs (water, nutrition, fertilizer) for every 9m\u00b2 parcel across Saudi Arabia from satellite and drone data, with digital twin simulations for open farms.",
        date: "2025",
        tech: ["Remote Sensing", "Digital Twin", "Agritech"],
        image: "neuandalus.png",
        link: "https://muhammadhakami.github.io/NeuAndalus/"
    },
    {
        title: "Large World Models Nuclear Simulation",
        description: "A world model for monitoring and predictive maintenance of molten salt nuclear reactors. Presented at the Aramco SPE symposium on Energy with AI.",
        date: "2025",
        tech: ["World Models", "Predictive Maintenance", "AI"],
        image: "nuclear_simulation.png"
    },
    {
        title: "Port Logistics Automation Digital Twin",
        description: "Multi-agent and swarm system for cooperative transport inside a port logistics digital twin. A world model cut Sim2Real adaptation from about 3 years to under 3 months.",
        date: "2025",
        tech: ["Multi-Agent Systems", "Swarm Intelligence", "Sim2Real"],
        image: "port_automation.png"
    },
    {
        title: "Smart City Landscape Redesign with Generative AI",
        description: "Conditional image generation model that suggests street redesigns scored on greenery, privacy and walkability, trained on cities including New York, Dubai, Singapore, London and Riyadh.",
        date: "2024",
        tech: ["GenAI", "Computer Vision"],
        image: "smart_city_genai.png"
    },
    {
        title: "Digital Twin Digital City Pipeline",
        description: "HPC pipeline that builds city digital twins from drive-through, satellite and drone data using Gaussian Splatting and Structure from Motion. Built with KACST to keep a Riyadh digital twin updated at regular intervals.",
        date: "2024",
        tech: ["HPC", "Gaussian Splatting", "Digital Twin"],
        image: "digital_city_pipeline.png"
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
    { id: "US20240428569A1", title: "Method and System for Identifying Visual Pollution", link: "https://patents.google.com/patent/US20240428569A1/en" }
];
