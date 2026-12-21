/**
 * Everything that depends on who owns and hosts the site, in one place.
 *
 * The defaults are for the scouts' GitHub organization, on the temporary
 * `scoutsvosselaar.github.io` address. When the own domain is connected,
 * change `siteUrl` and `basePath` here (or set the matching environment
 * variables in the deploy workflow). See docs/TECHNISCH.md, "Verhuis naar de
 * organisatie".
 */

const env = (name: string): string | undefined => {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
};

export const deployment = {
  /** GitHub repository (`owner/repo`) that the CMS reads from and commits to. */
  repo: env('CMS_REPO') ?? 'ScoutsVosselaar/scoutsvosselaar',
  /** Branch the CMS commits to and the site is built from. */
  branch: env('CMS_BRANCH') ?? 'main',
  /**
   * Public origin of the site, without trailing slash. Always https: the Pages
   * settings report http while "Enforce HTTPS" is off, but Pages serves both.
   */
  siteUrl: (env('SITE_URL') ?? 'https://scoutsvosselaar.be').replace(/^http:\/\//i, 'https://').replace(/\/+$/, ''),
  /**
   * Path the site lives under: `/` on the own domain. Only a build for
   * `<organisatie>.github.io` needs `/scoutsvosselaar`.
   */
  basePath: env('BASE_PATH') ?? '/',
  /**
   * URL of the `sveltia-cms-auth` Cloudflare Worker that handles the GitHub
   * login. Leave empty until the Worker exists: the CMS then only offers
   * signing in with a personal access token and, on localhost, working with a
   * local repository.
   */
  cmsAuthUrl: env('CMS_AUTH_URL') ?? 'https://sveltia-cms-auth.rough-rain-8925.workers.dev',
} as const;

/** The own domain. Only a site on this origin may be indexed by search engines. */
export const PRODUCTION_ORIGINS = ['https://scoutsvosselaar.be', 'https://www.scoutsvosselaar.be'];

/**
 * False on the temporary github.io address: pages then get `noindex` and
 * robots.txt disallows everything, so that copy does not end up in Google.
 * Switches on by itself once `siteUrl` is the own domain.
 */
export const indexable = PRODUCTION_ORIGINS.includes(deployment.siteUrl.replace(/\/+$/, ''));

export type Deployment = typeof deployment;
