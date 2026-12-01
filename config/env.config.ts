/**
 * Central place for environment / run settings.
 * Override the target site with:  BASE_URL=https://other-site.example npm test
 */
export const ENV = {
  baseURL: process.env.BASE_URL ?? 'https://ecommerce-playground.lambdatest.io',

  /** Per-test timeout (ms) - same value as the teacher's sample config. */
  testTimeout: 60_000,
  /** Default timeout for every expect() assertion (ms). */
  expectTimeout: 10_000,
  /** Timeout for a single action such as click()/fill() (ms). */
  actionTimeout: 15_000,
  /** Timeout for page navigations (ms). */
  navigationTimeout: 30_000,

  /** Retry a failed test once (public demo sites are occasionally slow). */
  retries: 1,
  /** Parallel worker processes - same value as the teacher's sample config. */
  workers: 2,
} as const;

/** Relative URLs of the pages under test (joined with baseURL). */
export const ROUTES = {
  home: '/index.php?route=common/home',
  login: '/index.php?route=account/login',
  register: '/index.php?route=account/register',
  account: '/index.php?route=account/account',
  forgotten: '/index.php?route=account/forgotten',
  contact: '/index.php?route=information/contact',
  cart: '/index.php?route=checkout/cart',
  /** iPhone is product_id 40 in the store's demo catalogue. */
  productIphone: '/index.php?route=product/product&product_id=40',
  search: (term: string) =>
    `/index.php?route=product/search&search=${encodeURIComponent(term)}`,
} as const;
