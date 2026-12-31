// Harmless test script: shows a message only. Reads nothing else, sends nothing.
if (!document.getElementById('qa-test')) {
  const d = document.createElement('div');
  d.id = 'qa-test';
  d.style.cssText = 'position:fixed;z-index:2147483647;top:120px;left:20%;width:60%;padding:24px;background:#fff;border:4px solid red;font:18px sans-serif;color:#000';
  d.textContent = 'QA test: script from ' + new URL(import.meta.url).host + ' is running in ' + window.location.origin;
  document.documentElement.append(d);
  setTimeout(() => alert('QA test: ' + document.domain), 500);
}
