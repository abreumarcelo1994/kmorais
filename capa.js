/* Capa nova. Para desfazer, apague a linha do capa.js no index.html.
   Sua foto: arquivo "capa.jpg" na mesma pasta do index.html. */
(function () {
  var hero = document.querySelector('.hero');
  if (!hero) return;

  var fonte = document.createElement('link');
  fonte.rel = 'stylesheet';
  fonte.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap';
  document.head.appendChild(fonte);

  var css = document.createElement('style');
  css.textContent = [
    '.site-header{transform:none!important;opacity:1!important}',
    '.site-header .brand{font:700 22px Poppins,sans-serif!important;color:#8f0d12!important;letter-spacing:0!important}',
    '.hero{display:block!important;padding:0!important;max-width:none!important;background:#fbf7f2!important}',
    '.hero>:not(.kc){display:none!important}',
    '.kc{display:grid;grid-template-columns:1.6fr 1fr;min-height:640px;font-family:Poppins,sans-serif;color:#2a1c14}',
    '.kc-texto{padding:120px 40px 60px 7vw;align-self:center}',
    '.kc-topo{font-size:12px;letter-spacing:.28em;text-transform:uppercase;margin:0 0 18px}',
    '.kc h1{font:700 clamp(34px,4.4vw,56px)/1.25 Poppins,sans-serif!important;text-transform:none!important;letter-spacing:-.01em!important;color:#2a1c14!important;margin:0 0 22px!important}',
    '.kc h1 span{color:#8f0d12}',
    '.kc .kc-sub{font-size:16px!important;line-height:1.7;max-width:560px!important;color:#2a1c14!important;margin:0 0 24px!important}',
    '.kc-tags span{display:inline-block;border:1px solid #8f0d12;color:#8f0d12;border-radius:30px;padding:6px 18px;margin:0 10px 10px 0;font-size:14px}',
    '.kc-botoes{margin-top:22px}',
    '.kc-botoes a{display:inline-block;border-radius:30px;padding:12px 28px;margin:0 12px 10px 0;font-size:14px;font-weight:700;text-decoration:none;background:#8f0d12;color:#fff}',
    '.kc-botoes a+a{background:#d3e4f3;color:#2a1c14}',
    '.kc-lado{background:repeating-linear-gradient(90deg,#d3e4f3 0 16px,#e2eef8 16px 32px);display:flex;align-items:center;justify-content:center;padding:100px 30px 50px}',
    '.kc-foto{width:100%;max-width:340px;aspect-ratio:2/3;background:#c5d8ea;display:flex;align-items:center;justify-content:center;font-size:14px;overflow:hidden}',
    '.kc-foto img{width:100%;height:100%;object-fit:cover;display:block}',
    '@media(max-width:800px){.kc{grid-template-columns:1fr}.kc-texto{padding:110px 22px 40px}.kc-lado{padding:30px}.kc-foto{max-width:280px}}'
  ].join('');
  document.head.appendChild(css);

  var marca = document.querySelector('.site-header .brand');
  if (marca) marca.textContent = 'Kelly Morais';

  var tituloOriginal = hero.querySelector('#hero-title');
  if (tituloOriginal) tituloOriginal.removeAttribute('id');

  var box = document.createElement('div');
  box.className = 'kc';
  box.innerHTML =
    '<div class="kc-texto"><p class="kc-topo" data-cms-copy="hero.eyebrow">Creator UGC &middot; São Paulo</p>' +
    '<h1 id="hero-title" data-cms-copy="hero.title">Conteúdo leve,<br><span>que conecta e vende.</span></h1>' +
    '<p class="kc-sub" data-cms-copy="hero.text">UGC com a visão de quem vive o marketing de e-commerce e um roteiro pensado para a sua campanha performar.</p>' +
    '<div class="kc-tags"><span data-cms-copy="hero.tag.brands">+30 marcas</span><span data-cms-copy="hero.tag.tiktok">31k no TikTok</span><span data-cms-copy="hero.tag.strategy">Visão de e-commerce</span></div>' +
    '<div class="kc-botoes"><a href="#trabalhos" data-cms-copy="hero.workCta">Ver trabalhos</a><a href="#contato" data-open-contact="" data-cms-copy="hero.contactCta">Falar comigo</a></div></div>' +
    '<div class="kc-lado"><div class="kc-foto"><img src="capa.jpg" alt="Kelly Morais"></div></div>';
  var foto = box.querySelector('img');
  foto.onerror = function () { foto.parentNode.textContent = 'coloque o arquivo capa.jpg'; };
  hero.appendChild(box);

  if (window.kmCMS && window.kmCMS.data && window.kmCMS.data.siteCopy &&
      typeof window.kmApplySiteCopyToDocument === 'function') {
    window.kmApplySiteCopyToDocument(window.kmCMS.data.siteCopy);
  }
})();
