/*
 * Portfolio projects - the Work section is built from this list.
 *
 * To add a project, copy one entry below, paste it into the array and edit it:
 *   title       - project name
 *   category    - one of: "data-analytics", "machine-learning", "computer-vision",
 *                 "generative-ai", "ai-agents", "ai-automation"
 *                 (this decides which tab the project shows up under)
 *   description - one sentence about what it does
 *   tech        - list of tools/tags, e.g. ["Python", "LangChain"]
 *   image       - path to a screenshot in assets/images/
 *   github      - repository URL, or "" if none
 *   live        - live demo URL, or "" if none
 *   accent      - optional, "green", "coral", "violet", "amber", "teal" or "rose" gives the card a colored top edge and label
 *
 * Tabs with no projects show a "Projects coming soon" message automatically.
 */
window.PROJECTS = [
  // ---- Featured: shown first in "All" and first in their own tab ----
  {
    title: "Tasdeeq: AI Invoice Processing",
    category: "ai-automation",
    accent: "green",
    description: "A finance team uploads invoices in English or Arabic as PDFs or photos. Gemini reads the fields, then Python rules check the totals and tax and flag duplicates, changed bank details and purchase order mismatches. A clerk corrects the data, a different person approves it, and it exports to Excel. On 72 synthetic test invoices, it read 95.6% of ten key fields correctly (English 100%, bilingual 99.6%, Arabic 87.2%).",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Supabase", "Gemini", "Groq", "Docker"],
    image: "assets/images/tasdeeq-invoice-processing.jpg?v=1",
    github: "https://github.com/Qasim00760/tasdeeq",
    live: "https://tasdeeq-indol.vercel.app/"
  },
  {
    title: "Nigraan: AI Agent Monitoring",
    category: "ai-agents",
    accent: "violet",
    description: "Shows what an AI agent did, tests it and stops bad releases. A Python SDK records every search, model call and cost, a test suite runs in GitHub Actions and fails the build when answers get worse, and risky actions wait for a person's approval. An MCP server lets AI assistants read the data. I ran it on my Pakistan Law Helper app: the traces showed the search was at fault, and after the fix it passed 65 of 70 test cases, up from 52.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "MCP", "GitHub Actions"],
    image: "assets/images/nigraan.jpg?v=2",
    github: "https://github.com/Qasim00760/nigraan",
    live: "https://nigraan-jade.vercel.app/"
  },
  {
    title: "Helmet Violation Detection (FYP)",
    category: "computer-vision",
    description: "My final year project, rebuilt: a YOLOv8 model finds motorcycle riders without helmets in a live camera feed or photo, reads the number plate with OCR, and an officer confirms a numbered challan. Runs in the browser with WebGPU through ONNX Runtime Web.",
    tech: ["YOLOv8", "ONNX Runtime Web", "WebGPU", "Tesseract.js", "React", "Node.js"],
    image: "assets/images/helmet-violation-detection.jpg?v=1",
    github: "https://github.com/Qasim00760/helmet-violation-detection",
    live: "https://mq-helmet-violation-detection.netlify.app/"
  },
  {
    title: "Pakistan Law Helper",
    category: "generative-ai",
    description: "Ask about Pakistani law in English, Urdu or Roman Urdu and get an answer taken only from the text of 11 laws, with the law, year and section for every point. Hybrid search finds the sections, and the app checks every citation before showing the answer.",
    tech: ["Python", "Streamlit", "FAISS", "BM25", "Gemini", "Groq"],
    image: "assets/images/pakistan-law-helper.jpg",
    github: "https://github.com/Qasim00760/pakistan-law-helper",
    live: "https://pk-law-guide.streamlit.app/"
  },
  {
    title: "AI Business Development Agent",
    category: "ai-agents",
    description: "A team of agents takes a target list to booked meetings. They find and research leads, write a personal first email, send on a schedule, follow up once, sort every reply, ask interested leads qualifying questions and book a call on Cal.com. The owner approves the leads and a sample email before anything is sent.",
    tech: ["React", "Express", "Supabase", "Groq", "Gemini", "Cal.com"],
    image: "assets/images/ai-business-development-agent.jpg",
    github: "https://github.com/Qasim00760/ai-business-development-agent",
    live: "https://ai-business-development-agent.vercel.app/"
  },
  {
    title: "WhatsApp AI Sales Agent",
    category: "ai-automation",
    accent: "amber",
    description: "A sales assistant for Pawanda's customers on WhatsApp and the website chat. A customer writes something like \"mujhe running shoes chahiye\" in Roman Urdu, Urdu or English, and Gemini answers from the live Airtable product list with sizes, prices and the real product photos. The owner reads every chat in an inbox, can reply by hand and pause the assistant for one customer.",
    tech: ["Gemini", "Airtable", "WhatsApp Business", "n8n", "Supabase", "React"],
    image: "assets/images/whatsapp-ai-sales-agent.jpg?v=4",
    github: "https://github.com/Qasim00760/style-submit",
    live: "https://style-submit.lovable.app/chat"
  },
  {
    title: "UK Used Car Price Prediction",
    category: "machine-learning",
    description: "Gradient Boosting model trained on 96k UK used car listings that prices a car from its make, model, age, mileage and specs to within 6.6% on average (R2 0.97).",
    tech: ["Scikit-Learn", "Gradient Boosting", "Pandas", "Streamlit"],
    image: "assets/images/car-price-prediction.jpg?v=4",
    github: "https://github.com/Qasim00760/car-price-prediction",
    live: "https://mq-car-price-prediction.streamlit.app/"
  },

  // ---- Data Analytics ----
  {
    title: "Student Marks Analysis",
    category: "data-analytics",
    description: "Analyzes student scores to find the subjects with the widest grade spread and visualizes how marks are distributed.",
    tech: ["Python", "Pandas", "Matplotlib", "Streamlit"],
    image: "assets/images/student-marks-analysis.jpg?v=4",
    github: "https://github.com/Qasim00760/student-marks-analysis",
    live: "https://mq-student-marks-analysis.streamlit.app/"
  },
  {
    title: "Cricket Score Analysis",
    category: "data-analytics",
    description: "Explores match data through run rates, wicket trends and strike patterns, with run-curve charts for each game situation.",
    tech: ["Python", "Pandas", "Seaborn", "Streamlit"],
    image: "assets/images/cricket-score-analysis.jpg?v=4",
    github: "https://github.com/Qasim00760/cricket-score-analysis",
    live: "https://mq-cricket-score-analysis.streamlit.app/"
  },
  {
    title: "Walmart Retail Sales EDA",
    category: "data-analytics",
    description: "Explores 421k weekly sales records from 45 Walmart stores to measure holiday peaks, store size effects and which factors actually drive sales.",
    tech: ["Python", "Pandas", "Seaborn", "SciPy", "Streamlit"],
    image: "assets/images/walmart-retail-sales-eda.jpg?v=4",
    github: "https://github.com/Qasim00760/walmart-retail-sales-eda",
    live: "https://mq-walmart-retail-sales-eda.streamlit.app/"
  },
  {
    title: "ER Wait Time Analysis & Prediction",
    category: "data-analytics",
    description: "Analyzes 5,000 emergency room visits to find what drives patient waits, and predicts a new patient's wait at arrival with a leakage-free Gradient Boosting model (R2 0.94).",
    tech: ["Scikit-Learn", "Pandas", "Seaborn", "Streamlit"],
    image: "assets/images/er-wait-time-prediction.jpg?v=4",
    github: "https://github.com/Qasim00760/er-wait-time-prediction",
    live: "https://mq-er-wait-time-prediction.streamlit.app/"
  },

  // ---- Machine Learning ----
  {
    title: "TBM Penetration Prediction",
    category: "machine-learning",
    description: "Predicts a tunnel boring machine's next-stroke penetration from thrust, torque, RPM, rock quality and recent strokes, validated on unseen tunnel sections, and flags slow strokes ahead of time.",
    tech: ["Random Forest", "Scikit-Learn", "Pandas", "Streamlit"],
    image: "assets/images/tbm-penetration-prediction.jpg?v=4",
    github: "https://github.com/Qasim00760/tbm-penetration-prediction",
    live: "https://mq-tbm-penetration-prediction.streamlit.app/"
  },
  {
    title: "Employee Attrition Prediction",
    category: "machine-learning",
    description: "Scores each employee's risk of leaving and explains the score. Logistic Regression beat Random Forest and XGBoost in cross-validation (ROC-AUC 0.83) and catches 74% of leavers.",
    tech: ["Scikit-Learn", "XGBoost", "Classification", "Streamlit"],
    image: "assets/images/employee-attrition-prediction.jpg?v=4",
    github: "https://github.com/Qasim00760/employee-attrition-prediction",
    live: "https://mq-employee-attrition-prediction.streamlit.app/"
  },
  {
    title: "Social Media Shares Prediction",
    category: "machine-learning",
    description: "Scores a news article's chance of going popular on social media before it is published, trained on 39k real Mashable articles and tested on newer ones (ROC-AUC 0.74).",
    tech: ["Gradient Boosting", "Scikit-Learn", "Pandas", "Streamlit"],
    image: "assets/images/social-media-shares-prediction.jpg?v=4",
    github: "https://github.com/Qasim00760/social-media-shares-prediction",
    live: "https://mq-social-media-shares-prediction.streamlit.app/"
  },

  // ---- Computer Vision ----
  {
    title: "Document Scanner",
    category: "computer-vision",
    description: "Turns a phone photo of a document into a flat, clean scan: finds the page outline, corrects the perspective, removes the desk and boosts contrast. Runs fully in the browser with OpenCV.js, with a tested Python version of the same pipeline.",
    tech: ["OpenCV.js", "OpenCV", "Python", "JavaScript"],
    image: "assets/images/document-scanner.jpg?v=1",
    github: "https://github.com/Qasim00760/document-scanner",
    live: "https://mq-document-scanner.netlify.app/"
  },
  {
    title: "Parking Space Detector",
    category: "computer-vision",
    description: "Counts free and occupied parking bays in an aerial photo with a retrained YOLOv8 model. The model runs in the browser through ONNX Runtime Web inside a React and TypeScript app built with Node.js and Vite.",
    tech: ["YOLOv8", "ONNX Runtime Web", "React", "TypeScript", "Node.js"],
    image: "assets/images/parking-space-detector.jpg?v=1",
    github: "https://github.com/Qasim00760/parking-space-detector",
    live: "https://mq-parking-space-detector.netlify.app/"
  },
  {
    title: "Road Pothole Detection",
    category: "computer-vision",
    description: "Surveys road damage from a moving car: a YOLOv8 model spots potholes in a dashboard camera feed or photo and logs each one with time, size and GPS position, exportable to CSV with map links. Runs in the browser with ONNX Runtime Web.",
    tech: ["YOLOv8", "ONNX Runtime Web", "WebGPU", "React", "Node.js", "Geolocation API"],
    image: "assets/images/road-pothole-detection.jpg?v=1",
    github: "https://github.com/Qasim00760/road-pothole-detection",
    live: "https://qasim00760.github.io/road-pothole-detection/"
  },
  {
    title: "Currency Note Recognition",
    category: "computer-vision",
    description: "Recognises Afghani and Pakistani Rupee notes from an uploaded or camera photo and shows the currency, value and confidence. A MobileNetV2 fine tuned on 13 note classes, served with Streamlit.",
    tech: ["PyTorch", "MobileNetV2", "Transfer Learning", "Streamlit"],
    image: "assets/images/currency-note-recognition.jpg?v=1",
    github: "https://github.com/Qasim00760/currency-note-recognition",
    live: "https://currency-note-recognition.streamlit.app/"
  },

  // ---- Generative AI ----
  {
    title: "CareerBridge AI",
    category: "generative-ai",
    description: "Paste a job ad and your details to get a resume and cover letter written for that job. Gemini with a Groq backup, keyword match and fact checks, 10 designs and real PDF download.",
    tech: ["Node.js", "Express", "Gemini", "Groq", "React"],
    image: "assets/images/careerbridge-ai.jpg?v=2",
    github: "https://github.com/Qasim00760/careerbridge-ai",
    live: "https://careerbridge-ai-delta.vercel.app/"
  },
  {
    title: "BuzzReach Content Rewriter",
    category: "generative-ai",
    description: "Turns one article into an X thread, a LinkedIn post and an email newsletter that keep the same message. A three step prompt chain with a consistency check, four tones and Gemini with a Groq backup.",
    tech: ["Node.js", "Express", "Gemini", "Groq", "React"],
    image: "assets/images/buzzreach-content-rewriter.jpg?v=2",
    github: "https://github.com/Qasim00760/buzzreach-content-rewriter",
    live: "https://buzzreach-content-rewriter.vercel.app/"
  },
  {
    title: "TalkReel AI",
    category: "generative-ai",
    description: "Type a topic and upload a photo to get a short talking video. The app writes the script, reads it aloud and makes the photo speak it, with your approval before each step. Gemini with a Groq backup, ElevenLabs voice and SadTalker.",
    tech: ["Node.js", "React", "Gemini", "Groq", "ElevenLabs", "SadTalker"],
    image: "assets/images/talkreel-ai.jpg?v=2",
    github: "https://github.com/Qasim00760/talkreel-ai",
    live: "https://talkreel-ai.vercel.app/"
  },
  {
    title: "AI Ad Maker",
    category: "generative-ai",
    description: "A small shop uploads one product photo and types one line, and gets a finished video ad. The app writes the script, reads it aloud and builds the video in the browser with FFmpeg: slow zoom or pan, text timed to the voice, and a closing card with the price. The owner approves each step.",
    tech: ["React", "Node.js", "Groq", "Gemini", "ElevenLabs", "FFmpeg"],
    image: "assets/images/ai-ad-maker.jpg?v=2",
    github: "https://github.com/Qasim00760/ai-ad-maker",
    live: "https://ai-ad-maker.vercel.app/"
  },
  {
    title: "Qasim AI Assistant",
    category: "generative-ai",
    accent: "rose",
    description: "My personal AI workspace. One app runs as a website with Groq and offline on my laptop with Ollama, from the same code. It has seven assistants: general chat, coding, data analysis of CSV and Excel files, a document library that answers with the file name and page number, image reading, English practice and writing tools. It takes voice input, reads answers aloud, can search the web with sources and installs on a phone.",
    tech: ["React", "TypeScript", "FastAPI", "Groq", "Whisper", "PostgreSQL", "Ollama"],
    image: "assets/images/qasim-ai-assistant.jpg?v=1",
    github: "https://github.com/Qasim00760/-qasim-ai-assistant-",
    live: ""
  },

  // ---- AI Agents ----
  {
    title: "AI Social Media Content Agent",
    category: "ai-agents",
    description: "Give one idea and a team of agents makes the post: a Text Agent writes a caption for each platform, a Design Agent codes the image in HTML and CSS for each platform size, and an Orchestrator checks both and sends weak work back. After approval it publishes to LinkedIn, Facebook and Instagram.",
    tech: ["React", "Node.js", "Groq", "Gemini", "Puppeteer", "Supabase"],
    image: "assets/images/ai-social-agent.jpg",
    github: "https://github.com/Qasim00760/ai-social-agent",
    live: "https://ai-social-agent-cajm.vercel.app/"
  },
  {
    title: "AI Presentation Designer Agent",
    category: "ai-agents",
    description: "Seven agents turn a prompt and notes into a professionally designed PowerPoint. They plan the deck, write the slides, draw diagrams in the deck colors, pick photos, lay out every slide on one grid, check it against a design standard and export a .pptx where every text box, photo and diagram stays editable.",
    tech: ["React", "Node.js", "Groq", "Gemini", "Mermaid", "pptxgenjs", "Supabase"],
    image: "assets/images/ai-presentation-designer-agent.jpg",
    github: "https://github.com/Qasim00760/ai-presentation-designer-agent",
    live: "https://ai-presentation-designer-agent.vercel.app/"
  },
  {
    title: "AI Website Builder Agent",
    category: "ai-agents",
    description: "Describe a business and five agents build its landing page. They plan the sections, find photos and icons, write React and Tailwind code and a working contact form, review each other's work and show a live preview you can change in plain words. Every command, from npm install to publishing on Vercel, waits for your Allow.",
    tech: ["React", "Express", "Tailwind CSS", "Gemini", "Vercel Sandbox", "Supabase"],
    image: "assets/images/ai-website-builder-agent.jpg",
    github: "https://github.com/Qasim00760/ai-website-builder-agent",
    live: "https://ai-website-builder-agent-psi.vercel.app/"
  },
  {
    title: "AI Security Scanner Agent",
    category: "ai-agents",
    description: "Six agents check a website you own for known security issues. Nothing runs until ownership is proved with a DNS record or a file. They gather the site's technology, headers and TLS, run safe Nuclei checks chosen for the site, separate real issues from false alarms, rate each with CVSS and write a report on how to fix it.",
    tech: ["React", "Express", "Nuclei", "Gemini", "Vercel Sandbox", "Supabase"],
    image: "assets/images/ai-security-scanner-agent.jpg",
    github: "https://github.com/Qasim00760/ai-security-scanner-agent",
    live: "https://ai-security-scanner-agent.vercel.app/"
  },

  // ---- AI Automation ----
  {
    title: "Shopify Listing Automation",
    category: "ai-automation",
    accent: "violet",
    description: "The owner of Pawanda, a second-hand shoe store, fills one form with brand, size, price, a rough description and up to five labelled photos. The form sends them to an n8n webhook protected by a shared secret, and the workflow turns them into a finished listing and creates the product in Shopify.",
    tech: ["n8n", "Shopify", "React", "TanStack Start", "Lovable", "Webhooks"],
    image: "assets/images/shopify-listing-automation.jpg?v=4",
    github: "https://github.com/Qasim00760/style-submit",
    live: "https://style-submit.lovable.app/"
  },
  {
    title: "AI Automation Agent",
    category: "ai-automation",
    description: "A personal assistant you control from one chat. Type a request in English or Roman Urdu and an n8n agent with Gemini adds todos, sets one time and recurring reminders, books Google Calendar meetings with Meet links, and sends emails and Slack messages, now or at a set time. It asks for missing details and confirms every action in the chat.",
    tech: ["React", "TanStack Start", "n8n", "Gemini", "Supabase", "Google Calendar", "Gmail", "Slack"],
    image: "assets/images/ai-automation-agent.jpg?v=4",
    github: "https://github.com/Qasim00760/ai-assistant-arrives",
    live: "https://kindly-ai-start.lovable.app/"
  },
  {
    title: "Facebook Ad Campaign Automation",
    category: "ai-automation",
    accent: "coral",
    description: "AdPilot, a step by step brief builder for Facebook and Instagram ad campaigns. The user fills six short steps (business, goal, location, audience, budget and creative) and sees a live feed preview as they type, in light or dark theme and on mobile. I built the frontend UI. The n8n backend that writes the ad copy and publishes the campaign was built by a teammate.",
    tech: ["React", "Tailwind CSS", "Lovable", "n8n", "Facebook Ads"],
    image: "assets/images/adpilot-facebook-ads.jpg?v=4",
    github: "https://github.com/Qasim00760/AdPilot",
    live: "https://adpilot-copy-compass.lovable.app/"
  },
  {
    title: "Devsil Social Studio",
    category: "ai-automation",
    accent: "teal",
    description: "A B2B social media workspace for LinkedIn, Instagram and Facebook. The user uploads images, a video or a PDF carousel, adds a topic and headline, reviews the AI captions written for each channel, then publishes at once or saves the post to an Airtable queue that a daily automation sends out. Pages for history, scheduling, the caption prompt and custom CSS. I built the frontend UI. The n8n backend is a separate part of the project.",
    tech: ["React", "Tailwind CSS", "Lovable", "n8n", "Airtable"],
    image: "assets/images/devsil-social-studio.jpg?v=4",
    github: "",
    live: "https://dpsdevsil.lovable.app/"
  }
];
