import { z } from 'zod';

const sourceSchema = z.strictObject({
  title: z.string().min(3),
  url: z.url({ protocol: /^https$/ }),
  summary: z.string().min(25),
});

export const sources = z.array(sourceSchema).parse([
  {
    title: 'Stack Overflow Developer Survey 2026',
    url: 'https://survey.stackoverflow.co/2026/ai',
    summary: '48% of respondents to the AI trust question said they trust AI when they can readily verify the answer. Among respondents to a separate task question, 69.3% use AI to generate code in familiar areas.',
  },
  {
    title: 'GitHub Octoverse 2026',
    url: 'https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/',
    summary: 'TypeScript was the primary language in 35% of GitHub repositories created in 2026 with an observed agent signal and 24% of those without a signal.',
  },
  {
    title: 'State of JavaScript 2025 · Libraries',
    url: 'https://2025.stateofjs.com/en-US/libraries/',
    summary: 'Vite moved ahead of React as the second-most-used library in this edition’s respondent data. Both appear prominently in the usage results.',
  },
  {
    title: 'Stanford Digital Economy Lab · Canaries in the Coal Mine (August 2026)',
    url: 'https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf#page=1',
    summary: 'In the U.S. payroll sample, workers aged 22–25 in AI-exposed occupations had 19% lower employment than if they had kept pace with less-exposed peers. The result is observational.',
  },
]);
