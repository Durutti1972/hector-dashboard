(function () {
  const KEY = 'torc-homepage-theme';
  const themes = {
    slate:    '#0f172a',
    midnight: '#020617',
    purple:   '#241b3a',
    violet:   '#2e1065',
    green:    '#0c2418',
    forest:   '#052e16',
    teal:     '#042f2e',
    amber:    '#2a1c08',
    rust:     '#431407',
    red:      '#450a0a',
    pink:     '#2e1224',
    rose:     '#4c0519',
    brown:    '#292524',
    grey:     '#27272a',
    black:    '#000000',
    sunset:   'linear-gradient(135deg,#7c2d12,#831843)',
    ocean:    'linear-gradient(135deg,#0c4a6e,#134e4a)',
    grape:    'linear-gradient(135deg,#581c87,#1e3a8a)',
    aurora:   'linear-gradient(135deg,#052e16,#164e63,#312e81)',
    ember:    'linear-gradient(135deg,#450a0a,#7c2d12,#713f12)',
    candy:    'linear-gradient(135deg,#831843,#581c87)',
    steel:    'linear-gradient(135deg,#111827,#374151)',
    moss:     'linear-gradient(135deg,#1a2e05,#365314)',
    plum:     'linear-gradient(135deg,#3b0764,#701a75)'
  };
  const style = document.createElement('style');
  document.head.appendChild(style);
  function apply(name) {
    const bg = themes[name] || themes.slate;
    style.textContent =
      'body, #__next, main { background: ' + bg + ' !important; background-image: ' +
      (bg.indexOf('gradient') > -1 ? bg : 'none') + ' !important; background-attachment: fixed !important; }';
    localStorage.setItem(KEY, name);
  }
  const btn = document.createElement('button');
  btn.textContent = '⚙';
  btn.style.cssText = 'position:fixed;bottom:16px;right:16px;z-index:9999;width:44px;height:44px;border-radius:50%;border:none;background:#1e293b;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.5)';
  const panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;bottom:70px;right:16px;z-index:9999;background:#1e293b;color:#fff;padding:14px;border-radius:12px;display:none;box-shadow:0 4px 20px rgba(0,0,0,.6);font-family:sans-serif;max-width:230px';
  panel.innerHTML = '<div style="margin-bottom:8px;font-weight:bold">Torc settings</div>';
  Object.keys(themes).forEach(function (name) {
    const s = document.createElement('button');
    s.title = name;
    s.style.cssText = 'width:32px;height:32px;border-radius:50%;border:2px solid #fff;margin:3px;cursor:pointer;background:' + themes[name];
    s.onclick = function () { apply(name); };
    panel.appendChild(s);
  });
  btn.onclick = function () {
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  };
  document.body.appendChild(btn);
  document.body.appendChild(panel);
  apply(localStorage.getItem(KEY) || 'slate');
})();

// Optional watermark: only appears if you drop your own image at config/images/torc.png
(function(){var img=new Image();img.onload=function(){var w=document.createElement("div");w.style.cssText="position:fixed;right:-40px;bottom:-40px;width:340px;height:340px;background:url(/images/torc.png) center/contain no-repeat;opacity:.07;pointer-events:none;z-index:0;filter:grayscale(40%)";document.body.appendChild(w);};img.src="/images/torc.png";var g=document.createElement("div");g.textContent="🐗 torc woz ere — bear night at the Eagle, bring poppers";g.style.cssText="position:fixed;left:10px;bottom:6px;font-size:10px;color:rgba(255,255,255,.28);z-index:1;pointer-events:none;font-family:monospace;transform:rotate(-1.5deg)";document.body.appendChild(g);})();
