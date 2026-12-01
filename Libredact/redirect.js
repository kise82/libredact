// Front-end instances
const MAPPING = {
  'x.com': 'nitter.catsarch.com',
  'reddit.com': 'redlib.catsarch.com',
};

(() => {
  'use strict';

  const url = new URL(window.location.href);
  const replacement = ((hostname) => {
    for (const old of Object.keys(MAPPING)) {
      if (hostname.endsWith(old) && (hostname.length == old.length || hostname.at(-(old.length + 1)) == '.')) {
        return MAPPING[old];
      }
    }
    return null;
  })(url.hostname);

  if (replacement == null) {
    return;
  }

  url.hostname = replacement;
  window.location.replace(url.toString());
})();
