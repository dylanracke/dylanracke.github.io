// Turns ```mermaid code blocks into diagrams.
// Nothing loads unless a page actually has one. If the diagram library
// can't load, the code block stays on the page as plain text.
(function () {
  var found = document.querySelectorAll('div.language-mermaid, pre > code.language-mermaid');
  if (!found.length) return;

  var swaps = [];
  found.forEach(function (el) {
    var isCode = el.tagName === 'CODE';
    var holder = isCode ? el.parentNode : el;
    var code = isCode ? el : el.querySelector('code');
    if (!code) return;
    var pre = document.createElement('pre');
    pre.className = 'mermaid';
    pre.textContent = code.textContent;
    swaps.push([holder, pre]);
  });

  var script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/mermaid@12.4.1/dist/mermaid.min.js';
  script.onload = function () {
    swaps.forEach(function (pair) {
      pair[0].parentNode.replaceChild(pair[1], pair[0]);
    });
    window.mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      fontFamily: 'B612, system-ui, sans-serif',
      themeVariables: {
        primaryColor: '#ebf0e8',
        primaryBorderColor: '#0f3d2e',
        primaryTextColor: '#18231f',
        lineColor: '#0f3d2e',
        secondaryColor: '#f6f8f4',
        tertiaryColor: '#ffffff'
      }
    });
    window.mermaid.run({ nodes: document.querySelectorAll('pre.mermaid') });
  };
  document.head.appendChild(script);
})();
