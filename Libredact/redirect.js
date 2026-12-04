// Front-end instances
const MAPPING = {
  'x.com': 'nitter.catsarch.com',
  'reddit.com': 'redlib.catsarch.com',
  'fandom.com': 'breezewiki.com',
};

(() => {
  'use strict';

  const [old, repl] = ((hostname) => {
    for (const old of Object.keys(MAPPING)) {
      if (hostname.endsWith(old)) {
        const repl = MAPPING[old];
        if (hostname.length == old.length) {
          return [old, repl];
          } else if (hostname.at(-(old.length + 1)) == '.') {
          return ['.' + old, '.' + repl];
        }
      }
    }
    return [null, null];
  })(window.location.hostname);

  if (repl == null) {
    return;
  }

  window.location.replace(window.location.href.replace(old, repl));
})();
