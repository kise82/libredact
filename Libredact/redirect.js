// Front-end instances
const MAPPING = {
  'x.com': 'nitter.catsarch.com',
  'reddit.com': 'redlib.catsarch.com',
  'fandom.com': 'breezewiki.com',
};

(() => {
  'use strict';

  const url = new URL(window.location.href);
  let new_hostname = ((hostname) => {
    for (const old of Object.keys(MAPPING)) {
      if (hostname.endsWith(old) && (hostname.length == old.length || hostname.at(-(old.length + 1)) == '.')) {
        return hostname.slice(0, -old.length) + MAPPING[old];
      }
    }
    return null;
  })(url.hostname);

  if (new_hostname == null) {
    return;
  } else if (new_hostname.startsWith('www.')) {
    new_hostname = new_hostname.substr(4);
  }

  url.hostname = new_hostname;
  window.location.replace(url.toString());
})();
