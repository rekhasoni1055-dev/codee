// Skills database organized by category
export const skillsDatabase = {
  'Programming': ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'Go', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'C#', 'Scala', 'R', 'MATLAB'],
  'Frontend': ['React', 'Vue.js', 'Angular', 'Svelte', 'Next.js', 'Nuxt.js', 'Redux', 'GraphQL', 'Tailwind CSS', 'Sass', 'Web Components', 'Three.js', 'D3.js', 'HTML5', 'CSS3', 'WebGL'],
  'Backend': ['Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', 'Rails', 'Laravel', '.NET', 'REST API', 'gRPC', 'Microservices', 'WebSockets'],
  'Database': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'DynamoDB', 'Cassandra', 'SQLite', 'Supabase', 'Prisma', 'Firebase', 'Snowflake'],
  'Cloud & DevOps': ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'CI/CD', 'Linux', 'Nginx', 'CloudFormation'],
  'Mobile': ['React Native', 'Flutter', 'iOS Development', 'Android Development', 'Xamarin', 'Ionic', 'Expo'],
  'Data & AI': ['Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'NLP', 'Computer Vision', 'Data Analysis', 'Tableau', 'Power BI', 'Spark', 'Hadoop'],
  'Design': ['Figma', 'Sketch', 'Adobe XD', 'Photoshop', 'Illustrator', 'UI/UX Design', 'Design Systems', 'Prototyping', 'Wireframing', 'User Research'],
  'Project & Tools': ['Git', 'Agile', 'Scrum', 'Jira', 'Confluence', 'Trello', 'Asana', 'Notion', 'Slack', 'Postman', 'Linux', 'Shell Scripting'],
  'Soft Skills': ['Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Critical Thinking', 'Time Management', 'Adaptability', 'Collaboration', 'Mentoring', 'Presentation'],
};

// Flatten for search
export const allSkills = Object.entries(skillsDatabase).flatMap(([cat, skills]) =>
  skills.map(s => ({ name: s, category: cat }))
);

// ATS keywords commonly sought
export const atsKeywords = [
  'experience', 'managed', 'developed', 'created', 'implemented', 'led', 'designed',
  'improved', 'increased', 'reduced', 'optimized', 'launched', 'built', 'analyzed',
  'collaborated', 'delivered', 'achieved', 'automated', 'architected', 'scaled',
  'team', 'project', 'stakeholder', 'agile', 'results', 'solutions', 'strategy',
  'performance', 'efficiency', 'quality', 'innovation', 'leadership', 'initiative',
];

// Summary templates by tone
export const summaryTemplates = {
  professional: (role, years, skills) =>
    `Results-driven ${role} with ${years} years of experience delivering high-impact solutions. Proven expertise in ${skills.slice(0, 4).join(', ')}, with a track record of driving efficiency, quality, and innovation. Adept at leading cross-functional initiatives and translating complex requirements into measurable outcomes.`,

  creative: (role, years, skills) =>
    `Imaginative ${role} with ${years} years crafting experiences that blend strategy and storytelling. Fluent in ${skills.slice(0, 3).join(', ')}, I turn ambiguous problems into elegant, human-centered solutions. Passionate about pushing boundaries and shipping work that gets noticed.`,

  concise: (role, years, skills) =>
    `${role} with ${years} years of experience. Skilled in ${skills.slice(0, 4).join(', ')}. Focused on delivering measurable results through clean, scalable solutions and collaborative teamwork.`,

  executive: (role, years, skills) =>
    `Strategic ${role} leader with ${years} years steering teams and initiatives from concept to scale. Deep expertise in ${skills.slice(0, 4).join(', ')}, with a consistent record of driving growth, operational excellence, and organizational impact. Trusted to align technology and business strategy.`,

  technical: (role, years, skills) =>
    `Hands-on ${role} with ${years} years building production systems at scale. Strong foundation in ${skills.slice(0, 5).join(', ')}, with emphasis on architecture, performance, and reliability. Comfortable owning complex systems end-to-end and mentoring engineers.`,
};

// Sample resume data for dashboard
export const sampleAnalytics = {
  resumesCreated: 12,
  avgAtsScore: 78,
  downloads: 34,
  profileViews: 156,
  weeklyActivity: [3, 5, 2, 8, 6, 9, 4],
  templateUsage: { 'Modern': 45, 'Classic': 30, 'Minimal': 25 },
};
