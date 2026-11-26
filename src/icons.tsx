const PATHS: Record<string, string> = {
  school: 'M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2zM8 7h6M8 11h6',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  code: 'M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14',
  pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  smile: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 14c1 2.5 7 2.5 8 0M9 9.5h.01M15 9.5h.01',
  check: 'M5 4h14v16H5zM9 12l2 2 4-4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20c0-3.5 3-5 7-5s7 1.5 7 5M17 4a3.5 3.5 0 0 1 0 7M19 15c2 .6 3 2 3 5',
  layers: 'M12 3 3 8l9 5 9-5zM3 13l9 5 9-5',
  play: 'M8 5v14l11-7z',
  tool: 'M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9a4 4 0 0 1-2-2z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  repeat: 'M4 9V7a3 3 0 0 1 3-3h12M16 1l3 3-3 3M20 15v2a3 3 0 0 1-3 3H5M8 23l-3-3 3-3',
  rocket: 'M5 19c0-3 1-4 3-4l-1-3 4-5c3-3 6-3 8-3 0 2 0 5-3 8l-5 4-3-1c0 2-1 3-4 3zM15 9h.01',
  award: 'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM8.5 14 7 22l5-3 5 3-1.5-8',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h.01',
  sparkle: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  heart: 'M12 20S3 14 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5C21 14 12 20 12 20z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
}
export const Icon = ({ n, cls = '' }: { n: string; cls?: string }) => (
  <svg className={'ic ' + cls} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[n] || PATHS.sparkle} /></svg>
)
