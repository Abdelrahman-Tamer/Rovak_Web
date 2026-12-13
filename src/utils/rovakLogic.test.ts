import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MISSING_SKILLS,
  RADAR_JOBS,
  STUDIO_BULLETS,
  JOB_SOURCES,
  COVER_LETTER_TONES,
} from '../data/content';
import {
  DEFAULT_RELEASE_FALLBACK,
  isOfficialGitHubReleaseUrl,
  normalizeReleaseManifest,
  parseGitHubReleasePayload,
} from './releaseClient';
import {
  calculatePillarMatch,
  calculateStudioAtsScore,
  filterRadarJobs,
  getTopSignalJob,
  normalizeAppRoute,
} from './rovakLogic';

test('filterRadarJobs filters non-top opportunities by category accurately', () => {
  const all = filterRadarJobs(RADAR_JOBS, 'all');
  assert.equal(all.length, 5);

  const highMatch = filterRadarJobs(RADAR_JOBS, 'high-match');
  assert.ok(highMatch.every((job) => job.match >= 90));
  assert.equal(highMatch.length, 4);

  const remote = filterRadarJobs(RADAR_JOBS, 'remote');
  assert.ok(remote.every((job) => job.isRemote));
  assert.equal(remote.length, 3);

  const mena = filterRadarJobs(RADAR_JOBS, 'mena');
  assert.ok(mena.every((job) => job.isMena));
  assert.equal(mena.length, 3);
});

test('getTopSignalJob switches featured top signal to highest MENA match when Egypt & MENA filter is active', () => {
  const defaultTop = getTopSignalJob(RADAR_JOBS, 'all');
  assert.equal(defaultTop?.company, 'Meta');

  const menaTop = getTopSignalJob(RADAR_JOBS, 'mena');
  assert.equal(menaTop?.company, 'Careem');
  assert.equal(menaTop?.isMena, true);
});

test('calculateStudioAtsScore climbs from 82% to 96% in balanced mode when both bullets are accepted', () => {
  const initial = calculateStudioAtsScore(
    82,
    'balanced',
    { nilepay: 'pending', qalam: 'pending' },
    STUDIO_BULLETS,
  );
  assert.equal(initial.currentScore, 82);
  assert.equal(initial.projectedScore, 96);
  assert.equal(initial.acceptedCount, 0);

  const oneAccepted = calculateStudioAtsScore(
    82,
    'balanced',
    { nilepay: 'accepted', qalam: 'pending' },
    STUDIO_BULLETS,
  );
  assert.equal(oneAccepted.currentScore, 91);
  assert.equal(oneAccepted.acceptedCount, 1);

  const allAccepted = calculateStudioAtsScore(
    82,
    'balanced',
    { nilepay: 'accepted', qalam: 'accepted' },
    STUDIO_BULLETS,
  );
  assert.equal(allAccepted.currentScore, 96);
  assert.equal(allAccepted.acceptedCount, 2);

  const keptOriginal = calculateStudioAtsScore(
    82,
    'balanced',
    { nilepay: 'kept', qalam: 'kept' },
    STUDIO_BULLETS,
  );
  assert.equal(keptOriginal.currentScore, 82);
  assert.equal(keptOriginal.projectedScore, 82);
});

test('calculateStudioAtsScore reflects higher ceiling in ATS Boost mode', () => {
  const atsBoost = calculateStudioAtsScore(
    82,
    'ats-boost',
    { nilepay: 'accepted', qalam: 'accepted' },
    STUDIO_BULLETS,
  );
  const factOnly = calculateStudioAtsScore(
    82,
    'fact-only',
    { nilepay: 'accepted', qalam: 'accepted' },
    STUDIO_BULLETS,
  );
  assert.ok(atsBoost.currentScore > factOnly.currentScore);
  assert.ok(atsBoost.currentScore <= 99);
});

test('calculatePillarMatch deterministically updates Skills and Role Fit when verified skills are added', () => {
  const base = { skills: 96, experience: 97, roleFit: 96 };
  const initial = calculatePillarMatch(base, [], MISSING_SKILLS);
  assert.equal(initial.skills, 96);
  assert.equal(initial.overall, 96);

  const boosted = calculatePillarMatch(
    base,
    ['graphql-fed', 'design-sys', 'web-vitals'],
    MISSING_SKILLS,
  );
  assert.equal(boosted.skills, 98);
  assert.equal(boosted.roleFit, 98);
  assert.equal(boosted.overall, 98);
});

test('normalizeAppRoute resolves legal routes and safe fallback cleanly', () => {
  assert.equal(normalizeAppRoute('/'), '/');
  assert.equal(normalizeAppRoute('/privacy'), '/privacy');
  assert.equal(normalizeAppRoute('/privacy/'), '/privacy');
  assert.equal(normalizeAppRoute('/delete-account'), '/delete-account');
  assert.equal(normalizeAppRoute('/DELETE-ACCOUNT/'), '/delete-account');
  assert.equal(normalizeAppRoute('/unknown/path'), '/');
});

test('JOB_SOURCES accurately separates live connectors from planned MENA/global adapters', () => {
  const liveSources = JOB_SOURCES.filter((s) => s.status === 'live').map((s) => s.name);
  const plannedSources = JOB_SOURCES.filter((s) => s.status === 'planned').map((s) => s.name);

  assert.deepEqual(liveSources, ['Greenhouse', 'Lever', 'RemoteOK', 'Remotive', 'Arbeitnow']);
  assert.ok(plannedSources.includes('Wuzzuf'));
  assert.ok(plannedSources.includes('Bayt'));
  assert.ok(plannedSources.includes('GulfTalent'));

  assert.equal(COVER_LETTER_TONES.length, 7);
  assert.deepEqual(
    COVER_LETTER_TONES.map((t) => t.id),
    ['classic', 'concise', 'bullet', 'impact', 'leadership', 'tech', 'warm'],
  );
});

test('isOfficialGitHubReleaseUrl allows only official GitHub release hosts', () => {
  assert.equal(
    isOfficialGitHubReleaseUrl(
      'https://github.com/Abdelrahman-Tamer/Rovak_Web/releases/download/v1.1.0/Rovak-arm64-v8a.apk',
    ),
    true,
  );
  assert.equal(
    isOfficialGitHubReleaseUrl(
      'https://objects.githubusercontent.com/github-production-release-asset-123/Rovak.apk',
    ),
    true,
  );
  assert.equal(
    isOfficialGitHubReleaseUrl(
      'https://release-assets.githubusercontent.com/github-production-release-asset-123/Rovak.apk',
    ),
    true,
  );

  assert.equal(isOfficialGitHubReleaseUrl('https://evil.example/Rovak.apk'), false);
  assert.equal(isOfficialGitHubReleaseUrl('http://github.com/Abdelrahman-Tamer/Rovak_Web'), false);
  assert.equal(isOfficialGitHubReleaseUrl('javascript:alert(1)'), false);
  assert.equal(isOfficialGitHubReleaseUrl('https://user:pass@github.com/file.apk'), false);
});

test('parseGitHubReleasePayload extracts live APK URLs, sizes, notes, and SHA-256 checksums', () => {
  const parsed = parseGitHubReleasePayload({
    tag_name: 'v1.1.0',
    published_at: '2026-12-15T10:00:00Z',
    html_url: 'https://github.com/Abdelrahman-Tamer/Rovak_Web/releases/tag/v1.1.0',
    body: [
      '- Live 5-feed sync with signed production release',
      '- Improved Arabic RTL PDF typography',
      'fb1a1dbaca3ba0f2bded00478e693012dee4adf308e7ddf5974c803c706891d9  Rovak-arm64-v8a.apk',
      '7ded62e09f39f542d3e8a9be2d45966036bf95d53a88196de4819dc7b01389d9  Rovak-armeabi-v7a.apk',
    ].join('\n'),
    assets: [
      {
        name: 'Rovak-arm64-v8a.apk',
        browser_download_url:
          'https://github.com/Abdelrahman-Tamer/Rovak_Web/releases/download/v1.1.0/Rovak-arm64-v8a.apk',
        size: 27_262_976,
      },
      {
        name: 'Rovak-armeabi-v7a.apk',
        browser_download_url:
          'https://github.com/Abdelrahman-Tamer/Rovak_Web/releases/download/v1.1.0/Rovak-armeabi-v7a.apk',
        size: 25_690_112,
      },
    ],
  });

  assert.equal(parsed.status, 'published');
  assert.equal(parsed.version, 'v1.1.0');
  assert.equal(parsed.arm64SizeMb, '26.0 MB');
  assert.equal(parsed.fallbackSizeMb, '24.5 MB');
  assert.equal(
    parsed.arm64Url,
    'https://github.com/Abdelrahman-Tamer/Rovak_Web/releases/download/v1.1.0/Rovak-arm64-v8a.apk',
  );
  assert.equal(
    parsed.sha256,
    'fb1a1dbaca3ba0f2bded00478e693012dee4adf308e7ddf5974c803c706891d9',
  );
  assert.equal(parsed.releaseNotes.length, 2);
});

test('parseGitHubReleasePayload and normalizeReleaseManifest stay safely in preparing_signed_release on empty or untrusted hosts', () => {
  const emptyParsed = parseGitHubReleasePayload({});
  assert.equal(emptyParsed.status, 'preparing_signed_release');
  assert.equal(emptyParsed.arm64Url, null);
  assert.equal(emptyParsed.version, DEFAULT_RELEASE_FALLBACK.version);

  const untrustedHostManifest = normalizeReleaseManifest({
    status: 'published',
    version: 'v1.1.0',
    arm64: { url: 'https://untrusted-cdn.example/Rovak.apk', sizeMb: '25.6 MB' },
  });
  assert.equal(untrustedHostManifest.status, 'preparing_signed_release');
  assert.equal(untrustedHostManifest.arm64Url, null);

  const preparingManifest = normalizeReleaseManifest({
    status: 'preparing_signed_release',
    version: 'v1.1.0',
    arm64: null,
  });
  assert.equal(preparingManifest.status, 'preparing_signed_release');
  assert.equal(preparingManifest.iosStatus, 'coming_soon');
  assert.equal(preparingManifest.arm64Url, null);
});
