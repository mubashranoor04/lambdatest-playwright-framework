/**
 * The site writes URLs such as  ?route=product%2Fsearch  (slash encoded as %2F)
 * in some places and  ?route=product/search  in others.
 * This helper builds a regular expression that accepts both forms.
 *
 *   urlFor('account/login')  ->  /route=account(?:\/|%2F)login/i
 */
export function urlFor(route: string): RegExp {
  return new RegExp(`route=${route.split('/').join('(?:/|%2F)')}`, 'i');
}
