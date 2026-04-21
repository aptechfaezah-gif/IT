import {
  FaCode,
  FaMobileAlt,
  FaLaptopCode,
  FaCogs,
  FaPaintBrush,
  FaSearchDollar,
  FaChartLine,
} from 'react-icons/fa';

const services = [
  {
    id: 1,
    slug: 'web-development',
    icon: 'FaCode',
    title: 'Web Development',
    shortDesc:
      'We build high-performance, scalable websites and web applications using cutting-edge technologies like React, Next.js, and Node.js.',
    description: `Our web development team specializes in creating robust, scalable, and high-performance websites and web applications that drive business growth. We leverage the latest technologies including React.js, Next.js, Node.js, and Python to deliver exceptional digital experiences.

From responsive corporate websites to complex enterprise web applications, we follow industry best practices in clean code architecture, performance optimization, and security. Every project goes through our rigorous quality assurance process to ensure pixel-perfect delivery.`,
    features: [
      'Custom Website Development',
      'Progressive Web Apps (PWA)',
      'E-commerce Solutions',
      'Content Management Systems',
      'API Development & Integration',
      'Performance Optimization',
    ],
    technologies: ['React.js', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB'],
    benefits: [
      'Lightning-fast load times under 2 seconds',
      'SEO-optimized architecture for higher rankings',
      'Mobile-first responsive design',
      'Scalable infrastructure for growth',
    ],
    image: '/images/portfolio/project1.jpg',
    color: '#4f46e5',
  },
  {
    id: 2,
    slug: 'mobile-app-development',
    icon: 'FaMobileAlt',
    title: 'Mobile App Development',
    shortDesc:
      'Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.',
    description: `Transform your business with powerful mobile applications. Our mobile development team creates intuitive, feature-rich apps for both iOS and Android platforms using React Native, Flutter, and native development frameworks.

We focus on creating mobile experiences that users love — with smooth animations, offline capabilities, push notifications, and seamless backend integration. From concept to App Store deployment, we handle the entire mobile development lifecycle.`,
    features: [
      'iOS & Android Development',
      'Cross-Platform Solutions (React Native / Flutter)',
      'UI/UX Design for Mobile',
      'App Store Optimization',
      'Push Notifications & Analytics',
      'Maintenance & Updates',
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'AWS'],
    benefits: [
      'Single codebase for iOS & Android',
      'Native-like performance',
      'Faster time to market',
      '60% cost reduction vs native development',
    ],
    image: '/images/portfolio/project2.jpg',
    color: '#06b6d4',
  },
  {
    id: 3,
    slug: 'software-development',
    icon: 'FaLaptopCode',
    title: 'Software Development',
    shortDesc:
      'Custom software solutions tailored to your unique business needs, from enterprise applications to SaaS platforms.',
    description: `We develop custom software solutions that streamline operations, automate processes, and give your business a competitive edge. Our team follows Agile methodology to deliver high-quality software on time and within budget.

Whether you need a desktop application, a SaaS platform, or a complex enterprise system, we architect solutions that are maintainable, scalable, and secure. Our software engineering expertise spans multiple industries including healthcare, finance, education, and logistics.`,
    features: [
      'Custom Enterprise Software',
      'SaaS Platform Development',
      'Legacy System Modernization',
      'Cloud-Native Applications',
      'Microservices Architecture',
      'DevOps & CI/CD Implementation',
    ],
    technologies: ['Java', 'Python', '.NET', 'Docker', 'Kubernetes', 'AWS/Azure'],
    benefits: [
      'Tailored to your exact business requirements',
      '40% improvement in operational efficiency',
      'Seamless integration with existing systems',
      'Future-proof scalable architecture',
    ],
    image: '/images/portfolio/project3.jpg',
    color: '#8b5cf6',
  },
  {
    id: 4,
    slug: 'erp-solutions',
    icon: 'FaCogs',
    title: 'ERP Solutions',
    shortDesc:
      'End-to-end Enterprise Resource Planning solutions that unify your business processes and boost productivity.',
    description: `Streamline your entire business with our comprehensive ERP solutions. We implement and customize enterprise resource planning systems that integrate all aspects of your operations — from inventory management and accounting to HR and customer relations.

Our ERP expertise includes SAP, Oracle, and custom-built solutions tailored to your industry. We ensure smooth data migration, comprehensive training, and ongoing support to maximize your ROI.`,
    features: [
      'Custom ERP Development',
      'SAP Implementation & Customization',
      'Inventory & Supply Chain Management',
      'Financial & Accounting Modules',
      'HR & Payroll Systems',
      'Business Intelligence & Reporting',
    ],
    technologies: ['SAP', 'Oracle', 'Odoo', 'Python', 'React', 'PostgreSQL'],
    benefits: [
      'Unified business operations',
      '35% reduction in operational costs',
      'Real-time data-driven decisions',
      'Improved compliance and security',
    ],
    image: '/images/portfolio/project4.jpg',
    color: '#f59e0b',
  },
  {
    id: 5,
    slug: 'ui-ux-design',
    icon: 'FaPaintBrush',
    title: 'UI/UX Design',
    shortDesc:
      'User-centered design that creates intuitive, beautiful digital experiences driving engagement and conversions.',
    description: `Great design is the foundation of every successful digital product. Our UI/UX team combines creative excellence with data-driven design thinking to create interfaces that are not just beautiful, but highly functional and user-friendly.

From user research and wireframing to prototyping and final design, we follow a comprehensive design process that ensures every pixel serves a purpose. We create design systems that maintain consistency across your entire digital ecosystem.`,
    features: [
      'User Research & Analysis',
      'Wireframing & Prototyping',
      'Visual Design & Branding',
      'Interaction Design',
      'Design System Creation',
      'Usability Testing',
    ],
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle', 'Framer'],
    benefits: [
      '200% increase in user engagement',
      'Reduced user drop-off by 45%',
      'Consistent brand experience',
      'Accessibility-compliant designs',
    ],
    image: '/images/portfolio/project5.jpg',
    color: '#ec4899',
  },
  {
    id: 6,
    slug: 'seo-digital-marketing',
    icon: 'FaSearchDollar',
    title: 'SEO & Digital Marketing',
    shortDesc:
      'Data-driven digital marketing strategies that increase visibility, drive traffic, and generate qualified leads.',
    description: `Grow your online presence with our comprehensive digital marketing services. We combine technical SEO expertise with creative content strategies and paid advertising management to deliver measurable results.

Our data-driven approach ensures every marketing dollar is optimized for maximum ROI. From keyword research to conversion rate optimization, we implement strategies that attract, engage, and convert your target audience.`,
    features: [
      'Technical SEO Audits',
      'Content Strategy & Marketing',
      'Google Ads & PPC Management',
      'Social Media Marketing',
      'Email Marketing Automation',
      'Analytics & Conversion Optimization',
    ],
    technologies: [
      'Google Analytics',
      'SEMrush',
      'Ahrefs',
      'HubSpot',
      'Google Ads',
      'Meta Business Suite',
    ],
    benefits: [
      '300% increase in organic traffic',
      'Higher search engine rankings',
      'Improved conversion rates',
      'Measurable ROI on every campaign',
    ],
    image: '/images/portfolio/project6.jpg',
    color: '#10b981',
  },
  {
    id: 7,
    slug: 'it-consulting-and-strategy',
    icon: 'FaChartLine',
    title: 'IT Consulting & Strategy',
    shortDesc:
      'Strategic technology consulting that aligns IT infrastructure with business goals for maximum efficiency.',
    description: `Navigate the complex technology landscape with our expert IT consulting services. We help businesses make informed technology decisions, optimize their IT infrastructure, and implement digital transformation strategies that drive growth.

Our consultants bring decades of combined experience across industries. We assess your current technology stack, identify opportunities for improvement, and create actionable roadmaps that align IT investments with business objectives.`,
    features: [
      'IT Strategy & Roadmap',
      'Digital Transformation',
      'Cloud Migration Planning',
      'Cybersecurity Assessment',
      'Technology Stack Evaluation',
      'Vendor Selection & Management',
    ],
    technologies: ['AWS', 'Azure', 'GCP', 'Terraform', 'Jenkins', 'Jira'],
    benefits: [
      'Aligned IT and business strategy',
      'Reduced technology costs by 30%',
      'Faster digital transformation',
      'Minimized security risks',
    ],
    image: '/images/portfolio/project1.jpg',
    color: '#6366f1',
  },
  {
    id: 8,
    slug: 'graphics-design',
    icon: 'FaPaintBrush',
    title: 'Graphics Design',
    shortDesc:
      'Creative graphic design services for digital and print assets that strengthen your brand presence.',
    description: `Stand out with visually compelling graphics that communicate your message clearly and professionally. Our graphics design team creates high-impact brand assets for social media, marketing campaigns, and business communication.

From logos and brand kits to ad creatives and presentation visuals, we focus on consistency, clarity, and conversion-driven design. Every visual is crafted to match your brand identity and business goals.`,
    features: [
      'Brand Identity & Logo Design',
      'Social Media Creative Design',
      'Marketing Collateral (Banners, Flyers, Brochures)',
      'Presentation & Pitch Deck Design',
      'Ad Creative Design for Campaigns',
      'Print-Ready Design Files',
    ],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Figma', 'InDesign'],
    benefits: [
      'Stronger and more consistent brand identity',
      'Higher engagement on digital campaigns',
      'Professional visual communication across channels',
      'Faster delivery of marketing assets',
    ],
    image: '/images/portfolio/project5.jpg',
    color: '#f97316',
  },
];

export default services;