import { describe, it, expect } from 'vitest';
import {
  getAllBulletins,
  getVectors,
  getBulletinBySlug,
  getBulletinSlugs,
  filterBulletins,
  isCurrent,
  formatDate,
  getVectorLabel,
  getTargetLabel,
  getTargetValues,
  TARGET_CATEGORIES,
  type Vector
} from './index.js';
import { allCategoryIds } from '../scamopedia/categories.js';

const VECTORS: Vector[] = ['email', 'sms', 'call', 'social', 'mail', 'web'];
const VALID_TARGETS = TARGET_CATEGORIES.map(c => c.value);
const EM_DASH = '—';

// ── Helpers ─────────────────────────────────────────────────────────

function isoDaysAgo(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

const all = getAllBulletins();

// ── Data integrity ──────────────────────────────────────────────────

describe('bulletin data integrity', () => {
  it('has at least one entry', () => {
    expect(all.length).toBeGreaterThan(0);
  });

  it('every entry has a well-formed id that starts with its published date', () => {
    for (const e of all) {
      expect(e.id).toMatch(/^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/);
      expect(e.id.startsWith(e.published)).toBe(true);
    }
  });

  it('ids are unique', () => {
    const ids = all.map(e => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every entry has a valid ISO published date', () => {
    for (const e of all) {
      expect(e.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(e.published))).toBe(false);
    }
  });

  it('every entry has non-empty title, blurb, body, and whatToDo', () => {
    for (const e of all) {
      expect(e.title.trim().length).toBeGreaterThan(0);
      expect(e.blurb.trim().length).toBeGreaterThan(0);
      expect(e.body.trim().length).toBeGreaterThan(0);
      expect(e.whatToDo.trim().length).toBeGreaterThan(0);
    }
  });

  it('every entry has a known vector', () => {
    for (const e of all) {
      expect(VECTORS).toContain(e.vector);
    }
  });

  it('every entry has at least one target, all from the static set', () => {
    for (const e of all) {
      expect(e.targets.length).toBeGreaterThan(0);
      for (const t of e.targets) {
        expect(VALID_TARGETS).toContain(t);
      }
    }
  });

  it('every entry has a resolvable-looking sourceUrl and a sourceName', () => {
    for (const e of all) {
      expect(e.sourceUrl).toMatch(/^https?:\/\//);
      expect(e.sourceName.trim().length).toBeGreaterThan(0);
    }
  });

  it('every entry has a non-empty whatToLookFor list of non-empty strings', () => {
    for (const e of all) {
      expect(e.whatToLookFor.length).toBeGreaterThan(0);
      for (const item of e.whatToLookFor) {
        expect(item.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('uses only valid Scamopedia category IDs', () => {
    for (const e of all) {
      if (e.scamopediaCategory) expect(allCategoryIds).toContain(e.scamopediaCategory);
    }
  });

  it('keeps em dashes out of the visible text (title, blurb, body, whatToLookFor, whatToDo)', () => {
    for (const e of all) {
      const text = [e.title, e.blurb, e.body, e.whatToDo, ...e.whatToLookFor].join(' ');
      expect(text.includes(EM_DASH), `em dash in ${e.id}`).toBe(false);
    }
  });
});

// ── getAllBulletins ─────────────────────────────────────────────────

describe('getAllBulletins', () => {
  it('returns entries sorted newest-first', () => {
    // ISO dates compare lexicographically in chronological order
    for (let i = 1; i < all.length; i++) {
      expect(all[i - 1].published >= all[i].published).toBe(true);
    }
  });
});

// ── getVectors ──────────────────────────────────────────────────────

describe('getVectors', () => {
  it('returns only vectors that actually appear in the data', () => {
    const vectors = getVectors();
    const present = new Set(all.map(e => e.vector));
    for (const v of vectors) {
      expect(present.has(v)).toBe(true);
    }
  });

  it('returns a subset of the known vectors, in canonical order', () => {
    const vectors = getVectors();
    for (const v of vectors) {
      expect(VECTORS).toContain(v);
    }
    // Canonical order: the returned array is a filtered copy of VECTORS,
    // so its indices must be strictly increasing relative to VECTORS.
    const idx = vectors.map(v => VECTORS.indexOf(v));
    for (let i = 1; i < idx.length; i++) {
      expect(idx[i]).toBeGreaterThan(idx[i - 1]);
    }
  });
});

// ── getBulletinBySlug ───────────────────────────────────────────────

describe('getBulletinBySlug', () => {
  it('returns the entry whose id matches the slug', () => {
    const slug = all[0].id;
    const found = getBulletinBySlug(slug);
    expect(found).toBeDefined();
    expect(found!.id).toBe(slug);
  });

  it('returns undefined for a slug that does not exist', () => {
    expect(getBulletinBySlug('1999-01-01-no-such-bulletin')).toBeUndefined();
  });
});

// ── getBulletinSlugs ────────────────────────────────────────────────

describe('getBulletinSlugs', () => {
  it('returns one slug per entry, matching the entry ids', () => {
    const slugs = getBulletinSlugs();
    expect(slugs.length).toBe(all.length);
    for (const s of slugs) {
      expect(typeof s).toBe('string');
      expect(getBulletinBySlug(s)).toBeDefined();
    }
  });
});

// ── filterBulletins ─────────────────────────────────────────────────

describe('filterBulletins', () => {
  it('returns every entry when all vectors and targets are active', () => {
    const result = filterBulletins(all, new Set(VECTORS), new Set(VALID_TARGETS));
    expect(result.length).toBe(all.length);
  });

  it('returns only entries matching a single vector', () => {
    const v = all[0].vector;
    const result = filterBulletins(all, new Set([v]), new Set(VALID_TARGETS));
    expect(result.length).toBeGreaterThan(0);
    for (const e of result) {
      expect(e.vector).toBe(v);
    }
  });

  it('matches an entry if ANY of its targets is active', () => {
    // Build a target set containing only the first target of each entry;
    // every entry must survive because .some() matches on one hit.
    const oneTargetPerEntry = new Set(all.map(e => e.targets[0]));
    const result = filterBulletins(all, new Set(VECTORS), oneTargetPerEntry);
    expect(result.length).toBe(all.length);
  });

  it('returns nothing when the vector set is empty', () => {
    const result = filterBulletins(all, new Set<Vector>([]), new Set(VALID_TARGETS));
    expect(result.length).toBe(0);
  });
});

// ── isCurrent ───────────────────────────────────────────────────────

describe('isCurrent', () => {
  it('treats a recent date (within 30 days) as current', () => {
    expect(isCurrent(isoDaysAgo(0))).toBe(true);
    expect(isCurrent(isoDaysAgo(5))).toBe(true);
    expect(isCurrent(isoDaysAgo(29))).toBe(true);
  });

  it('treats an old date (beyond 30 days) as not current', () => {
    expect(isCurrent(isoDaysAgo(31))).toBe(false);
    expect(isCurrent(isoDaysAgo(365))).toBe(false);
  });
});

// ── formatDate ──────────────────────────────────────────────────────

describe('formatDate', () => {
  it('formats a mid-year date in long en-US form', () => {
    expect(formatDate('2026-08-13')).toBe('August 13, 2026');
  });

  it('formats a start-of-year date with a single-digit day', () => {
    expect(formatDate('2026-01-01')).toBe('January 1, 2026');
  });

  it('does not shift the day for hosts west of UTC', () => {
    // Pinned to UTC, so a late-calendar date stays on its own day.
    expect(formatDate('2026-12-31')).toBe('December 31, 2026');
  });
});

// ── getVectorLabel ──────────────────────────────────────────────────

describe('getVectorLabel', () => {
  it('keeps SMS an acronym and title-cases the rest', () => {
    expect(getVectorLabel('sms')).toBe('SMS');
    expect(getVectorLabel('email')).toBe('Email');
    expect(getVectorLabel('call')).toBe('Call');
    expect(getVectorLabel('social')).toBe('Social');
    expect(getVectorLabel('mail')).toBe('Mail');
    expect(getVectorLabel('web')).toBe('Web');
  });
});

// ── getTargetLabel / getTargetValues ────────────────────────────────

describe('getTargetLabel / getTargetValues', () => {
  it('maps a known target value to its display label', () => {
    expect(getTargetLabel('seniors')).toBe('Seniors');
    expect(getTargetLabel('military')).toBe('Military & Veterans');
  });

  it('falls back to the raw value for an unknown target', () => {
    expect(getTargetLabel('not-a-real-target')).toBe('not-a-real-target');
  });

  it('getTargetValues returns every value in the static set', () => {
    expect(getTargetValues()).toEqual(VALID_TARGETS);
  });
});
