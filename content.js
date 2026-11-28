// Front-end instances
const MAPPING = {
  'x.com': 'ruf.st',
  'reddit.com': 'redlib.catsarch.com',
};

(() => {
  'use strict';

  let replacement = ((hostname) => {
    for (const old of Object.keys(MAPPING)) {
      if (hostname.endsWith(old) && (hostname.length == old.length || hostname.at(-(old.length + 1)) == '.')) {
        return MAPPING[old];
      }
    }
    return null;
  })(window.location.hostname);

  if (replacement == null) {
    return;
  }
  
  window.location.replace(window.location.href.replace(window.location.hostname, replacement));
})();
