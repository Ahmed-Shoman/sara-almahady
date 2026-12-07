/* ===== Sara Alwahedy — custom homepage sections ===== */
(function(){
  function run(){
    if(window.__saDone)return;
    var main=document.getElementById('main-content');
    var header=document.querySelector('.store-header');
    if(!header)return;
    window.__saDone=true;

    /* fonts */
    if(!document.getElementById('sa-fonts')){
      var l=document.createElement('link');l.id='sa-fonts';l.rel='stylesheet';
      l.href='https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Tajawal:wght@400;500;700;800&family=Great+Vibes&display=swap';
      document.head.appendChild(l);
    }

    var IMG={
      logo:'https://cdn.files.salla.network/other/1767671972/73b505e9-0611-453e-97c8-4f1ff139e59c-standard.webp',
      family:'https://cdn.files.salla.network/other/1767671972/756b645e-cac3-4897-9e50-9b48539c19f2-standard.jpeg',
      flowerR:'https://cdn.files.salla.network/other/1767671972/fe23611f-7597-4ebb-b04f-745fdbdf68d8-standard.webp',
      flowerL:'https://cdn.files.salla.network/other/1767671972/9a1dd954-1cc1-400c-8e19-cf4a53db9568-standard.jpeg'
    };
    var WA='https://wa.me/966564121602';
    var CAT={
      mom:encodeURI('/كتب-الأمومة-والتربية/c1953957153'),
      kids:encodeURI('/كتب-وقصص-للأطفال/c447407648'),
      work:encodeURI('/الدورات-وورش-العمل/c1221445415')
    };
    var BOOK={url:encodeURI('/أمومة-بيضاء/p1178163609'),img:'https://cdn.salla.sa/YgoKDQ/835b480f-928f-47a2-b1eb-ba1de04f3b1f-666.40625x1000-SUhEqLsE5uR4sZSoNAyMhuMXNnT4LgcCrZdew9W2.jpg'};
    var REV='https://cdn.jsdelivr.net/gh/Ahmed-Shoman/sara-almahady@9a5ffb19bfd81d678a806f8a445999dbe843bbc6/img/';
    var REVIEWS=['04-review1','05-review2','06-review3','07-review4','08-review5'];
    /* category links are relative to the store root (works on the domain and on salla.sa/SaraAlwahedy) */
    var root=(document.querySelector('.store-header a.navbar-brand')||{}).getAttribute?document.querySelector('.store-header a.navbar-brand').getAttribute('href'):'/';
    root=(root||'/').replace(/\/$/,'');
    function u(p){return root+p;}

    var sprite='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
      '<symbol id="sa-moon" viewBox="0 0 64 64"><path d="M44 46a22 22 0 1 1-18-34 17 17 0 0 0 18 34z"/><path d="M48 14l1.6 4 4 1.6-4 1.6L48 25l-1.6-3.8-4-1.6 4-1.6z"/></symbol>'+
      '<symbol id="sa-heart" viewBox="0 0 64 64"><path d="M32 54S8 40 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 16-24 30-24 30z"/></symbol>'+
      '<symbol id="sa-abc" viewBox="0 0 64 64"><path d="M10 48V26a8 8 0 0 1 16 0v22M10 38h16"/><path d="M34 14v34M34 24c8-6 18-2 18 6s-10 12-18 6"/></symbol>'+
      '<symbol id="sa-chat" viewBox="0 0 64 64"><path d="M10 14h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H26l-10 8v-8h-6a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z"/><path d="M22 46v2a4 4 0 0 0 4 4h14l8 6v-6h4a4 4 0 0 0 4-4V32a4 4 0 0 0-4-4h-4"/></symbol>'+
      '<symbol id="sa-gift" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 13h18M12 8c-3 0-5-1-5-3s3-3 5 3c2-6 5-5 5-3s-2 3-5 3z"/></symbol>'+
      '<symbol id="sa-book" viewBox="0 0 64 64"><path d="M32 14c-6-4-14-5-22-4v38c8-1 16 0 22 4 6-4 14-5 22-4V10c-8-1-16 0-22 4z"/><path d="M32 14v38"/></symbol>'+
      '<symbol id="sa-truck" viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></symbol>'+
      '<symbol id="sa-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></symbol>'+
      '<symbol id="sa-ret" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v4h4"/></symbol>'+
      '<symbol id="sa-help" viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></symbol>'+
      '<symbol id="sa-cart" viewBox="0 0 24 24"><path d="M3 4h3l2.4 11h10.2l2-8H7"/><circle cx="10" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></symbol>'+
      '<symbol id="sa-wa" viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8.5 8.5 0 1 1 8.4 18.8z"/><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 .7c-1-.4-2-1.4-2.4-2.4l.7-1-1-2z"/></symbol>'+
      '<symbol id="sa-sparkle" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></symbol>'+
      '</defs></svg>';
    function ic(n,s){return '<svg class="i"'+(s?' style="'+s+'"':'')+'><use href="#sa-'+n+'"/></svg>';}
    function el(html){var d=document.createElement('div');d.innerHTML=html;return d.firstElementChild;}

    document.body.insertAdjacentHTML('afterbegin',sprite);

    /* announcement bar (all pages) */

    /* mobile bar (all pages) */
    if(document.body.classList.contains('index'))document.body.appendChild(el('<div class="sa sa-mbar"><a class="btn btn-p" href="'+u('/cart')+'">'+ic('cart','width:20px;height:20px')+'السلة</a><a class="btn btn-o" href="'+WA+'" target="_blank" rel="noopener">'+ic('wa','width:20px;height:20px')+'واتساب</a></div>'));
    if(document.body.classList.contains('index'))document.body.classList.add('has-sa-mbar');

    /* extra links in the main menu (desktop + mobile side menu) */
    var MENU=[['تعرّفي على سارة','/#sa-story'],['المشاركات واللقاءات','/#sa-meet']];
    var tries=0;(function addMenu(){
      var uls=document.querySelectorAll('ul.main-menu');var done=0;
      uls.forEach(function(ul){
        if(ul.querySelector('.sa-menu-link')){done++;return;}
        var mob=null,desk=null;
        [].slice.call(ul.children).forEach(function(li){var a=li.querySelector('a');if(!a||/\/offers$/.test(a.getAttribute('href')||''))return;if(/lg:hidden/.test(li.className))mob=li;else desk=li;});
        var tpls=[desk,mob].filter(Boolean);
        if(!tpls.length)return;
        tpls.forEach(function(tpl){
          MENU.forEach(function(m){
            var li=tpl.cloneNode(true);li.classList.add('sa-menu-link');
            li.querySelectorAll('ul,.sub-menu,button,svg,i').forEach(function(x){x.remove();});
            var a=li.querySelector('a');a.setAttribute('href',u(m[1]));a.textContent=m[0];
            ul.appendChild(li);
          });
        });
        done++;
      });
      if((done<uls.length||!uls.length)&&tries++<40)setTimeout(addMenu,250);
    })();

    if(!document.body.classList.contains('index')||!main)return;

    var first=main.querySelector('section.s-block');
    var end=document.getElementById('end_of_the_components');
    var products=main.querySelector('.s-block--best-offers');

    var hero=el('<section class="sa sa-hero"><div class="wrap g"><div class="tx">'+
      '<div class="sa-name">سارة الوحيدي</div><span class="eyebrow">أم، كاتبة، مدربة، وصانعة محتوى</span>'+
      '<h1>أشاركِك ما درستُه وتعلّمتُه واختبرتُه في <em>أمومتي</em>، وأكتب للصغار</h1>'+
      '<p class="lead">هنا تجدين كتبي عن الأمومة، وقصصي للصغار، ودورات وورش عمل أشاركك فيها ما تعلّمته وجرّبته.</p>'+
      '<div class="cta"><a class="btn btn-p" href="#sa-shop">'+ic('book')+'تصفّحي الكتب</a><a class="btn btn-o" href="'+u(CAT.work)+'">تفاصيل الورشات</a></div>'+
      '<div class="mini"><div>'+ic('truck')+'شحن سريع</div><div>'+ic('shield')+'دفع آمن</div><div>'+ic('ret')+'استبدال خلال 14 يوماً</div></div>'+
      '</div><div class="art"><div class="frame"><img src="'+IMG.logo+'" alt="Sara Alwahedy — عائلة تقرأ كتاباً مفتوحاً"></div>'+
      '</div></div></section>');

    function bundle(id,url,img,name,inc,price,old,save){
      return '<div class="sa-bdl">'+
        '<a class="sa-bdl-img" href="'+u(encodeURI(url))+'"><img loading="lazy" src="'+img+'" alt="'+name+'"><span class="sa-bdl-save">'+save+'</span></a>'+
        '<div class="sa-bdl-bd"><h3><a href="'+u(encodeURI(url))+'">'+name+'</a></h3><p>'+inc+'</p>'+
        '<div class="sa-bdl-pr"><b>'+price+' ر.س</b><s>'+old+' ر.س</s></div>'+
        '<button type="button" class="btn btn-p sa-bdl-add" data-id="'+id+'" data-url="'+u(encodeURI(url))+'">'+ic('cart')+'أضيفي الباقة إلى السلة</button></div></div>';
    }
    var bundles=el('<section class="sa sa-bundles" id="sa-bundles"><div class="wrap"><div class="head"><span class="eyebrow">باقات الكتب</span><h2>وفّري مع الباقات</h2></div><div class="sa-bdl-grid">'+
      bundle(1087899899,'/باقة-القصص-الثلاث/p1087899899','https://cdn.files.salla.network/other/1767671972/8702194a-9bb4-42a0-a6ed-def7589ca7ca-standard.webp','باقة القصص الثلاث','بيت بلا صوت · مذكرات ياسمين · سأظل أحبك للأبد','75','85','وفّري 10 ريال')+
      bundle(1820473029,'/باقة-الكتب-الأربعة/p1820473029','https://cdn.files.salla.network/other/1767671972/a4962950-7b5d-481b-8a79-af21d5bb4d43-standard.webp','باقة الكتب الأربعة','كل الكتب المتوفرة: أمومة بيضاء + القصص الثلاث','113','127','وفّري 14 ريال')+
      '</div></div></section>');
    bundles.addEventListener('click',function(e){
      var b=e.target.closest('.sa-bdl-add'); if(!b)return;
      e.preventDefault();
      if(window.salla&&salla.cart&&salla.cart.addItem){
        b.disabled=true;
        Promise.resolve(salla.cart.addItem(Number(b.dataset.id))).catch(function(){location.href=b.dataset.url;}).then(function(){b.disabled=false;});
      }else{location.href=b.dataset.url;}
    });

    var feat=el('<section class="sa sa-sec sa-feat"><div class="wrap"><div class="sa-feat-box">'+
      '<a class="sa-feat-img" href="'+u(BOOK.url)+'"><img src="'+BOOK.img+'" alt="كتاب أمومة بيضاء"></a>'+
      '<div class="sa-feat-tx"><span class="eyebrow">من مكتبة سارة</span><h2>أمومة بيضاء</h2>'+
      '<blockquote>هذا هو الكتاب الذي كنت أبحث عنه في أمومتي، وحين لم أجده كتبته. 🤍</blockquote>'+
      '<a class="btn btn-p" href="'+u(BOOK.url)+'">'+ic('book')+'تعرّفي على الكتاب</a></div></div></div></section>');

    function cat(href,bg,fg,icon,t,s){return '<a class="sa-cat" href="'+u(href)+'" style="--bg1:'+bg+';--fg1:'+fg+'"><div class="ph"><svg><use href="#sa-'+icon+'"/></svg></div><h3>'+t+'</h3><span>'+s+'</span></a>';}
    var cats=el('<section class="sa sa-sec" id="sa-cats"><div class="wrap"><div class="head"><span class="eyebrow">تسوّق بسهولة</span><h2>اختر ما يناسب عائلتك</h2><p>أقسام واضحة تختصر عليك الطريق إلى القصة أو الأداة المناسبة لعمر طفلك.</p></div><div class="sa-cats sa-cats-4">'+
      cat(CAT.mom,'#FDE7E9','#B04A66','heart','كتب الأمومة والتربية','رفيقكِ في رحلة الأمومة')+
      cat(CAT.kids,'#F4EBD9','#A67C37','moon','كتب وقصص للأطفال','قصص تقرئينها مع طفلك')+
      cat(CAT.work,'#E7EFE4','#5F7F5B','sparkle','الدورات وورش العمل','دورات وورش عمل أشاركك فيها ما تعلّمته')+
      cat('/#sa-meet','#FADDE3','#C0587A','chat','مشاركات ولقاءات','من المؤتمرات وحوارات البودكاست')+
      '</div></div></section>');

    var trust=el('<section class="sa sa-trust"><div class="wrap"><div class="sa-tg">'+
      '<div class="sa-tc"><div class="ti">'+ic('truck')+'</div><h3>شحن سريع</h3><p>توصيل لجميع مدن المملكة</p></div>'+
      '<div class="sa-tc"><div class="ti">'+ic('shield')+'</div><h3>دفع آمن</h3><p>بوابات دفع موثوقة وبياناتك محمية بالكامل</p></div>'+
      '<div class="sa-tc"><div class="ti">'+ic('ret')+'</div><h3>ضمان الاستبدال</h3><p>استبدال أو استرجاع خلال 14 يوماً في حال وجود عيب</p></div>'+
      '<div class="sa-tc"><div class="ti">'+ic('help')+'</div><h3>دعم يهتم بك</h3><p>فريقنا يجيبك عبر واتساب خلال ساعات العمل</p></div>'+
      '</div></div></section>');

    var story=el('<section class="sa sa-sec sa-story" id="sa-story"><div class="wrap g"><div class="pic"><div class="main"><img src="'+IMG.family+'" alt="عائلة سارة الوحيدي"></div><div class="stamp"><span class="script">with love</span><small>صُنع بحب للعائلة</small></div></div>'+
      '<div><span class="eyebrow">تعرّفي على سارة</span><h2>سارة عيسى الوحيدي</h2>'+
      '<p class="sa-degree">حاصلة على درجة الماجستير في تخصص (القيادة التربوية)</p>'+
      '<p>أنا أم، كاتبة، مدربة وصانعة محتوى، بدأتُ أكتب من أسئلةٍ رافقتني في أمومتي، ومن مواقف صغيرة مع أبنائي ظللت أفكّر فيها طويلًا حتى لو انتهت!</p>'+
      '<p>من هنا وُلد (أمومة بيضاء)، كان الكتاب الذي تمنّيت أن أجده في رحلتي كأم، وحين لم أجده كتبته بنفسي، وللصغار أكتب الحكايات التي أحبّ أن أقرأها معهم، نضحك، وأحيانًا نعيد نفس الصفحة التي أحبوها مرارًا، أحبّ هذا الوقت معهم إلى أن نطوي الكتاب، وأقبّلهم، وننام..</p>'+
      '<p>في هذه المكتبة أشارككِ كتبي وقصصي، وفي دوراتي وورش عملي نأخذ وقتًا لنفكّر معًا كيف نعين أنفسنا وأبناءنا على أن نكون صالحين مُصلحين وسعداء في الدارين..</p>'+
      '<p>هنا أيضًا تجدين مختارات من لقاءاتي في البودكاست ومشاركاتي في المؤتمرات، حيث تحدّثتُ عن التربية وأسئلةٍ نعيشها في بيوتنا كل يوم..</p>'+
      '<p class="sa-welcome">أهلًا بكِ في مكتبتي، في هذا الركن من بيتي، يسعدني أن يجد شيءٌ مما فكّرتُ فيه وكتبتُه مكانًا في بيتكِ وقلبكِ أيضًا. 🏠🫂💞</p>'+
      '<div class="sa-vals"><div>'+ic('book')+'محتوى هادف</div><div>'+ic('heart')+'قيم أصيلة</div><div>'+ic('sparkle')+'جودة مختارة</div></div>'+
      '<span class="script sign">Sara</span></div></div></section>');

    var MEET='https://cdn.jsdelivr.net/gh/Ahmed-Shoman/sara-almahady@c0f92a68529286263422035e0b3b78d194cc653a/img/';
    var MEET2='https://cdn.jsdelivr.net/gh/Ahmed-Shoman/sara-almahady@d4f49b5d5074a8bc3781ef91fe875e21af183d7b/img/';
    var MEET3='https://cdn.jsdelivr.net/gh/Ahmed-Shoman/sara-almahady@3b9dbdad446666afa3934a1b06cd00371ccc0917/img/';
    var MEETS=[[MEET2+'30-tahliya.png','لقاء شهر التحلية — أ. سارة الوحيدي'],[MEET2+'31-handasa-zoom.png','لقاء هندسة الأسرة — أ. سارة الوحيدي'],[MEET3+'32-podcast-devices.png','بودكاست يدي بيدك — كيف نجعل من استخدام الأجهزة الإلكترونية نعمة وليس نقمة؟'],[MEET+'21-podcast.jpg','بودكاست يدي بيدك — كيف نساعد أبناءنا في التخطيط ووضع أهداف حياتية؟'],[MEET+'22-conf-2025a.jpg','مؤتمر الاتصال والتواصل الأسري 2025'],[MEET+'23-conf-2025b.jpg','مؤتمر الاتصال والتواصل الأسري 2025'],[MEET+'24-conf-2026.jpg','مؤتمر المسؤولية الواعية 2026']];
    var meet=el('<section class="sa sa-sec sa-said sa-meet" id="sa-meet"><div class="wrap"><div class="head"><span class="eyebrow">من حضوري ومشاركاتي</span><h2>لقاءات ومشاركات</h2><p>مختارات من مشاركاتي في المؤتمرات وحواراتي في البودكاست حول التربية والحياة الأسرية..</p></div><div class="sa-said-row">'+
      MEETS.map(function(m){return '<a class="sa-said-card" href="'+m[0]+'" target="_blank" rel="noopener"><img loading="lazy" src="'+m[0]+'" alt="'+m[1]+'"></a>';}).join('')+
      '</div></div></section>');

    var said=el('<section class="sa sa-sec sa-said" id="sa-said"><div class="wrap"><div class="head"><span class="eyebrow">آراء القارئات</span><h2>قالوا عن «أمومة بيضاء»</h2><p>رسائل وصلتنا من أمهات قرأن الكتاب، كما شاركنها معنا.</p></div><div class="sa-said-row">'+
      REVIEWS.map(function(n){return '<a class="sa-said-card" href="'+REV+n+'.jpg" target="_blank" rel="noopener"><img loading="lazy" src="'+REV+n+'.jpg" alt="رأي قارئة عن كتاب أمومة بيضاء"></a>';}).join('')+
      '</div></div></section>');

    function q(s,a,o){return '<details'+(o?' open':'')+'><summary>'+s+'</summary><p>'+a+'</p></details>';}
    var faq=el('<section class="sa sa-sec" id="sa-faq"><div class="wrap"><div class="head"><span class="eyebrow">نجيبك قبل أن تسأل</span><h2>الأسئلة الشائعة</h2></div><div class="sa-fq">'+
      q('كم تستغرق مدة التوصيل؟','يصل الطلب عادةً خلال 2 إلى 5 أيام عمل بحسب مدينتك، وتصلك رسالة برقم تتبع الشحنة فور خروج الطلب من عندنا.',1)+
      q('هل يمكنني استبدال المنتج أو إرجاعه؟','نعم، خلال 14 يوماً من الاستلام في حال وجود عيب في الطباعة أو خطأ في الطلب، بشرط أن يكون المنتج بحالته الأصلية.')+
      q('ما طرق الدفع المتاحة؟','تظهر لك جميع طرق الدفع المتاحة عند إتمام الطلب، وكلها عبر بوابات دفع آمنة ومشفّرة.')+
      '</div></div></section>');

    var news=el('<section class="sa sa-news"><div class="wrap"><div class="box"><img class="f1" src="'+IMG.flowerR+'" alt=""><img class="f2" src="'+IMG.flowerL+'" alt="">'+
      '<span class="eyebrow">انضمّ إلى عائلتنا</span><h2>نسعد بتواصلك معنا</h2><p>اسألينا عن القصة المناسبة لعمر طفلك، وسنرد عليك عبر واتساب.</p>'+
      '<a class="btn btn-p" href="'+WA+'" target="_blank" rel="noopener">'+ic('wa')+'راسلينا على واتساب</a></div></div></section>');

    /* placement */
    var anchor=first||end;
    main.insertBefore(hero,anchor);
    main.insertBefore(bundles,anchor);
    main.insertBefore(feat,anchor);
    main.insertBefore(cats,anchor);
    /* keep the picks slider on the first card (ورشة طفلي كاتب) — no autoplay */
    var st=0;(function stopAuto(){
      var sw=document.querySelector('.s-block--best-offers .swiper');var x=sw&&sw.swiper;
      if(x){if(x.autoplay&&x.autoplay.stop)x.autoplay.stop();x.slideTo(0,0);return;}
      if(st++<40)setTimeout(stopAuto,250);
    })();
    if(products){
      var sh=document.createElement('span');sh.id='sa-shop';products.parentNode.insertBefore(sh,products);
      products.parentNode.insertBefore(trust,products.nextSibling);
    }else{
      var shop=document.createElement('span');shop.id='sa-shop';main.insertBefore(shop,anchor);
      main.insertBefore(trust,anchor);
    }
    var tail=end||null;
    main.insertBefore(story,tail);
    main.insertBefore(meet,tail);
    main.insertBefore(said,tail);
    main.insertBefore(faq,tail);
    main.insertBefore(news,tail);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
