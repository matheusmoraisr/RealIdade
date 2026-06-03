var WA = '+5521983528040';
  var WA_GEN = encodeURIComponent('Olá, vim do site da MHX Imports e tenho interesse em saber mais.');
  function waUrl(name) {
    if (!name) return 'https://wa.me/' + WA + '?text=' + WA_GEN;
    return 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Olá, vim pelo site da MHX Imports e estou interessado em ' + name + ' e aproveitar meus R$50 de bônus de primeira compra.');
  }
  function navigate(page) {
    document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
    document.getElementById('page-' + page).classList.add('active');
    document.getElementById('mobile-menu').classList.remove('open');
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('[data-nav]').forEach(function(link) {
    link.addEventListener('click', function() {
      navigate(link.dataset.nav);
    });
  });
  document.getElementById('menu-btn').addEventListener('click', function() {
    document.getElementById('mobile-menu').classList.toggle('open');
  });
  var gWa = waUrl(null);
  ['wa-header','wa-float','footer-wa','footer-wa2','footer-contact','under-cta','esporte-cta','ver-todos'].forEach(function(id) {
    var el = document.getElementById(id); if (el) el.href = gWa;
  });
  var FEATURED = [
    {img:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',title:'Camiseta Branca, Manga longa Preta, Chrome Hearts',cat:'Underground',old:'R$ 597,00',price:'R$ 449,90'},
    {img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',title:'Camisa Travis Scott x Barcelona Retrô 2001',cat:'Underground',old:'R$ 547,00',price:'R$ 449,90'},
    {img:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',title:'Camisa Supreme Manga Longa',cat:'Underground',old:'R$ 449,90',price:'R$ 349,90'}
  ];
  var ESPORTE = [
    {img:'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&q=80',title:'Brasil 26 Copa do Mundo, Amarela',cat:'Esporte',old:'R$ 297,00',price:'R$ 249,90'},
    {img:'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80',title:'Brasil 26 Copa do Mundo, Azul',cat:'Esporte',old:'R$ 297,00',price:'R$ 249,90'},
    {img:'https://images.unsplash.com/photo-1516802273409-68526ee1bdd6?w=600&q=80',title:'Camisa Jogador, Vasco 26 Preta (Casa)',cat:'Esporte',old:'R$ 274,90',price:'R$ 224,90'},
    {img:'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600&q=80',title:'Camisa Jogador, Vasco 26 Branca (Visitante)',cat:'Esporte',old:'R$ 274,90',price:'R$ 224,90'},
    {img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',title:'Camisa de Treino Vasco 26',cat:'Esporte',old:'R$ 274,90',price:'R$ 224,90'}
  ];
  var PREORDER = [
    {img:'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=600&q=80',title:'Flamengo Jogador 26 (Casa)',cat:'Esporte',old:'R$ 274,90',price:'R$ 224,90'}
  ];
  var COMING = [
    {img:'https://images.unsplash.com/photo-1543652711-77eeb35ae548?w=600&q=80',title:'Sneakers Premium',cat:'Calçados',price:'Sob consulta',soon:true},
    {img:'https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&q=80',title:'Acessórios de Luxo',cat:'Acessórios',price:'Sob consulta',soon:true},
    {img:'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?w=600&q=80',title:'Peças de Luxo',cat:'Luxo',price:'Sob consulta',soon:true},
    {img:'https://images.unsplash.com/photo-1759563871375-a728c4e7218d?w=600&q=80',title:'Marcas',cat:'Marcas',price:'Sob consulta',soon:true}
  ];
  var CATEGORIES = [
    {img:'https://images.unsplash.com/photo-1772311992807-0a82a1ee93e5?w=600&q=80',title:'Streetwear'},
    {img:'https://images.unsplash.com/photo-1695459468644-717c8ae17eed?w=600&q=80',title:'Sneakers'},
    {img:'https://images.unsplash.com/photo-1762513461072-5008c7f6511d?w=600&q=80',title:'Acessórios Premium'}
  ];
  function cardHTML(p) {
    var ov = p.soon ? '<div class="card-overlay"><b>Em breve...</b><small>Faça o pedido para sua peça de interesse e encomende.</small></div>' : '';
    var op = p.old ? '<span class="card-old">'+p.old+'</span>' : '';
    return '<a class="product-card" href="'+waUrl(p.title)+'" target="_blank" rel="noopener noreferrer">'+
      '<div class="card-img"><img src="'+p.img+'" alt="'+p.title+'" loading="lazy">'+ov+'</div>'+
      '<p class="card-cat">'+p.cat+'</p><p class="card-title">'+p.title+'</p>'+
      '<div class="card-price">'+op+'<span class="card-new">'+p.price+'</span></div></a>';
  }
  function catHTML(c) {
    return '<div class="cat-card"><div class="cat-img"><img src="'+c.img+'" alt="'+c.title+'" loading="lazy">'+
      '<div class="cat-top"><span>Em breve...</span></div>'+
      '<div class="cat-bottom"><h3>'+c.title+'</h3></div></div></div>';
  }
  document.getElementById('featured-grid').innerHTML = FEATURED.map(cardHTML).join('');
  document.getElementById('coming-grid').innerHTML   = ESPORTE.map(cardHTML).join('');
  document.getElementById('more-grid').innerHTML     = COMING.map(cardHTML).join('');
  document.getElementById('cat-grid').innerHTML      = CATEGORIES.map(catHTML).join('');
  document.getElementById('under-grid').innerHTML    = FEATURED.map(cardHTML).join('');
  document.getElementById('esporte-grid').innerHTML  = ESPORTE.map(cardHTML).join('');
  document.getElementById('preorder-grid').innerHTML = PREORDER.map(cardHTML).join('');
