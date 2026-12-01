module.exports = {
  "extends": "standard",
  // Source is deliberately ES5: minified by uglify-js and shipped to older
  // Redmine installs, so `var` and longhand object literals stay.
  "rules": {
    "no-var": "off",
    "object-shorthand": "off",
  },
  "globals": {
    "$": "readonly",
    "localStorage": "readonly",
  },
  "ignorePatterns": [
    "/javascripts/",
  ],
};
