// Viewer-request function for the CloudFront distribution that serves https://phishfoe.com.
// Permanently redirects the old https://learn.phishfoe.com address.
// Runtime: cloudfront-js-1.0 (ES5 only).
var OLD_HOST = 'learn.phishfoe.com';
var NEW_ORIGIN = 'https://phishfoe.com';

function buildQuery(qs) {
  var parts = [];
  for (var key in qs) {
    if (key === 'moved') continue;
    var p = qs[key];
    if (p.multiValue && p.multiValue.length) {
      for (var i = 0; i < p.multiValue.length; i++) {
        parts.push(key + '=' + p.multiValue[i].value);
      }
    } else {
      parts.push(p.value === '' ? key : key + '=' + p.value);
    }
  }
  parts.push('moved=1');
  return '?' + parts.join('&');
}

function handler(event) {
  var request = event.request;
  var uri = request.uri;
  var host = request.headers.host ? request.headers.host.value.toLowerCase() : '';

  if (host === OLD_HOST) {
    // Old installs still check /sw.js for updates; hand them a
    // self-unregistering worker instead of a (rejected) redirect.
    if (uri === '/sw.js') {
      request.uri = '/sw-retire.js';
      return request;
    }
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: NEW_ORIGIN + uri + buildQuery(request.querystring || {}) },
        'cache-control': { value: 'max-age=86400' }
      }
    };
  }

  // phishfoe.com -- SPA routing (unchanged behavior).
  // Skip the root and anything with a file extension.
  if (uri === '/' || uri.indexOf('.') !== -1) {
    return request;
  }
  // Normalize a single trailing slash so /scams/ rewrites like /scams.
  if (uri.charAt(uri.length - 1) === '/') {
    uri = uri.slice(0, -1);
    if (uri === '') {
      return request;
    }
  }
  request.uri = uri + '/index.html';
  return request;
}
