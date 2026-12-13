import { useEffect, useState } from 'react';
import {
  DEFAULT_RELEASE_FALLBACK,
  LATEST_RELEASE_API_URL,
  isOfficialGitHubReleaseUrl,
  normalizeReleaseManifest,
  parseGitHubReleasePayload,
  type GitHubReleasePayload,
  type LatestReleaseInfo,
  type ReleaseManifestJson,
} from '../utils/releaseClient';

const CACHE_KEY = 'rovak-latest-release-v2';
const CACHE_TTL_MS = 10 * 60 * 1000;

interface CachedReleaseEntry {
  cachedAt: number;
  data: LatestReleaseInfo;
}

function readCachedRelease(): LatestReleaseInfo | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedReleaseEntry;
    if (!parsed || typeof parsed.cachedAt !== 'number' || !parsed.data) return null;
    if (Date.now() - parsed.cachedAt > CACHE_TTL_MS) return null;
    const url = parsed.data.arm64Url;
    if (url !== null && !isOfficialGitHubReleaseUrl(url)) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedRelease(data: LatestReleaseInfo): void {
  try {
    const payload: CachedReleaseEntry = { cachedAt: Date.now(), data };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore sessionStorage failures in private browsing contexts
  }
}

export function useLatestRelease(): {
  release: LatestReleaseInfo;
  isLoading: boolean;
} {
  const [release, setRelease] = useState<LatestReleaseInfo>(
    () => readCachedRelease() ?? DEFAULT_RELEASE_FALLBACK,
  );
  const [isLoading, setIsLoading] = useState<boolean>(() => readCachedRelease() === null);

  useEffect(() => {
    const cached = readCachedRelease();
    if (cached) {
      setRelease(cached);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    async function loadLatestRelease() {
      let baseFallback = DEFAULT_RELEASE_FALLBACK;

      try {
        const manifestRes = await fetch('/release.json', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (manifestRes.ok) {
          const manifestJson = (await manifestRes.json()) as ReleaseManifestJson;
          baseFallback = normalizeReleaseManifest(manifestJson, DEFAULT_RELEASE_FALLBACK);
          if (!cancelled) {
            setRelease(baseFallback);
          }
        }
      } catch {
        // Keep hardcoded fallback if manifest fetch fails
      }

      try {
        const apiRes = await fetch(LATEST_RELEASE_API_URL, {
          signal: controller.signal,
          headers: {
            Accept: 'application/vnd.github+json',
          },
        });
        if (apiRes.ok) {
          const payload = (await apiRes.json()) as GitHubReleasePayload;
          const parsed = parseGitHubReleasePayload(payload, baseFallback);
          writeCachedRelease(parsed);
          if (!cancelled) {
            setRelease(parsed);
          }
        } else if (baseFallback.source === 'manifest') {
          writeCachedRelease(baseFallback);
        }
      } catch {
        // Network offline or GitHub API 404/rate-limited: fallback stays active cleanly
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadLatestRelease();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return { release, isLoading };
}
