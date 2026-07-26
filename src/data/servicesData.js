import webDevImg from "../assets/web_development.png";
import appDevImg from "../assets/app_development.png";
import uiUxImg from "../assets/ui_ux_design.png";
import aiDataImg from "../assets/ai_data_solutions.png";

export const servicesData = [
  {
    id: "web-development",
    title: "Web Development",
    shortDesc: "We develop fast, perfectly responsive, and SEO-optimized websites built with the best development practices.",
    para: "Transform your business with high-performance web solutions.",
    description: "We craft blazing-fast, pixel-perfect websites and web applications that drive real business results. From responsive corporate sites to complex SaaS platforms, our team leverages cutting-edge frameworks and modern architecture patterns to deliver scalable, secure, and beautifully designed web experiences that convert visitors into customers.",
    tags: ["React", "Next.js", "Performance"],
    icon: "🌐",
    img: webDevImg,
    features: [
      "Custom responsive website design & development",
      "Responsive website development for all devices",
      "API development and third-party integrations",
      "CMS development (WordPress, Headless CMS)",
      "Custom web application development",
      "Third-party integrations & API connections"
    ],
    benefits: [
      "Lightning-fast page load speeds under 2 seconds",
      "SEO-optimized architecture for maximum visibility",
      "Scalable infrastructure that grows with your business",
      "Cross-browser and cross-device compatibility"
    ],
    tools: ["React", "Next.js", "Node.js", "TypeScript", "MongoDB", "PostgreSQL", "AWS", "Vercel"]
  },
  {
    id: "app-development",
    title: "App Development",
    shortDesc: "We develop fast, high-performance mobile apps focused on usability, engagement, and delivering value to your customers.",
    para: "Building scalable, high-performance mobile apps for you.",
    description: "We build high-performance native and cross-platform mobile applications that users love. From concept to launch, our mobile development team creates intuitive, feature-rich apps with seamless user experiences, robust backend architectures, and modern design patterns that keep users engaged and drive measurable business growth.",
    tags: ["React Native", "Flutter", "iOS/Android"],
    icon: "📱",
    img: appDevImg,
    features: [
      "Android app development (Kotlin, Java)",
      "iOS app development (Swift, SwiftUI)",
      "Cross-platform app development (React Native, Flutter)",
      "Custom mobile app UI/UX design",
      "App Store Optimization (ASO)",
      "Third-party API & SDK integrations"
    ],
    benefits: [
      "Native performance across iOS and Android platforms",
      "Intuitive user interfaces that drive engagement",
      "Secure data handling with enterprise-grade encryption",
      "Seamless offline capabilities and push notifications"
    ],
    tools: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Expo", "Xcode", "Android Studio"]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc: "We create stunning UI designs, branding identities, and user experiences built to maximize user satisfaction and engagement.",
    para: "Enhance user experience with expert design services.",
    description: "We design intuitive, visually stunning user interfaces and seamless user experiences that captivate your audience. Our design process combines deep user research, behavioral psychology, and cutting-edge design systems to create products that are not just beautiful, but genuinely delightful to use — driving higher engagement, retention, and conversion rates.",
    tags: ["Figma", "Design Systems", "UX Research"],
    icon: "🎨",
    img: uiUxImg,
    features: [
      "User interface (UI) design with pixel-perfect precision",
      "User experience (UX) research & strategy",
      "Interactive prototype & wireframe development",
      "Mobile app design & responsive layouts",
      "Product design & design system creation",
      "Website design & landing page optimization"
    ],
    benefits: [
      "Increased user engagement and session duration",
      "Reduced bounce rates through intuitive navigation",
      "Consistent brand experience across all touchpoints",
      "Data-driven design decisions backed by user research"
    ],
    tools: ["Figma", "Adobe XD", "Sketch", "Framer", "Principle", "InVision", "Miro", "Hotjar"]
  },
  {
    id: "ai-data-solutions",
    title: "AI & Data Solutions",
    shortDesc: "We create intelligent solutions powered by AI and data analytics to enhance efficiency, innovation, and business performance.",
    para: "Unlock insights and innovation with AI-powered solutions.",
    description: "We harness the power of artificial intelligence and advanced data analytics to transform your business operations. From custom AI models and intelligent chatbots to predictive analytics and automated data pipelines, our solutions help you make smarter decisions faster, automate repetitive tasks, and uncover hidden opportunities in your data.",
    tags: ["Machine Learning", "Analytics", "Automation"],
    icon: "🤖",
    img: aiDataImg,
    features: [
      "AI-powered chatbot & virtual assistant development",
      "Natural Language Processing (NLP) solutions",
      "AI consulting & strategy development",
      "Custom machine learning model development",
      "Data analytics & business intelligence dashboards",
      "Predictive analytics & forecasting systems"
    ],
    benefits: [
      "Reduce operational costs by up to 40% with automation",
      "Real-time data insights for faster decision-making",
      "24/7 automated customer engagement and support",
      "Scalable AI infrastructure that evolves with your needs"
    ],
    tools: ["Python", "TensorFlow", "PyTorch", "OpenAI API", "Langchain", "Pinecone", "Pandas", "Power BI"]
  }
];
