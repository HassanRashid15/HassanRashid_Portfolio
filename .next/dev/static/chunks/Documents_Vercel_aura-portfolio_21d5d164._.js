(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Documents/Vercel/aura-portfolio/src/data/projects.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("[{\"id\":\"ecommerce-platform\",\"title\":\"E-Commerce Platform\",\"subtitle\":\"Full-Stack E-Commerce Solution\",\"description\":\"A modern e-commerce solution with real-time inventory management, secure payment processing via Stripe, and an intuitive admin dashboard. Features include product filtering, wishlist functionality, and order tracking.\",\"tags\":[\"React\",\"TypeScript\",\"Tailwind\",\"Stripe\",\"Node.js\"],\"image\":\"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop\",\"live\":\"https://ecommerce-demo.vercel.app\",\"github\":\"https://github.com/username/ecommerce-platform\",\"caseStudy\":{\"overview\":{\"challenge\":\"Build a scalable e-commerce platform that handles high traffic during sales events\",\"solution\":\"Developed a React-based SPA with serverless backend and optimized caching\",\"impact\":\"Increased conversion rates by 40% and reduced page load times by 60%\",\"client\":\"TechRetail Inc.\",\"industry\":\"E-Commerce\",\"duration\":\"6 months\",\"teamSize\":\"3 developers, 1 designer\"},\"challenge\":[\"Existing platform couldn't handle traffic spikes during flash sales\",\"Poor mobile experience leading to high bounce rates\",\"Complex checkout flow causing cart abandonment\",\"Lack of real-time inventory updates causing overselling\"],\"solution\":[\"Built a React-based SPA with optimistic UI updates\",\"Implemented serverless architecture for auto-scaling\",\"Designed mobile-first responsive interface\",\"Integrated real-time WebSocket connections for inventory\"],\"process\":[\"Discovery phase: Analyzed existing platform pain points and user behavior\",\"Architecture design: Planned scalable microservices structure\",\"UI/UX redesign: Created wireframes and prototypes for mobile-first approach\",\"Development sprints: Two-week iterations with continuous deployment\",\"Testing & QA: Load testing, accessibility audits, and user acceptance testing\",\"Launch & monitoring: Phased rollout with real-time performance monitoring\"],\"results\":[\"40% increase in conversion rates within first month\",\"60% faster page load times across all devices\",\"99.9% uptime during major sale events\",\"35% reduction in cart abandonment rate\"],\"technical\":[\"React 18 with Suspense for code splitting\",\"Node.js serverless functions on AWS Lambda\",\"PostgreSQL with Redis caching layer\",\"Stripe Payment Intents API for secure transactions\",\"CloudFront CDN for global asset delivery\"]}},{\"id\":\"task-management-app\",\"title\":\"Task Management App\",\"subtitle\":\"Collaborative Project Management Tool\",\"description\":\"Collaborative project management tool with real-time updates, drag-and-drop functionality, and comprehensive team analytics. Includes Kanban boards, time tracking, and automated workflow features.\",\"tags\":[\"Next.js\",\"Prisma\",\"PostgreSQL\",\"WebSocket\",\"Redis\"],\"image\":\"https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop\",\"live\":\"https://taskmanager-demo.vercel.app\",\"github\":\"https://github.com/username/task-management\",\"caseStudy\":{\"overview\":{\"challenge\":\"Remote teams needed better collaboration and visibility into project progress\",\"solution\":\"Created a real-time Kanban system with smart automation\",\"impact\":\"Improved team productivity by 55% and reduced meeting time by 30%\",\"client\":\"RemoteWork Solutions\",\"industry\":\"SaaS / Productivity\",\"duration\":\"4 months\",\"teamSize\":\"2 developers, 1 PM\"},\"challenge\":[\"Existing tools lacked real-time synchronization\",\"No visibility into team workload distribution\",\"Manual status updates wasting valuable time\",\"Difficult to track time spent on individual tasks\"],\"solution\":[\"Implemented WebSocket-based real-time updates\",\"Built automated workflow triggers and notifications\",\"Created visual workload balancing dashboard\",\"Integrated time tracking with automatic reminders\"],\"process\":[\"User research: Interviewed 20+ remote teams about pain points\",\"Feature prioritization: Created MVP scope based on user feedback\",\"Database design: Optimized schema for real-time queries\",\"Frontend development: Built responsive drag-and-drop interface\",\"Backend integration: Set up WebSocket server and event handling\",\"Beta testing: Rolled out to 5 pilot teams for feedback\"],\"results\":[\"55% improvement in team productivity metrics\",\"30% reduction in status update meetings\",\"92% user satisfaction score from beta testers\",\"50% faster project completion times\"],\"technical\":[\"Next.js 14 with App Router and Server Actions\",\"Prisma ORM with PostgreSQL database\",\"Socket.io for real-time bidirectional communication\",\"Redis for session management and caching\",\"Vercel Edge Functions for low-latency operations\"]}},{\"id\":\"ai-dashboard\",\"title\":\"AI Dashboard\",\"subtitle\":\"ML Model Performance Analytics\",\"description\":\"Analytics dashboard for AI model performance tracking with interactive visualizations and real-time metrics. Features include model comparison tools, A/B testing analytics, and automated reporting.\",\"tags\":[\"AI\",\"React\",\"D3.js\",\"Python\",\"FastAPI\",\"TensorFlow\",\"Machine Learning\"],\"image\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"live\":\"https://ai-dashboard-demo.vercel.app\",\"github\":\"https://github.com/username/ai-dashboard\",\"caseStudy\":{\"overview\":{\"challenge\":\"Data science teams struggled to monitor and compare ML model performance\",\"solution\":\"Built an interactive dashboard with real-time metrics and visualizations\",\"impact\":\"Reduced model debugging time by 70% and accelerated deployment cycles\",\"client\":\"AI Research Lab\",\"industry\":\"Machine Learning / AI\",\"duration\":\"5 months\",\"teamSize\":\"2 developers, 1 data scientist\"},\"challenge\":[\"No centralized view of model performance across environments\",\"Difficult to compare model versions side-by-side\",\"Manual reporting taking hours each week\",\"Lack of alerting for model drift and degradation\"],\"solution\":[\"Created unified dashboard aggregating metrics from multiple sources\",\"Built interactive comparison tools with D3.js visualizations\",\"Automated weekly reports with customizable templates\",\"Implemented real-time alerting for anomaly detection\"],\"process\":[\"Requirements gathering: Mapped all metrics teams needed to track\",\"Data pipeline design: Built ETL processes for metric aggregation\",\"Visualization prototyping: Tested chart types for clarity\",\"API development: Created FastAPI endpoints for real-time data\",\"Frontend implementation: Built responsive React dashboard\",\"Integration testing: Validated data accuracy across sources\"],\"results\":[\"70% reduction in model debugging and analysis time\",\"3x faster deployment cycles for new models\",\"100% coverage of critical performance metrics\",\"Weekly reports automated, saving 8+ hours per team\"],\"technical\":[\"React with TypeScript for type-safe frontend\",\"D3.js and Recharts for interactive visualizations\",\"FastAPI backend with async endpoints\",\"TensorFlow Serving integration for model metrics\",\"InfluxDB for time-series metric storage\"]}},{\"id\":\"social-media-app\",\"title\":\"Social Media App\",\"subtitle\":\"Feature-Rich Social Platform\",\"description\":\"Feature-rich social platform with stories, live streaming, and advanced content recommendation algorithms. Includes real-time messaging, notification system, and content moderation tools.\",\"tags\":[\"React Native\",\"Firebase\",\"Redux\",\"ML Kit\",\"AI\"],\"image\":\"https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop\",\"live\":\"#\",\"github\":\"https://github.com/username/social-media-app\",\"caseStudy\":{\"overview\":{\"challenge\":\"Create an engaging social platform that stands out in a crowded market\",\"solution\":\"Built a native mobile app with AI-powered content recommendations\",\"impact\":\"Achieved 100K+ downloads with 4.8 star rating in first 3 months\",\"client\":\"Startup Ventures\",\"industry\":\"Social Media\",\"duration\":\"8 months\",\"teamSize\":\"4 developers, 2 designers, 1 PM\"},\"challenge\":[\"Needed to differentiate from established social platforms\",\"Real-time features required low-latency architecture\",\"Content moderation at scale was a major concern\",\"Cross-platform consistency between iOS and Android\"],\"solution\":[\"Developed unique story and live streaming features\",\"Implemented Firebase for real-time database and auth\",\"Built ML-powered content moderation system\",\"Used React Native for consistent cross-platform experience\"],\"process\":[\"Market research: Analyzed competitor features and gaps\",\"Feature definition: Identified unique value propositions\",\"UI/UX design: Created engaging, intuitive interfaces\",\"MVP development: Built core social features first\",\"ML integration: Added recommendation and moderation systems\",\"Beta launch: Soft launch to gather user feedback\",\"Iteration: Refined features based on analytics and feedback\",\"Public launch: Full marketing push with influencer partnerships\"],\"results\":[\"100K+ downloads in first 3 months\",\"4.8 star average rating on app stores\",\"45% daily active user rate (industry avg: 25%)\",\"99.5% harmful content caught by moderation system\"],\"technical\":[\"React Native with Expo for cross-platform development\",\"Firebase Realtime Database and Cloud Functions\",\"Redux Toolkit for state management\",\"ML Kit for on-device content analysis\",\"Agora SDK for live streaming functionality\"]}},{\"id\":\"figma-portfolio\",\"title\":\"Portfolio Design\",\"subtitle\":\"Figma to React Implementation\",\"description\":\"Modern portfolio website designed in Figma and implemented with pixel-perfect accuracy in React. Features smooth animations, responsive design, and optimized performance.\",\"tags\":[\"Figma\",\"Design\",\"React\",\"TypeScript\",\"Tailwind\"],\"image\":\"https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop\",\"live\":\"https://portfolio-demo.vercel.app\",\"github\":\"https://github.com/username/figma-portfolio\",\"caseStudy\":{\"overview\":{\"challenge\":\"Transform a complex Figma design into a fully functional website\",\"solution\":\"Implemented pixel-perfect React components with advanced animations\",\"impact\":\"Delivered a stunning portfolio that increased client inquiries by 60%\",\"client\":\"Creative Agency\",\"industry\":\"Web Design / Development\",\"duration\":\"3 months\",\"teamSize\":\"1 developer, 1 designer\"},\"challenge\":[\"Complex animations and micro-interactions in Figma\",\"Need for pixel-perfect implementation\",\"Responsive design across all breakpoints\",\"Performance optimization for smooth animations\"],\"solution\":[\"Used Framer Motion for complex animations\",\"Implemented design system with reusable components\",\"Created responsive breakpoints matching Figma designs\",\"Optimized images and assets for fast loading\"],\"process\":[\"Design analysis: Broke down Figma components into reusable elements\",\"Component architecture: Planned React component hierarchy\",\"Animation planning: Mapped all interactions and transitions\",\"Development: Built components incrementally with testing\",\"Performance optimization: Implemented lazy loading and code splitting\",\"Quality assurance: Cross-browser and device testing\"],\"results\":[\"60% increase in client inquiries\",\"Page load time under 2 seconds\",\"100% design fidelity achieved\",\"Smooth 60fps animations on all devices\"],\"technical\":[\"React 18 with TypeScript for type safety\",\"Framer Motion for advanced animations\",\"Tailwind CSS for utility-first styling\",\"Vite for fast development and building\",\"Figma API for design token management\"]}},{\"id\":\"ai-chatbot\",\"title\":\"AI Chatbot Assistant\",\"subtitle\":\"Intelligent Conversational AI\",\"description\":\"Advanced AI-powered chatbot with natural language processing, context awareness, and multi-language support. Integrates with multiple platforms and provides personalized responses.\",\"tags\":[\"AI\",\"Python\",\"TensorFlow\",\"NLP\",\"Machine Learning\",\"React\"],\"image\":\"https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=600&fit=crop\",\"live\":\"https://chatbot-demo.vercel.app\",\"github\":\"https://github.com/username/ai-chatbot\",\"caseStudy\":{\"overview\":{\"challenge\":\"Create an intelligent chatbot that understands context and provides helpful responses\",\"solution\":\"Built an NLP-powered chatbot with machine learning models\",\"impact\":\"Reduced customer support tickets by 45% and improved satisfaction scores\",\"client\":\"Tech Support Company\",\"industry\":\"Customer Service / AI\",\"duration\":\"6 months\",\"teamSize\":\"2 developers, 1 ML engineer\"},\"challenge\":[\"Understanding user intent and context\",\"Handling multiple languages and dialects\",\"Integrating with existing CRM systems\",\"Providing accurate and helpful responses\"],\"solution\":[\"Implemented advanced NLP models with BERT\",\"Created multi-language support pipeline\",\"Built RESTful APIs for CRM integration\",\"Trained custom models on domain-specific data\"],\"process\":[\"Data collection: Gathered and cleaned conversation data\",\"Model training: Fine-tuned BERT for specific domain\",\"Backend development: Built Python API with FastAPI\",\"Frontend implementation: Created React chat interface\",\"Integration: Connected with CRM and support systems\",\"Testing: Extensive testing with real user scenarios\"],\"results\":[\"45% reduction in customer support tickets\",\"85% user satisfaction with chatbot interactions\",\"Support for 12 languages\",\"24/7 availability with 99.9% uptime\"],\"technical\":[\"Python with TensorFlow and PyTorch\",\"BERT and GPT models for NLP\",\"FastAPI for backend services\",\"React with TypeScript for frontend\",\"Docker for containerization\"]}},{\"id\":\"dashboard-design\",\"title\":\"Analytics Dashboard\",\"subtitle\":\"Figma to Code Dashboard\",\"description\":\"Complex analytics dashboard designed in Figma and implemented with React. Features real-time data visualization, interactive charts, and responsive design.\",\"tags\":[\"Figma\",\"Design\",\"React\",\"D3.js\",\"TypeScript\",\"Charts\"],\"image\":\"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop\",\"live\":\"https://dashboard-demo.vercel.app\",\"github\":\"https://github.com/username/dashboard-design\",\"caseStudy\":{\"overview\":{\"challenge\":\"Convert a complex Figma dashboard design into a functional analytics platform\",\"solution\":\"Implemented interactive charts and real-time data visualization\",\"impact\":\"Improved data-driven decision making for client teams\",\"client\":\"Data Analytics Company\",\"industry\":\"Analytics / Business Intelligence\",\"duration\":\"4 months\",\"teamSize\":\"2 developers, 1 designer\"},\"challenge\":[\"Complex data visualization requirements\",\"Real-time data updates and streaming\",\"Responsive design for mobile and desktop\",\"Performance optimization for large datasets\"],\"solution\":[\"Used D3.js for custom chart implementations\",\"Implemented WebSocket for real-time updates\",\"Created responsive grid system\",\"Optimized data processing and rendering\"],\"process\":[\"Design breakdown: Analyzed Figma components and interactions\",\"Data architecture: Planned efficient data flow\",\"Chart development: Built custom D3.js visualizations\",\"Real-time integration: Implemented WebSocket connections\",\"Performance optimization: Implemented virtual scrolling\",\"Testing: Validated accuracy and performance\"],\"results\":[\"40% faster data analysis for users\",\"Real-time insights with sub-second updates\",\"Mobile-friendly responsive design\",\"Scalable to handle millions of data points\"],\"technical\":[\"React with TypeScript\",\"D3.js for custom visualizations\",\"WebSocket for real-time data\",\"Node.js backend with Socket.io\",\"PostgreSQL for data storage\"]}},{\"id\":\"ml-prediction-tool\",\"title\":\"ML Prediction Tool\",\"subtitle\":\"Machine Learning Prediction Platform\",\"description\":\"Machine learning platform for predictive analytics with model training, evaluation, and deployment. Features automated ML pipelines and comprehensive model monitoring.\",\"tags\":[\"AI\",\"Machine Learning\",\"Python\",\"Scikit-learn\",\"TensorFlow\",\"ML\"],\"image\":\"https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop\",\"live\":\"https://ml-platform-demo.vercel.app\",\"github\":\"https://github.com/username/ml-prediction-tool\",\"caseStudy\":{\"overview\":{\"challenge\":\"Build a comprehensive ML platform for non-technical users\",\"solution\":\"Created an intuitive interface for model training and deployment\",\"impact\":\"Democratized ML access for business users\",\"client\":\"Enterprise Client\",\"industry\":\"Machine Learning / Enterprise Software\",\"duration\":\"7 months\",\"teamSize\":\"3 developers, 2 data scientists\"},\"challenge\":[\"Making ML accessible to non-technical users\",\"Automating complex ML workflows\",\"Ensuring model accuracy and reliability\",\"Scalable infrastructure for model serving\"],\"solution\":[\"Built no-code ML pipeline builder\",\"Implemented automated feature engineering\",\"Created comprehensive model validation\",\"Deployed scalable model serving infrastructure\"],\"process\":[\"User research: Understood business user needs\",\"Platform architecture: Designed scalable ML infrastructure\",\"UI/UX design: Created intuitive workflow interfaces\",\"ML automation: Built automated pipeline system\",\"Model serving: Implemented production deployment\",\"Testing: Extensive validation and user testing\"],\"results\":[\"80% reduction in ML project timeline\",\"Non-technical users can build models\",\"95% model accuracy maintained\",\"Scaled to 1000+ concurrent users\"],\"technical\":[\"Python with Scikit-learn and TensorFlow\",\"FastAPI for model serving APIs\",\"React for frontend interface\",\"Kubernetes for orchestration\",\"MLflow for experiment tracking\"]}}]"));}),
"[project]/Documents/Vercel/aura-portfolio/src/lib/project-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$src$2f$data$2f$projects$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/src/data/projects.json (json)");
;
// Convert the array format to an object format with IDs as keys
const projectData = {};
__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$src$2f$data$2f$projects$2e$json__$28$json$29$__["default"].forEach((project)=>{
    projectData[project.id] = {
        ...project,
        // Add additional properties that the component expects
        link: project.live || '#',
        client: project.caseStudy?.overview?.client || 'Client',
        year: '2024',
        role: 'Full Stack Developer',
        category: project.id.includes('figma') ? 'figma-converters' : 'live-projects',
        clientType: project.caseStudy?.overview?.industry?.toLowerCase() === 'individual' || !project.caseStudy?.overview?.industry ? 'individual' : 'organization',
        about: project.description ? [
            project.description
        ] : [],
        clientInfo: project.caseStudy ? [
            `Our work with ${project.caseStudy.overview.client} in the ${project.caseStudy.overview.industry} industry.`,
            `The project spanned ${project.caseStudy.overview.duration} with a team of ${project.caseStudy.overview.teamSize}.`
        ] : [],
        challenges: project.caseStudy?.challenge || [],
        results: project.caseStudy?.results || [],
        businessImpact: project.caseStudy?.results || [],
        logo: project.logo || null,
        resultScreenshots: project.resultScreenshots || [
            `<img src="${project.image}" alt="${project.title} Screenshot" class="w-full h-full object-cover rounded-lg" />`
        ]
    };
});
const __TURBOPACK__default__export__ = projectData;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectDetailPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$src$2f$lib$2f$project$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/src/lib/project-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
// Component that uses search params
function ProjectDetailContent() {
    _s();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [project, setProject] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [moreProjects, setMoreProjects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const projectId = searchParams.get('id');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProjectDetailContent.useEffect": ()=>{
            if (!projectId || !__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$src$2f$lib$2f$project$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"][projectId]) {
                router.push('/');
                return;
            }
            const currentProject = __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$src$2f$lib$2f$project$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"][projectId];
            setProject(currentProject);
            // Update page title
            document.title = `${currentProject.title} - Portfolio`;
            // Load more projects
            const otherProjects = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$src$2f$lib$2f$project$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]).filter({
                "ProjectDetailContent.useEffect.otherProjects": (id)=>id !== projectId
            }["ProjectDetailContent.useEffect.otherProjects"]);
            const selectedProjects = otherProjects.sort({
                "ProjectDetailContent.useEffect.selectedProjects": ()=>Math.random() - 0.5
            }["ProjectDetailContent.useEffect.selectedProjects"]).slice(0, 3);
            setMoreProjects(selectedProjects);
        }
    }["ProjectDetailContent.useEffect"], [
        projectId,
        router
    ]);
    if (!project) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: "Loading..."
    }, void 0, false, {
        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
        lineNumber: 34,
        columnNumber: 26
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background p-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/",
                className: "inline-flex items-center text-primary mb-8 hover:underline",
                children: "← Back to Home"
            }, void 0, false, {
                fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                lineNumber: 38,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-4xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-4xl font-bold mb-4",
                        children: project.title
                    }, void 0, false, {
                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                        lineNumber: 42,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xl text-muted-foreground mb-8",
                        children: project.description
                    }, void 0, false, {
                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                        lineNumber: 43,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: project.image,
                        alt: project.title,
                        className: "w-full rounded-2xl mb-8 border"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                        lineNumber: 44,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid md:grid-cols-2 gap-8 mb-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass-card p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-bold mb-2",
                                        children: "Challenge"
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                        lineNumber: 48,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-muted-foreground",
                                        children: project.caseStudy?.overview?.challenge
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                        lineNumber: 49,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                lineNumber: 47,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass-card p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-bold mb-2",
                                        children: "Solution"
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                        lineNumber: 52,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-muted-foreground",
                                        children: project.caseStudy?.overview?.solution
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                        lineNumber: 53,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                lineNumber: 51,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                        lineNumber: 46,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-bold mb-4",
                                children: "About the Project"
                            }, void 0, false, {
                                fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                lineNumber: 58,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: project.about.map((para, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-muted-foreground",
                                        children: para
                                    }, i, false, {
                                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                        lineNumber: 61,
                                        columnNumber: 29
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                                lineNumber: 59,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                        lineNumber: 57,
                        columnNumber: 17
                    }, this),
                    project.link !== '#' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: project.link,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-full font-bold hover:opacity-90",
                        children: "Visit Live Site"
                    }, void 0, false, {
                        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                        lineNumber: 67,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
                lineNumber: 41,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
        lineNumber: 37,
        columnNumber: 9
    }, this);
}
_s(ProjectDetailContent, "FkVHwmjFSfzfEIdkWNHjH7UKh9I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ProjectDetailContent;
function ProjectDetailPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: "Loading..."
        }, void 0, false, {
            fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
            lineNumber: 78,
            columnNumber: 29
        }, void 0),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProjectDetailContent, {}, void 0, false, {
            fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
            lineNumber: 79,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/Documents/Vercel/aura-portfolio/src/app/project-detail/page.tsx",
        lineNumber: 78,
        columnNumber: 9
    }, this);
}
_c1 = ProjectDetailPage;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProjectDetailContent");
__turbopack_context__.k.register(_c1, "ProjectDetailPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/router/utils/querystring.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    assign: null,
    searchParamsToUrlQuery: null,
    urlQueryToSearchParams: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    assign: function() {
        return assign;
    },
    searchParamsToUrlQuery: function() {
        return searchParamsToUrlQuery;
    },
    urlQueryToSearchParams: function() {
        return urlQueryToSearchParams;
    }
});
function searchParamsToUrlQuery(searchParams) {
    const query = {};
    for (const [key, value] of searchParams.entries()){
        const existing = query[key];
        if (typeof existing === 'undefined') {
            query[key] = value;
        } else if (Array.isArray(existing)) {
            existing.push(value);
        } else {
            query[key] = [
                existing,
                value
            ];
        }
    }
    return query;
}
function stringifyUrlQueryParam(param) {
    if (typeof param === 'string') {
        return param;
    }
    if (typeof param === 'number' && !isNaN(param) || typeof param === 'boolean') {
        return String(param);
    } else {
        return '';
    }
}
function urlQueryToSearchParams(query) {
    const searchParams = new URLSearchParams();
    for (const [key, value] of Object.entries(query)){
        if (Array.isArray(value)) {
            for (const item of value){
                searchParams.append(key, stringifyUrlQueryParam(item));
            }
        } else {
            searchParams.set(key, stringifyUrlQueryParam(value));
        }
    }
    return searchParams;
}
function assign(target, ...searchParamsList) {
    for (const searchParams of searchParamsList){
        for (const key of searchParams.keys()){
            target.delete(key);
        }
        for (const [key, value] of searchParams.entries()){
            target.append(key, value);
        }
    }
    return target;
} //# sourceMappingURL=querystring.js.map
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
// Format function modified from nodejs
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    formatUrl: null,
    formatWithValidation: null,
    urlObjectKeys: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    formatUrl: function() {
        return formatUrl;
    },
    formatWithValidation: function() {
        return formatWithValidation;
    },
    urlObjectKeys: function() {
        return urlObjectKeys;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _querystring = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/router/utils/querystring.js [app-client] (ecmascript)"));
const slashedProtocols = /https?|ftp|gopher|file/;
function formatUrl(urlObj) {
    let { auth, hostname } = urlObj;
    let protocol = urlObj.protocol || '';
    let pathname = urlObj.pathname || '';
    let hash = urlObj.hash || '';
    let query = urlObj.query || '';
    let host = false;
    auth = auth ? encodeURIComponent(auth).replace(/%3A/i, ':') + '@' : '';
    if (urlObj.host) {
        host = auth + urlObj.host;
    } else if (hostname) {
        host = auth + (~hostname.indexOf(':') ? `[${hostname}]` : hostname);
        if (urlObj.port) {
            host += ':' + urlObj.port;
        }
    }
    if (query && typeof query === 'object') {
        query = String(_querystring.urlQueryToSearchParams(query));
    }
    let search = urlObj.search || query && `?${query}` || '';
    if (protocol && !protocol.endsWith(':')) protocol += ':';
    if (urlObj.slashes || (!protocol || slashedProtocols.test(protocol)) && host !== false) {
        host = '//' + (host || '');
        if (pathname && pathname[0] !== '/') pathname = '/' + pathname;
    } else if (!host) {
        host = '';
    }
    if (hash && hash[0] !== '#') hash = '#' + hash;
    if (search && search[0] !== '?') search = '?' + search;
    pathname = pathname.replace(/[?#]/g, encodeURIComponent);
    search = search.replace('#', '%23');
    return `${protocol}${host}${pathname}${search}${hash}`;
}
const urlObjectKeys = [
    'auth',
    'hash',
    'host',
    'hostname',
    'href',
    'path',
    'pathname',
    'port',
    'protocol',
    'query',
    'search',
    'slashes'
];
function formatWithValidation(url) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (url !== null && typeof url === 'object') {
            Object.keys(url).forEach((key)=>{
                if (!urlObjectKeys.includes(key)) {
                    console.warn(`Unknown key passed via urlObject into url.format: ${key}`);
                }
            });
        }
    }
    return formatUrl(url);
} //# sourceMappingURL=format-url.js.map
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useMergedRef", {
    enumerable: true,
    get: function() {
        return useMergedRef;
    }
});
const _react = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
function useMergedRef(refA, refB) {
    const cleanupA = (0, _react.useRef)(null);
    const cleanupB = (0, _react.useRef)(null);
    // NOTE: In theory, we could skip the wrapping if only one of the refs is non-null.
    // (this happens often if the user doesn't pass a ref to Link/Form/Image)
    // But this can cause us to leak a cleanup-ref into user code (previously via `<Link legacyBehavior>`),
    // and the user might pass that ref into ref-merging library that doesn't support cleanup refs
    // (because it hasn't been updated for React 19)
    // which can then cause things to blow up, because a cleanup-returning ref gets called with `null`.
    // So in practice, it's safer to be defensive and always wrap the ref, even on React 19.
    return (0, _react.useCallback)((current)=>{
        if (current === null) {
            const cleanupFnA = cleanupA.current;
            if (cleanupFnA) {
                cleanupA.current = null;
                cleanupFnA();
            }
            const cleanupFnB = cleanupB.current;
            if (cleanupFnB) {
                cleanupB.current = null;
                cleanupFnB();
            }
        } else {
            if (refA) {
                cleanupA.current = applyRef(refA, current);
            }
            if (refB) {
                cleanupB.current = applyRef(refB, current);
            }
        }
    }, [
        refA,
        refB
    ]);
}
function applyRef(refA, current) {
    if (typeof refA === 'function') {
        const cleanup = refA(current);
        if (typeof cleanup === 'function') {
            return cleanup;
        } else {
            return ()=>refA(null);
        }
    } else {
        refA.current = current;
        return ()=>{
            refA.current = null;
        };
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
} //# sourceMappingURL=use-merged-ref.js.map
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    DecodeError: null,
    MiddlewareNotFoundError: null,
    MissingStaticPage: null,
    NormalizeError: null,
    PageNotFoundError: null,
    SP: null,
    ST: null,
    WEB_VITALS: null,
    execOnce: null,
    getDisplayName: null,
    getLocationOrigin: null,
    getURL: null,
    isAbsoluteUrl: null,
    isResSent: null,
    loadGetInitialProps: null,
    normalizeRepeatedSlashes: null,
    stringifyError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DecodeError: function() {
        return DecodeError;
    },
    MiddlewareNotFoundError: function() {
        return MiddlewareNotFoundError;
    },
    MissingStaticPage: function() {
        return MissingStaticPage;
    },
    NormalizeError: function() {
        return NormalizeError;
    },
    PageNotFoundError: function() {
        return PageNotFoundError;
    },
    SP: function() {
        return SP;
    },
    ST: function() {
        return ST;
    },
    WEB_VITALS: function() {
        return WEB_VITALS;
    },
    execOnce: function() {
        return execOnce;
    },
    getDisplayName: function() {
        return getDisplayName;
    },
    getLocationOrigin: function() {
        return getLocationOrigin;
    },
    getURL: function() {
        return getURL;
    },
    isAbsoluteUrl: function() {
        return isAbsoluteUrl;
    },
    isResSent: function() {
        return isResSent;
    },
    loadGetInitialProps: function() {
        return loadGetInitialProps;
    },
    normalizeRepeatedSlashes: function() {
        return normalizeRepeatedSlashes;
    },
    stringifyError: function() {
        return stringifyError;
    }
});
const WEB_VITALS = [
    'CLS',
    'FCP',
    'FID',
    'INP',
    'LCP',
    'TTFB'
];
function execOnce(fn) {
    let used = false;
    let result;
    return (...args)=>{
        if (!used) {
            used = true;
            result = fn(...args);
        }
        return result;
    };
}
// Scheme: https://tools.ietf.org/html/rfc3986#section-3.1
// Absolute URL: https://tools.ietf.org/html/rfc3986#section-4.3
const ABSOLUTE_URL_REGEX = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
const isAbsoluteUrl = (url)=>ABSOLUTE_URL_REGEX.test(url);
function getLocationOrigin() {
    const { protocol, hostname, port } = window.location;
    return `${protocol}//${hostname}${port ? ':' + port : ''}`;
}
function getURL() {
    const { href } = window.location;
    const origin = getLocationOrigin();
    return href.substring(origin.length);
}
function getDisplayName(Component) {
    return typeof Component === 'string' ? Component : Component.displayName || Component.name || 'Unknown';
}
function isResSent(res) {
    return res.finished || res.headersSent;
}
function normalizeRepeatedSlashes(url) {
    const urlParts = url.split('?');
    const urlNoQuery = urlParts[0];
    return urlNoQuery // first we replace any non-encoded backslashes with forward
    // then normalize repeated forward slashes
    .replace(/\\/g, '/').replace(/\/\/+/g, '/') + (urlParts[1] ? `?${urlParts.slice(1).join('?')}` : '');
}
async function loadGetInitialProps(App, ctx) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (App.prototype?.getInitialProps) {
            const message = `"${getDisplayName(App)}.getInitialProps()" is defined as an instance method - visit https://nextjs.org/docs/messages/get-initial-props-as-an-instance-method for more information.`;
            throw Object.defineProperty(new Error(message), "__NEXT_ERROR_CODE", {
                value: "E394",
                enumerable: false,
                configurable: true
            });
        }
    }
    // when called from _app `ctx` is nested in `ctx`
    const res = ctx.res || ctx.ctx && ctx.ctx.res;
    if (!App.getInitialProps) {
        if (ctx.ctx && ctx.Component) {
            // @ts-ignore pageProps default
            return {
                pageProps: await loadGetInitialProps(ctx.Component, ctx.ctx)
            };
        }
        return {};
    }
    const props = await App.getInitialProps(ctx);
    if (res && isResSent(res)) {
        return props;
    }
    if (!props) {
        const message = `"${getDisplayName(App)}.getInitialProps()" should resolve to an object. But found "${props}" instead.`;
        throw Object.defineProperty(new Error(message), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: false,
            configurable: true
        });
    }
    if ("TURBOPACK compile-time truthy", 1) {
        if (Object.keys(props).length === 0 && !ctx.ctx) {
            console.warn(`${getDisplayName(App)} returned an empty object from \`getInitialProps\`. This de-optimizes and prevents automatic static optimization. https://nextjs.org/docs/messages/empty-object-getInitialProps`);
        }
    }
    return props;
}
const SP = typeof performance !== 'undefined';
const ST = SP && [
    'mark',
    'measure',
    'getEntriesByName'
].every((method)=>typeof performance[method] === 'function');
class DecodeError extends Error {
}
class NormalizeError extends Error {
}
class PageNotFoundError extends Error {
    constructor(page){
        super();
        this.code = 'ENOENT';
        this.name = 'PageNotFoundError';
        this.message = `Cannot find module for page: ${page}`;
    }
}
class MissingStaticPage extends Error {
    constructor(page, message){
        super();
        this.message = `Failed to load static file for page: ${page} ${message}`;
    }
}
class MiddlewareNotFoundError extends Error {
    constructor(){
        super();
        this.code = 'ENOENT';
        this.message = `Cannot find the middleware module`;
    }
}
function stringifyError(error) {
    return JSON.stringify({
        message: error.message,
        stack: error.stack
    });
} //# sourceMappingURL=utils.js.map
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "isLocalURL", {
    enumerable: true,
    get: function() {
        return isLocalURL;
    }
});
const _utils = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _hasbasepath = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/has-base-path.js [app-client] (ecmascript)");
function isLocalURL(url) {
    // prevent a hydration mismatch on href for url with anchor refs
    if (!(0, _utils.isAbsoluteUrl)(url)) return true;
    try {
        // absolute urls can be local if they are on the same origin
        const locationOrigin = (0, _utils.getLocationOrigin)();
        const resolved = new URL(url, locationOrigin);
        return resolved.origin === locationOrigin && (0, _hasbasepath.hasBasePath)(resolved.pathname);
    } catch (_) {
        return false;
    }
} //# sourceMappingURL=is-local-url.js.map
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "errorOnce", {
    enumerable: true,
    get: function() {
        return errorOnce;
    }
});
let errorOnce = (_)=>{};
if ("TURBOPACK compile-time truthy", 1) {
    const errors = new Set();
    errorOnce = (msg)=>{
        if (!errors.has(msg)) {
            console.error(msg);
        }
        errors.add(msg);
    };
} //# sourceMappingURL=error-once.js.map
}),
"[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$Vercel$2f$aura$2d$portfolio$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use client';
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    default: null,
    useLinkStatus: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    /**
 * A React component that extends the HTML `<a>` element to provide
 * [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#2-prefetching)
 * and client-side navigation. This is the primary way to navigate between routes in Next.js.
 *
 * @remarks
 * - Prefetching is only enabled in production.
 *
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */ default: function() {
        return LinkComponent;
    },
    useLinkStatus: function() {
        return useLinkStatus;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _formaturl = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _usemergedref = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)");
const _utils = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _addbasepath = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/add-base-path.js [app-client] (ecmascript)");
const _warnonce = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
const _links = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/components/links.js [app-client] (ecmascript)");
const _islocalurl = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)");
const _types = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/components/segment-cache/types.js [app-client] (ecmascript)");
const _erroronce = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)");
function isModifiedEvent(event) {
    const eventTarget = event.currentTarget;
    const target = eventTarget.getAttribute('target');
    return target && target !== '_self' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || // triggers resource download
    event.nativeEvent && event.nativeEvent.which === 2;
}
function linkClicked(e, href, as, linkInstanceRef, replace, scroll, onNavigate) {
    if (typeof window !== 'undefined') {
        const { nodeName } = e.currentTarget;
        // anchors inside an svg have a lowercase nodeName
        const isAnchorNodeName = nodeName.toUpperCase() === 'A';
        if (isAnchorNodeName && isModifiedEvent(e) || e.currentTarget.hasAttribute('download')) {
            // ignore click for browser’s default behavior
            return;
        }
        if (!(0, _islocalurl.isLocalURL)(href)) {
            if (replace) {
                // browser default behavior does not replace the history state
                // so we need to do it manually
                e.preventDefault();
                location.replace(href);
            }
            // ignore click for browser’s default behavior
            return;
        }
        e.preventDefault();
        if (onNavigate) {
            let isDefaultPrevented = false;
            onNavigate({
                preventDefault: ()=>{
                    isDefaultPrevented = true;
                }
            });
            if (isDefaultPrevented) {
                return;
            }
        }
        const { dispatchNavigateAction } = __turbopack_context__.r("[project]/Documents/Vercel/aura-portfolio/node_modules/next/dist/client/components/app-router-instance.js [app-client] (ecmascript)");
        _react.default.startTransition(()=>{
            dispatchNavigateAction(as || href, replace ? 'replace' : 'push', scroll ?? true, linkInstanceRef.current);
        });
    }
}
function formatStringOrUrl(urlObjOrString) {
    if (typeof urlObjOrString === 'string') {
        return urlObjOrString;
    }
    return (0, _formaturl.formatUrl)(urlObjOrString);
}
function LinkComponent(props) {
    const [linkStatus, setOptimisticLinkStatus] = (0, _react.useOptimistic)(_links.IDLE_LINK_STATUS);
    let children;
    const linkInstanceRef = (0, _react.useRef)(null);
    const { href: hrefProp, as: asProp, children: childrenProp, prefetch: prefetchProp = null, passHref, replace, shallow, scroll, onClick, onMouseEnter: onMouseEnterProp, onTouchStart: onTouchStartProp, legacyBehavior = false, onNavigate, ref: forwardedRef, unstable_dynamicOnHover, ...restProps } = props;
    children = childrenProp;
    if (legacyBehavior && (typeof children === 'string' || typeof children === 'number')) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            children: children
        });
    }
    const router = _react.default.useContext(_approutercontextsharedruntime.AppRouterContext);
    const prefetchEnabled = prefetchProp !== false;
    const fetchStrategy = prefetchProp !== false ? getFetchStrategyFromPrefetchProp(prefetchProp) : _types.FetchStrategy.PPR;
    if ("TURBOPACK compile-time truthy", 1) {
        function createPropError(args) {
            return Object.defineProperty(new Error(`Failed prop type: The prop \`${args.key}\` expects a ${args.expected} in \`<Link>\`, but got \`${args.actual}\` instead.` + (typeof window !== 'undefined' ? "\nOpen your browser's console to view the Component stack trace." : '')), "__NEXT_ERROR_CODE", {
                value: "E319",
                enumerable: false,
                configurable: true
            });
        }
        // TypeScript trick for type-guarding:
        const requiredPropsGuard = {
            href: true
        };
        const requiredProps = Object.keys(requiredPropsGuard);
        requiredProps.forEach((key)=>{
            if (key === 'href') {
                if (props[key] == null || typeof props[key] !== 'string' && typeof props[key] !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: props[key] === null ? 'null' : typeof props[key]
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
        // TypeScript trick for type-guarding:
        const optionalPropsGuard = {
            as: true,
            replace: true,
            scroll: true,
            shallow: true,
            passHref: true,
            prefetch: true,
            unstable_dynamicOnHover: true,
            onClick: true,
            onMouseEnter: true,
            onTouchStart: true,
            legacyBehavior: true,
            onNavigate: true
        };
        const optionalProps = Object.keys(optionalPropsGuard);
        optionalProps.forEach((key)=>{
            const valType = typeof props[key];
            if (key === 'as') {
                if (props[key] && valType !== 'string' && valType !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: valType
                    });
                }
            } else if (key === 'onClick' || key === 'onMouseEnter' || key === 'onTouchStart' || key === 'onNavigate') {
                if (props[key] && valType !== 'function') {
                    throw createPropError({
                        key,
                        expected: '`function`',
                        actual: valType
                    });
                }
            } else if (key === 'replace' || key === 'scroll' || key === 'shallow' || key === 'passHref' || key === 'legacyBehavior' || key === 'unstable_dynamicOnHover') {
                if (props[key] != null && valType !== 'boolean') {
                    throw createPropError({
                        key,
                        expected: '`boolean`',
                        actual: valType
                    });
                }
            } else if (key === 'prefetch') {
                if (props[key] != null && valType !== 'boolean' && props[key] !== 'auto') {
                    throw createPropError({
                        key,
                        expected: '`boolean | "auto"`',
                        actual: valType
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
    }
    if ("TURBOPACK compile-time truthy", 1) {
        if (props.locale) {
            (0, _warnonce.warnOnce)('The `locale` prop is not supported in `next/link` while using the `app` router. Read more about app router internalization: https://nextjs.org/docs/app/building-your-application/routing/internationalization');
        }
        if (!asProp) {
            let href;
            if (typeof hrefProp === 'string') {
                href = hrefProp;
            } else if (typeof hrefProp === 'object' && typeof hrefProp.pathname === 'string') {
                href = hrefProp.pathname;
            }
            if (href) {
                const hasDynamicSegment = href.split('/').some((segment)=>segment.startsWith('[') && segment.endsWith(']'));
                if (hasDynamicSegment) {
                    throw Object.defineProperty(new Error(`Dynamic href \`${href}\` found in <Link> while using the \`/app\` router, this is not supported. Read more: https://nextjs.org/docs/messages/app-dir-dynamic-href`), "__NEXT_ERROR_CODE", {
                        value: "E267",
                        enumerable: false,
                        configurable: true
                    });
                }
            }
        }
    }
    const { href, as } = _react.default.useMemo({
        "LinkComponent.useMemo": ()=>{
            const resolvedHref = formatStringOrUrl(hrefProp);
            return {
                href: resolvedHref,
                as: asProp ? formatStringOrUrl(asProp) : resolvedHref
            };
        }
    }["LinkComponent.useMemo"], [
        hrefProp,
        asProp
    ]);
    // This will return the first child, if multiple are provided it will throw an error
    let child;
    if (legacyBehavior) {
        if (children?.$$typeof === Symbol.for('react.lazy')) {
            throw Object.defineProperty(new Error(`\`<Link legacyBehavior>\` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's \`<a>\` tag.`), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: false,
                configurable: true
            });
        }
        if ("TURBOPACK compile-time truthy", 1) {
            if (onClick) {
                console.warn(`"onClick" was passed to <Link> with \`href\` of \`${hrefProp}\` but "legacyBehavior" was set. The legacy behavior requires onClick be set on the child of next/link`);
            }
            if (onMouseEnterProp) {
                console.warn(`"onMouseEnter" was passed to <Link> with \`href\` of \`${hrefProp}\` but "legacyBehavior" was set. The legacy behavior requires onMouseEnter be set on the child of next/link`);
            }
            try {
                child = _react.default.Children.only(children);
            } catch (err) {
                if (!children) {
                    throw Object.defineProperty(new Error(`No children were passed to <Link> with \`href\` of \`${hrefProp}\` but one child is required https://nextjs.org/docs/messages/link-no-children`), "__NEXT_ERROR_CODE", {
                        value: "E320",
                        enumerable: false,
                        configurable: true
                    });
                }
                throw Object.defineProperty(new Error(`Multiple children were passed to <Link> with \`href\` of \`${hrefProp}\` but only one child is supported https://nextjs.org/docs/messages/link-multiple-children` + (typeof window !== 'undefined' ? " \nOpen your browser's console to view the Component stack trace." : '')), "__NEXT_ERROR_CODE", {
                    value: "E266",
                    enumerable: false,
                    configurable: true
                });
            }
        } else //TURBOPACK unreachable
        ;
    } else {
        if ("TURBOPACK compile-time truthy", 1) {
            if (children?.type === 'a') {
                throw Object.defineProperty(new Error('Invalid <Link> with <a> child. Please remove <a> or use <Link legacyBehavior>.\nLearn more: https://nextjs.org/docs/messages/invalid-new-link-with-extra-anchor'), "__NEXT_ERROR_CODE", {
                    value: "E209",
                    enumerable: false,
                    configurable: true
                });
            }
        }
    }
    const childRef = legacyBehavior ? child && typeof child === 'object' && child.ref : forwardedRef;
    // Use a callback ref to attach an IntersectionObserver to the anchor tag on
    // mount. In the future we will also use this to keep track of all the
    // currently mounted <Link> instances, e.g. so we can re-prefetch them after
    // a revalidation or refresh.
    const observeLinkVisibilityOnMount = _react.default.useCallback({
        "LinkComponent.useCallback[observeLinkVisibilityOnMount]": (element)=>{
            if (router !== null) {
                linkInstanceRef.current = (0, _links.mountLinkInstance)(element, href, router, fetchStrategy, prefetchEnabled, setOptimisticLinkStatus);
            }
            return ({
                "LinkComponent.useCallback[observeLinkVisibilityOnMount]": ()=>{
                    if (linkInstanceRef.current) {
                        (0, _links.unmountLinkForCurrentNavigation)(linkInstanceRef.current);
                        linkInstanceRef.current = null;
                    }
                    (0, _links.unmountPrefetchableInstance)(element);
                }
            })["LinkComponent.useCallback[observeLinkVisibilityOnMount]"];
        }
    }["LinkComponent.useCallback[observeLinkVisibilityOnMount]"], [
        prefetchEnabled,
        href,
        router,
        fetchStrategy,
        setOptimisticLinkStatus
    ]);
    const mergedRef = (0, _usemergedref.useMergedRef)(observeLinkVisibilityOnMount, childRef);
    const childProps = {
        ref: mergedRef,
        onClick (e) {
            if ("TURBOPACK compile-time truthy", 1) {
                if (!e) {
                    throw Object.defineProperty(new Error(`Component rendered inside next/link has to pass click event to "onClick" prop.`), "__NEXT_ERROR_CODE", {
                        value: "E312",
                        enumerable: false,
                        configurable: true
                    });
                }
            }
            if (!legacyBehavior && typeof onClick === 'function') {
                onClick(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onClick === 'function') {
                child.props.onClick(e);
            }
            if (!router) {
                return;
            }
            if (e.defaultPrevented) {
                return;
            }
            linkClicked(e, href, as, linkInstanceRef, replace, scroll, onNavigate);
        },
        onMouseEnter (e) {
            if (!legacyBehavior && typeof onMouseEnterProp === 'function') {
                onMouseEnterProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onMouseEnter === 'function') {
                child.props.onMouseEnter(e);
            }
            if (!router) {
                return;
            }
            if ("TURBOPACK compile-time truthy", 1) {
                return;
            }
            //TURBOPACK unreachable
            ;
            const upgradeToDynamicPrefetch = undefined;
        },
        onTouchStart: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : function onTouchStart(e) {
            if (!legacyBehavior && typeof onTouchStartProp === 'function') {
                onTouchStartProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onTouchStart === 'function') {
                child.props.onTouchStart(e);
            }
            if (!router) {
                return;
            }
            if (!prefetchEnabled) {
                return;
            }
            const upgradeToDynamicPrefetch = unstable_dynamicOnHover === true;
            (0, _links.onNavigationIntent)(e.currentTarget, upgradeToDynamicPrefetch);
        }
    };
    // If the url is absolute, we can bypass the logic to prepend the basePath.
    if ((0, _utils.isAbsoluteUrl)(as)) {
        childProps.href = as;
    } else if (!legacyBehavior || passHref || child.type === 'a' && !('href' in child.props)) {
        childProps.href = (0, _addbasepath.addBasePath)(as);
    }
    let link;
    if (legacyBehavior) {
        if ("TURBOPACK compile-time truthy", 1) {
            (0, _erroronce.errorOnce)('`legacyBehavior` is deprecated and will be removed in a future ' + 'release. A codemod is available to upgrade your components:\n\n' + 'npx @next/codemod@latest new-link .\n\n' + 'Learn more: https://nextjs.org/docs/app/building-your-application/upgrading/codemods#remove-a-tags-from-link-components');
        }
        link = /*#__PURE__*/ _react.default.cloneElement(child, childProps);
    } else {
        link = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            ...restProps,
            ...childProps,
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(LinkStatusContext.Provider, {
        value: linkStatus,
        children: link
    });
}
const LinkStatusContext = /*#__PURE__*/ (0, _react.createContext)(_links.IDLE_LINK_STATUS);
const useLinkStatus = ()=>{
    return (0, _react.useContext)(LinkStatusContext);
};
function getFetchStrategyFromPrefetchProp(prefetchProp) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        return prefetchProp === null || prefetchProp === 'auto' ? _types.FetchStrategy.PPR : // (although invalid values should've been filtered out by prop validation in dev)
        _types.FetchStrategy.Full;
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
} //# sourceMappingURL=link.js.map
}),
]);

//# sourceMappingURL=Documents_Vercel_aura-portfolio_21d5d164._.js.map