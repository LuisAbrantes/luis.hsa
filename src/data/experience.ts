import type { Experience } from '@/types';

export const experiences: Experience[] = [
    {
        role: 'Freelance Software Engineer',
        company: 'RKS',
        period: 'Oct 2026 – Present',
        url: 'https://rksmarket.com.br',
        current: true,
        description: 'Built RKS Market (rksmarket.com.br).'
    },
    {
        role: 'Software Engineer Intern, AI team',
        company: 'Kaffa Tech',
        period: 'Jun 2026 – Aug 2026 · 3 mos',
        location: 'São José dos Campos, SP, Brazil',
        url: 'https://kaffa.tech',
        current: false,
        description:
            'Worked on Kaffa’s AI agent platform, where clients build and deploy their own AI agents.',
        highlights: [
            'Built new tools and integrations for the agents that run on the platform',
            'Implemented on-demand skill generation during agent setup',
            'Debugged and fixed issues across agent execution workflows'
        ]
    }
];
