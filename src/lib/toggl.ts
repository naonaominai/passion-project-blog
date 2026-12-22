// Fetches tracked time from Toggl Track at build time.
// Needs these environment variables (locally in .env, on GitHub as repository secrets):
//   TOGGL_API_TOKEN   – from https://track.toggl.com/profile (bottom of the page)
//   TOGGL_PROJECT     – exact name of the Toggl project to count
//   TOGGL_WORKSPACE_ID (optional) – defaults to your default workspace
// Without a token the page still builds, it just shows "no data".

const API = 'https://api.track.toggl.com';
const TZ = 'Europe/Brussels';

export interface Entry { description: string; start: string; stop: string; hours: number }
export interface Day { date: string; hours: number; entries: Entry[] }
export interface Week { start: string; hours: number; days: Day[] }
export interface TogglResult { ok: boolean; error?: string; weeks: Week[]; total: number; project?: string }

const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;

async function call(path: string, token: string, body?: unknown) {
  const res = await fetch(API + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${token}:api_token`).toString('base64'),
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Toggl ${path} → ${res.status} ${await res.text()}`);
  return res;
}

/** Local (Brussels) calendar date of a timestamp, as YYYY-MM-DD. */
const localDate = (iso: string) => new Date(iso).toLocaleDateString('sv-SE', { timeZone: TZ });
/** Local (Brussels) clock time of a timestamp, as HH:MM. */
const localTime = (iso: string) => new Date(iso).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });

/** Monday of the week containing a YYYY-MM-DD date. */
export function mondayOf(date: string) {
  const d = new Date(date + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

// Toggl's free plan allows only a few API calls per hour, and `astro dev` renders the page
// on every refresh. So results are cached in .astro/ (git-ignored) for 30 minutes, and if
// Toggl fails (e.g. rate limit) the last good result is shown instead of nothing.
const CACHE_FILE = '.astro/toggl-cache.json';
const CACHE_MINUTES = 30;

/** Hours per week (Monday-based) between from and to (YYYY-MM-DD, inclusive), cached. */
export async function getWeeklyHours(from: string, to: string): Promise<TogglResult> {
  const { readFile, writeFile, mkdir } = await import('node:fs/promises');
  const key = `${from}|${to}|${env('TOGGL_PROJECT')}`;
  let cached: { key: string; at: number; result: TogglResult } | undefined;
  try { cached = JSON.parse(await readFile(CACHE_FILE, 'utf8')); } catch {}
  if (cached?.key === key && Date.now() - cached.at < CACHE_MINUTES * 60_000) return cached.result;

  const result = await fetchWeeklyHours(from, to);
  if (result.ok) {
    await mkdir('.astro', { recursive: true });
    await writeFile(CACHE_FILE, JSON.stringify({ key, at: Date.now(), result }));
    return result;
  }
  if (cached?.key === key && cached.result.ok) {
    console.warn('[toggl] using cached data from', new Date(cached.at).toLocaleString('en-GB'));
    return cached.result;
  }
  return result;
}

async function fetchWeeklyHours(from: string, to: string): Promise<TogglResult> {
  const empty = (error: string): TogglResult => ({ ok: false, error, weeks: emptyWeeks(from, to), total: 0 });
  const token = env('TOGGL_API_TOKEN');
  const projectName = env('TOGGL_PROJECT');
  if (!token || !projectName) return empty('TOGGL_API_TOKEN or TOGGL_PROJECT is not set');

  try {
    const wid = env('TOGGL_WORKSPACE_ID') ?? (await (await call('/api/v9/me', token)).json()).default_workspace_id;
    const projects: { id: number; name: string }[] = await (await call(`/api/v9/workspaces/${wid}/projects?active=both&per_page=200`, token)).json();
    const project = projects.find((p) => p.name.trim().toLowerCase() === projectName.trim().toLowerCase());
    if (!project) return empty(`No Toggl project named "${projectName}"`);

    // Detailed report, paginated via X-Next-Row-Number.
    const byDay = new Map<string, Entry[]>();
    let row: number | undefined;
    do {
      const res = await call(`/reports/api/v3/workspace/${wid}/search/time_entries`, token, {
        start_date: from, end_date: to, project_ids: [project.id], page_size: 50, first_row_number: row,
      });
      const groups: { description: string; time_entries: { seconds: number; start: string; stop: string }[] }[] = await res.json();
      for (const g of groups) for (const e of g.time_entries) {
        if (e.seconds <= 0 || !e.stop) continue; // running timer
        const day = localDate(e.start);
        if (!byDay.has(day)) byDay.set(day, []);
        byDay.get(day)!.push({ description: g.description?.trim() || '(no description)', start: localTime(e.start), stop: localTime(e.stop), hours: e.seconds / 3600 });
      }
      const next = res.headers.get('X-Next-Row-Number');
      row = next ? Number(next) : undefined;
    } while (row);

    const weeks = emptyWeeks(from, to).map((w) => {
      const days = w.days.map((d) => {
        const entries = (byDay.get(d.date) ?? []).sort((a, b) => a.start.localeCompare(b.start));
        return { ...d, entries, hours: entries.reduce((s, e) => s + e.hours, 0) };
      });
      return { ...w, days, hours: days.reduce((s, d) => s + d.hours, 0) };
    });
    return { ok: true, weeks, total: weeks.reduce((s, w) => s + w.hours, 0), project: project.name };
  } catch (err) {
    console.warn('[toggl]', err);
    return empty(String(err));
  }
}

function emptyWeeks(from: string, to: string): Week[] {
  const out: Week[] = [];
  for (let d = new Date(mondayOf(from) + 'T12:00:00Z'); d.toISOString().slice(0, 10) <= to; d.setUTCDate(d.getUTCDate() + 7)) {
    const days: Day[] = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(d); day.setUTCDate(d.getUTCDate() + i);
      days.push({ date: day.toISOString().slice(0, 10), hours: 0, entries: [] });
    }
    out.push({ start: d.toISOString().slice(0, 10), hours: 0, days });
  }
  return out;
}
