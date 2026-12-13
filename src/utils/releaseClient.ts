export const GITHUB_OWNER = 'Abdelrahman-Tamer';
export const GITHUB_REPO = 'Rovak_Web';

export const LATEST_RELEASE_API_URL =
  `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;

export const PERMANENT_ARM64_DOWNLOAD_URL =
  `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest/download/Rovak-arm64-v8a.apk`;

export const PERMANENT_ARMV7_DOWNLOAD_URL =
  `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest/download/Rovak-armeabi-v7a.apk`;

export const PERMANENT_CHECKSUMS_URL =
  `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest/download/SHA256SUMS.txt`;

export const PERMANENT_RELEASES_PAGE_URL =
  `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases`;

export const ALLOWED_RELEASE_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

export type ReleaseStatus = 'published' | 'preparing_signed_release';

export interface GitHubReleaseAsset {
  name?: unknown;
  browser_download_url?: unknown;
  size?: unknown;
}

export interface GitHubReleasePayload {
  tag_name?: unknown;
  published_at?: unknown;
  html_url?: unknown;
  body?: unknown;
  draft?: unknown;
  assets?: unknown;
}

export interface ReleaseManifestJson {
  status?: unknown;
  version?: unknown;
  publishedAt?: unknown;
  minAndroid?: unknown;
  iosStatus?: unknown;
  arm64?: {
    url?: unknown;
    sizeBytes?: unknown;
    sizeMb?: unknown;
    sha256?: unknown;
  } | null;
  armv7?: {
    url?: unknown;
    sizeBytes?: unknown;
    sizeMb?: unknown;
    sha256?: unknown;
  } | null;
  checksumsUrl?: unknown;
  releaseUrl?: unknown;
  notes?: unknown;
}

export interface LatestReleaseInfo {
  status: ReleaseStatus;
  version: string;
  publishedAt: string | null;
  minAndroid: string;
  iosStatus: 'coming_soon';
  arm64Url: string | null;
  arm64SizeMb: string;
  fallbackUrl: string | null;
  fallbackSizeMb: string;
  checksumsUrl: string | null;
  releasePageUrl: string;
  releaseNotes: string[];
  sha256: string | null;
  armv7Sha256: string | null;
  source: 'github' | 'manifest' | 'fallback';
}

export const DEFAULT_RELEASE_FALLBACK: LatestReleaseInfo = {
  status: 'preparing_signed_release',
  version: 'v1.1.0',
  publishedAt: null,
  minAndroid: 'Android 7.0+',
  iosStatus: 'coming_soon',
  arm64Url: null,
  arm64SizeMb: '—',
  fallbackUrl: null,
  fallbackSizeMb: '—',
  checksumsUrl: null,
  releasePageUrl: PERMANENT_RELEASES_PAGE_URL,
  releaseNotes: [
    'Signed Production Release v1.1.0 Preparing — Available Shortly.',
    'Live 5-feed ATS & remote Career Radar (Greenhouse, Lever, RemoteOK, Remotive, Arbeitnow) + planned MENA adapters',
    'Verified Telegram bot handshake, server-side Gemini Flash CV Studio, and instant account deletion',
  ],
  sha256: null,
  armv7Sha256: null,
  source: 'fallback',
};

export function formatBytesToMb(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

function asNonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

export function isOfficialGitHubReleaseUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const parsed = new URL(value.trim());
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username !== '' || parsed.password !== '') return false;
    if (parsed.port !== '' && parsed.port !== '443') return false;
    return ALLOWED_RELEASE_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function extractReleaseNotes(body: string): string[] {
  const lines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^[-*•]\s+/.test(line))
    .map((line) => line.replace(/^[-*•]\s+/, '').replace(/`/g, '').trim())
    .filter((line) => line.length > 0 && !/^[0-9a-f]{64}\b/i.test(line));
  return lines.slice(0, 4);
}

export function extractSha256FromBody(
  body: string,
  archPattern: RegExp,
): string | null {
  const lines = body.split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!archPattern.test(line)) continue;
    const hashMatch = line.match(/\b([0-9a-f]{64})\b/i);
    if (hashMatch) {
      return hashMatch[1].toLowerCase();
    }
  }
  return null;
}

export function normalizeReleaseManifest(
  raw: ReleaseManifestJson,
  fallback: LatestReleaseInfo = DEFAULT_RELEASE_FALLBACK,
): LatestReleaseInfo {
  const version = asNonEmptyString(raw.version) ?? fallback.version;
  const publishedAt = asNonEmptyString(raw.publishedAt) ?? fallback.publishedAt;
  const minAndroid = asNonEmptyString(raw.minAndroid) ?? fallback.minAndroid;
  const explicitPreparing = raw.status === 'preparing_signed_release';

  const arm64Url = !explicitPreparing && isOfficialGitHubReleaseUrl(raw.arm64?.url)
    ? raw.arm64.url
    : null;
  const status: ReleaseStatus = arm64Url ? 'published' : 'preparing_signed_release';

  const arm64SizeMb = arm64Url
    ? (asNonEmptyString(raw.arm64?.sizeMb) ??
      (typeof raw.arm64?.sizeBytes === 'number'
        ? formatBytesToMb(raw.arm64.sizeBytes)
        : fallback.arm64SizeMb))
    : '—';

  const fallbackUrl =
    status === 'published' && isOfficialGitHubReleaseUrl(raw.armv7?.url)
      ? raw.armv7.url
      : null;
  const fallbackSizeMb = fallbackUrl
    ? (asNonEmptyString(raw.armv7?.sizeMb) ??
      (typeof raw.armv7?.sizeBytes === 'number'
        ? formatBytesToMb(raw.armv7.sizeBytes)
        : fallback.fallbackSizeMb))
    : '—';

  const checksumsUrl =
    status === 'published' && isOfficialGitHubReleaseUrl(raw.checksumsUrl)
      ? raw.checksumsUrl
      : null;
  const releasePageUrl = isOfficialGitHubReleaseUrl(raw.releaseUrl)
    ? raw.releaseUrl
    : fallback.releasePageUrl;

  const notes = Array.isArray(raw.notes)
    ? raw.notes.filter((n): n is string => typeof n === 'string' && n.trim().length > 0)
    : fallback.releaseNotes;

  const sha256 = status === 'published'
    ? (asNonEmptyString(raw.arm64?.sha256)?.match(/^[0-9a-f]{64}$/i)?.[0].toLowerCase() ??
      null)
    : null;
  const armv7Sha256 = status === 'published'
    ? (asNonEmptyString(raw.armv7?.sha256)?.match(/^[0-9a-f]{64}$/i)?.[0].toLowerCase() ??
      null)
    : null;

  return {
    status,
    version,
    publishedAt,
    minAndroid,
    iosStatus: 'coming_soon',
    arm64Url,
    arm64SizeMb,
    fallbackUrl,
    fallbackSizeMb,
    checksumsUrl,
    releasePageUrl,
    releaseNotes: notes.length > 0 ? notes : fallback.releaseNotes,
    sha256,
    armv7Sha256,
    source: 'manifest',
  };
}

export function parseGitHubReleasePayload(
  payload: GitHubReleasePayload,
  fallback: LatestReleaseInfo = DEFAULT_RELEASE_FALLBACK,
): LatestReleaseInfo {
  if (payload.draft === true) {
    return fallback;
  }

  const version = asNonEmptyString(payload.tag_name) ?? fallback.version;
  const publishedAt = asNonEmptyString(payload.published_at) ?? fallback.publishedAt;
  const releasePageUrl = isOfficialGitHubReleaseUrl(payload.html_url)
    ? payload.html_url
    : fallback.releasePageUrl;
  const body = typeof payload.body === 'string' ? payload.body : '';

  const assets = Array.isArray(payload.assets)
    ? (payload.assets as GitHubReleaseAsset[])
    : [];

  const arm64Asset =
    assets.find(
      (asset) =>
        typeof asset.name === 'string' && /arm64-v8a\.apk$/i.test(asset.name),
    ) ??
    assets.find(
      (asset) =>
        typeof asset.name === 'string' &&
        /\.apk$/i.test(asset.name) &&
        !/armeabi-v7a|x86/i.test(asset.name),
    );

  const armv7Asset = assets.find(
    (asset) =>
      typeof asset.name === 'string' && /armeabi-v7a\.apk$/i.test(asset.name),
  );

  const checksumsAsset = assets.find(
    (asset) =>
      typeof asset.name === 'string' && /sha256sums\.txt$/i.test(asset.name),
  );

  const arm64Url = isOfficialGitHubReleaseUrl(arm64Asset?.browser_download_url)
    ? arm64Asset.browser_download_url
    : null;

  if (!arm64Url) {
    return {
      ...fallback,
      releasePageUrl,
      source: 'github',
    };
  }

  const arm64SizeMb =
    typeof arm64Asset?.size === 'number' && arm64Asset.size > 0
      ? formatBytesToMb(arm64Asset.size)
      : fallback.arm64SizeMb;

  const fallbackUrl = isOfficialGitHubReleaseUrl(armv7Asset?.browser_download_url)
    ? armv7Asset.browser_download_url
    : null;
  const fallbackSizeMb =
    fallbackUrl && typeof armv7Asset?.size === 'number' && armv7Asset.size > 0
      ? formatBytesToMb(armv7Asset.size)
      : '—';

  const checksumsUrl = isOfficialGitHubReleaseUrl(checksumsAsset?.browser_download_url)
    ? checksumsAsset.browser_download_url
    : null;

  const parsedNotes = extractReleaseNotes(body);
  const sha256 = extractSha256FromBody(body, /arm64-v8a/i);
  const armv7Sha256 = extractSha256FromBody(body, /armeabi-v7a/i);

  return {
    status: 'published',
    version,
    publishedAt,
    minAndroid: fallback.minAndroid,
    iosStatus: 'coming_soon',
    arm64Url,
    arm64SizeMb,
    fallbackUrl,
    fallbackSizeMb,
    checksumsUrl,
    releasePageUrl,
    releaseNotes: parsedNotes.length > 0 ? parsedNotes : fallback.releaseNotes,
    sha256,
    armv7Sha256,
    source: 'github',
  };
}

export function formatReleaseDate(isoDate: string | null, locale: 'en' | 'ar'): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  try {
    return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(parsed);
  } catch {
    return null;
  }
}
