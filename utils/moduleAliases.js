// Maps 'cheerio-without-node-native' (used by the cb providers, not an installed dep)
// onto the regular 'cheerio' package so require() never throws at cold start.
const Module = require('module');
const ALIASES = { 'cheerio-without-node-native': 'cheerio' };
const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
    if (ALIASES[request]) request = ALIASES[request];
    return origResolve.call(this, request, ...rest);
};
