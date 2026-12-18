import { z } from 'zod';

export const categories = ['Engineering', 'Delivery', 'AI & accessibility'] as const;

export const trackSchema = z.strictObject({
  id: z.string().regex(/^[a-z-]+$/),
  category: z.enum(categories),
  title: z.string().min(3),
  learn: z.string().min(10),
  proof: z.string().min(10),
});

export const tracks = z.array(trackSchema).length(6).refine(
  rows => new Set(rows.map(row => row.id)).size === rows.length,
  'Track IDs must be unique',
).parse([
  { id: 'types', category: 'Engineering', title: 'Strict types & schemas',
    learn: 'Use strict TypeScript and validate untrusted data at API and storage boundaries.',
    proof: 'Publish a typed API and show tests for valid and invalid requests.' },
  { id: 'components', category: 'Engineering', title: 'Modern component architecture',
    learn: 'Build composable UI, minimize state and give async flows accessible status feedback.',
    proof: 'Record a keyboard walkthrough and show component states and browser tests.' },
  { id: 'backend', category: 'Engineering', title: 'Backend & security',
    learn: 'Handle identity, authorization, input validation and time-limited media uploads.',
    proof: 'Demonstrate that unauthorized requests fail and uploads stream directly to storage.' },
  { id: 'delivery', category: 'Delivery', title: 'CI/CD & observability',
    learn: 'Enforce quality gates and use structured logs and operational metrics.',
    proof: 'Link to a passing pipeline and include a trace with a short incident explanation.' },
  { id: 'verification', category: 'AI & accessibility', title: 'AI verification discipline',
    learn: 'Verify generated code against requirements, upstream docs and executable tests.',
    proof: 'Show an AI-assisted change with regression tests and a review that explains the tradeoffs.' },
  { id: 'mcp', category: 'AI & accessibility', title: 'MCP & accessibility',
    learn: 'Expose narrow tools with typed contracts and keep approval on writes.',
    proof: 'Publish an accessible workflow with an MCP read tool and a denied-write test.' },
]);

export type Category = (typeof categories)[number];
export type Track = z.infer<typeof trackSchema>;

export function filterTracks(category: Category | 'All', search: string): Track[] {
  const query = search.trim().toLowerCase();
  return tracks.filter(track => (category === 'All' || category === track.category)
    && [track.title, track.learn, track.proof].some(value => value.toLowerCase().includes(query)));
}
