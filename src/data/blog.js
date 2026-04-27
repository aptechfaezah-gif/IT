const blogPosts = [
  {
    id: 1,
    slug: 'future-of-ai-in-software-development',
    title: 'The Future of AI in Software Development: 2024 and Beyond',
    excerpt:
      'Explore how artificial intelligence is revolutionizing the software development lifecycle, from code generation to automated testing and deployment.',
    content: `Artificial intelligence is transforming every aspect of software development. From AI-powered code assistants like GitHub Copilot to automated testing frameworks, the way we build software is fundamentally changing.

## AI-Powered Code Generation

Modern AI tools can now generate boilerplate code, suggest completions, and even write entire functions based on natural language descriptions. This doesn't replace developers — it amplifies their productivity by 40-60%.

## Automated Testing Revolution

AI-driven testing tools can now identify edge cases, generate test scenarios, and even predict where bugs are most likely to occur. This reduces QA time by up to 50% while improving code coverage.

## The Future Landscape

By 2025, we expect AI to be integrated into every stage of the software development lifecycle. Companies that embrace these tools early will have a significant competitive advantage.

## Key Takeaways

- AI enhances developer productivity, not replaces developers
- Automated testing with AI reduces bugs by 35%
- Early adopters see 40% faster time-to-market
- AI pair programming is becoming industry standard`,
    author: 'Sarah Chen',
    authorRole: 'CTO',
    date: '2024-03-15',
    readTime: '8 min read',
    category: 'Artificial Intelligence',
    image: '/images/blog/ai.png',
    tags: ['AI', 'Software Development', 'Machine Learning', 'Automation'],
  },
  {
    id: 2,
    slug: 'microservices-vs-monolith-2024',
    title: 'Microservices vs Monolith: Making the Right Architecture Decision in 2024',
    excerpt:
      'A comprehensive guide to choosing the right software architecture for your project. Learn when microservices make sense and when a monolith might be the better choice.',
    content: `The microservices vs monolith debate continues to be one of the most discussed topics in software engineering. Let's break down when each approach makes sense.

## When to Choose Microservices

Microservices architecture is ideal when you have multiple teams working on different features, need independent scaling of components, or require technology diversity across services.

## When Monolith Wins

For startups and smaller teams, a well-structured monolith can be the better choice. It's simpler to develop, test, and deploy. Many successful companies started with monoliths and migrated to microservices as they scaled.

## The Modular Monolith Approach

A growing trend in 2024 is the modular monolith — combining the simplicity of monolithic deployment with the organizational benefits of modular boundaries. This approach gives you the best of both worlds.

## Making Your Decision

Consider your team size, expected scale, deployment requirements, and organizational structure when making this decision.`,
    author: 'Emily Park',
    authorRole: 'VP of Engineering',
    date: '2024-02-28',
    readTime: '10 min read',
    category: 'Architecture',
    image: '/images/blog/architecture.png',
    tags: ['Microservices', 'Architecture', 'Monolith', 'Scalability'],
  },
  {
    id: 3,
    slug: 'complete-guide-to-nextjs-14',
    title: 'The Complete Guide to Next.js 14: Server Components, Actions & More',
    excerpt:
      'Everything you need to know about Next.js 14, including React Server Components, Server Actions, and the new App Router features.',
    content: `Next.js 14 brings significant improvements to the React ecosystem. Let's explore the key features and how to leverage them in your projects.

## React Server Components

Server Components fundamentally change how we think about rendering in React. They allow you to run components on the server, reducing the JavaScript bundle sent to the client.

## Server Actions

Server Actions enable you to define server-side functions directly in your components. This simplifies data mutations and form handling significantly.

## Improved Performance

Next.js 14 includes Turbopack improvements that make development 53% faster and local server startup 94% faster compared to webpack.

## Best Practices

- Use Server Components by default
- Add 'use client' only when necessary
- Leverage streaming for better UX
- Implement proper error boundaries`,
    author: 'Alex Richardson',
    authorRole: 'CEO & Founder',
    date: '2024-01-20',
    readTime: '12 min read',
    category: 'Web Development',
    image: '/images/blog/web.png',
    tags: ['Next.js', 'React', 'Web Development', 'JavaScript'],
  },
];

export default blogPosts;