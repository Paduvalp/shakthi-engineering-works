(function(){
  var WHATSAPP='918880815556';            // change the WhatsApp number here
  var OXIDE='#A33428';
  var COLOURS={'red oxide':OXIDE,'black':'#23242C','grey':'#68707E'};
  var SIZES={gate:{w:[4,16,10],h:[4,8,6],name:'Main gate'},window:{w:[2,8,5],h:[2,6,4],name:'Window grill'},railing:{w:[4,20,12],h:[2.5,4,3],name:'Railing'}};
  var $=function(id){return document.getElementById(id)};
  var n=function(v){return Math.round(v*10)/10};
  var clip=0,K=1;                         // K thins the lines for the highlight pass
  function wa(msg){return 'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg)}

  /* ---------- Drawing steel ---------- */
  function line(a,b,c,d,s){return '<path d="M'+n(a)+' '+n(b)+'L'+n(c)+' '+n(d)+'" stroke-width="'+n(s*K)+'"/>'}
  function box(x,y,w,h,s){return '<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="none" stroke-width="'+n(s*K)+'"/>'}
  function fill(p,x,y,w,h,ft,s){
    var o='',i,count=Math.max(2,Math.round(w/(ft*.42))),gap=w/count;
    if(p==='chevron'){
      var id='c'+(++clip),mid=x+w/2,step=Math.max(ft*.5,s*2.6),rise=w/2*.75;
      o+='<clipPath id="'+id+'"><rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'"/></clipPath><g clip-path="url(#'+id+')">';
      for(i=y-rise;i<y+h+rise;i+=step)o+=line(mid,i+rise,x,i,s)+line(mid,i+rise,x+w,i,s);
      return o+'</g>'+line(mid,y,mid,y+h,s*1.2);
    }
    for(i=1;i<count;i++)o+=line(x+gap*i,y,x+gap*i,y+h,s);
    if(p==='ladder'){
      var row=Math.min(gap,h/6);
      [.16,.5,.84].forEach(function(f){o+=line(x,y+h*f-row/2,x+w,y+h*f-row/2,s)+line(x,y+h*f+row/2,x+w,y+h*f+row/2,s)});
    }else o+=line(x,y+h*.5,x+w,y+h*.5,s*1.2);
    return o;
  }
  function leaf(p,x,y,w,H,ft,f,s){
    var sheet=H*.3,o='';
    if(K===1)o+='<rect x="'+n(x)+'" y="'+n(y+H-sheet)+'" width="'+n(w)+'" height="'+n(sheet)+'" fill="currentColor" stroke="none"/>';
    return o+fill(p,x,y,w,H-sheet,ft,s)+box(x+f/2,y+f/2,w-f,H-f,f)+line(x,y+H-sheet,x+w,y+H-sheet,f);
  }
  function piece(t,p,x,y,W,H,ft){
    var f=Math.max(5,Math.min(10,ft*.17)),s=Math.max(2.4,Math.min(5.5,ft*.08)),o='',b;
    if(t==='gate'){
      var leaves=W/ft>5?2:1,g=5,lw=(W-g*(leaves-1))/leaves,post=f*1.8;
      for(b=0;b<leaves;b++)o+=leaf(p,x+b*(lw+g),y,lw,H,ft,f,s);
      o+=line(x-post/2-3,y-10,x-post/2-3,y+H+6,post)+line(x+W+post/2+3,y-10,x+W+post/2+3,y+H+6,post);
      if(leaves===2)o+=line(x+lw-f*1.6,y+H*.46,x+lw+g+f*1.6,y+H*.46,f);
    }else if(t==='railing'){
      var bays=Math.max(1,Math.round(W/ft/4)),bw=W/bays,low=H*.1;
      for(b=0;b<bays;b++)o+=fill(p,x+b*bw,y,bw,H-low,ft,s);
      for(b=0;b<=bays;b++)o+=line(x+b*bw,y,x+b*bw,y+H,f);
      o+=line(x,y+H-low,x+W,y+H-low,f*.8)+line(x-10,y,x+W+10,y,f*1.6);
    }else{
      o+=fill(p,x,y,W,H,ft,s)+box(x+f/2,y+f/2,W-f,H-f,f);
      [[x,y+H*.2,-1],[x,y+H*.8,-1],[x+W,y+H*.2,1],[x+W,y+H*.8,1]].forEach(function(l){o+=line(l[0],l[1],l[0]+12*l[2],l[1],f)});
    }
    return o;
  }
  // Steel, then a thin highlight so the bars read as round
  function steel(make,colour){
    var c=colour||'currentColor',o='<g style="color:'+c+'" stroke="'+c+'">'+make()+'</g>';
    K=.26;o+='<g stroke="#fff" opacity=".3" transform="translate(-.6 -.8)">'+make()+'</g>';K=1;
    return o;
  }
  /* ---------- Home: banner slider ---------- */
  var slider=$('slider');
  if(slider){
    var slides=[].slice.call(slider.querySelectorAll('.slide')),tabs=[].slice.call(slider.querySelectorAll('.tab')),play=$('play');
    var cur=0,timer,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches;
    var go=function(i){
      cur=(i+slides.length)%slides.length;
      slides.forEach(function(e,k){e.classList.toggle('on',k===cur)});
      tabs.forEach(function(e,k){e.setAttribute('aria-current',k===cur)});
      run();
    };
    var run=function(){clearTimeout(timer);if(playing)timer=setTimeout(function(){go(cur+1)},6000)};
    var label=function(){play.setAttribute('aria-label',playing?'Pause slides':'Play slides');play.innerHTML=playing?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>'};
    tabs.forEach(function(e,k){e.addEventListener('click',function(){go(k)})});
    $('prev').addEventListener('click',function(){go(cur-1)});
    $('next').addEventListener('click',function(){go(cur+1)});
    play.addEventListener('click',function(){playing=!playing;label();run()});
    slider.addEventListener('focusin',function(){clearTimeout(timer)});
    slider.addEventListener('focusout',run);
    var x0=null;
    slider.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    slider.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(cur+(d<0?1:-1))});
    label();go(0);
  }

  /* ---------- Gallery: filters and full-screen view ---------- */
  var grid=$('grid');
  if(grid){
    var items=[].slice.call(grid.querySelectorAll('button')),box=$('lightbox'),at=0,kind='all',PAGE=24,limit=PAGE,more=$('more');
    var shown=function(){return items.filter(function(e){return kind==='all'||e.dataset.kind===kind})};
    var paint=function(){
      var l=shown();
      items.forEach(function(e){e.hidden=true});
      l.slice(0,limit).forEach(function(e){e.hidden=false});
      more.hidden=l.length<=limit;
    };
    more.addEventListener('click',function(){var first=shown()[limit];limit+=PAGE;paint();if(first)first.focus({preventScroll:true})});
    var view=function(i){
      var l=shown();at=(i+l.length)%l.length;
      var im=l[at].querySelector('img'),t=l[at].querySelector('span').textContent;
      $('big').src=im.dataset.full||im.src;$('big').alt=im.alt;$('lb-title').textContent=t;
      $('lb-ask').href=wa('Hello Shakthi Engineering Works, I would like something like this from your gallery.\nDesign: '+t+'\nPhoto: '+$('big').src+'\nSize: \nMy area: ');
    };
    document.querySelectorAll('.filters button').forEach(function(b){b.addEventListener('click',function(){
      document.querySelectorAll('.filters button').forEach(function(o){o.setAttribute('aria-pressed',o===b)});
      kind=b.dataset.show;limit=PAGE;paint();
      grid.classList.toggle('few',b.dataset.show!=='all');
    })});
    items.forEach(function(e){e.addEventListener('click',function(){view(shown().indexOf(e));box.showModal()})});
    paint();
    $('lb-prev').addEventListener('click',function(){view(at-1)});
    $('lb-next').addEventListener('click',function(){view(at+1)});
    $('lb-close').addEventListener('click',function(){box.close()});
    box.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')view(at-1);if(e.key==='ArrowRight')view(at+1)});
  }

  /* ---------- Home: planner ---------- */
  var form=$('planner');
  if(form){
    var W=$('w'),H=$('h');
    var feet=function(v){var i=Math.round((v%1)*12);return Math.floor(v)+' ft'+(i?' '+i+' in':'')};
    var pick=function(k){return form.querySelector('[name='+k+']:checked').value};
    var limits=function(){var z=SIZES[pick('type')];[[W,z.w],[H,z.h]].forEach(function(r){r[0].min=r[1][0];r[0].max=r[1][1];r[0].value=r[1][2]})};
    var draw=function(){
      var t=pick('type'),p=pick('pattern'),c=pick('colour'),w=+W.value,h=+H.value;
      var ft=Math.min(490/w,330/h,88),pw=w*ft,ph=h*ft,x=(660-pw)/2-16,y=(470-ph)/2-16,by=y+ph+34,rx=x+pw+44;
      $('stage').innerHTML=steel(function(){return piece(t,p,x,y,pw,ph,ft)},COLOURS[c])+
        '<path stroke="#10242D" stroke-width="1.5" fill="none" d="M'+n(x)+' '+n(by)+'H'+n(x+pw)+'M'+n(x)+' '+n(by-6)+'v12M'+n(x+pw)+' '+n(by-6)+'v12M'+n(rx)+' '+n(y)+'V'+n(y+ph)+'M'+n(rx-6)+' '+n(y)+'h12M'+n(rx-6)+' '+n(y+ph)+'h12"/>'+
        '<g class="dim" text-anchor="middle"><text x="'+n(x+pw/2)+'" y="'+n(by+26)+'">'+feet(w)+'</text><text transform="translate('+n(rx+26)+' '+n(y+ph/2)+') rotate(-90)">'+feet(h)+'</text></g>';
      $('stage').setAttribute('aria-label',SIZES[t].name+', '+feet(w)+' wide and '+feet(h)+' high, '+p+' pattern, '+c);
      $('wo').textContent=feet(w);$('ho').textContent=feet(h);
      W.setAttribute('aria-valuetext',feet(w));H.setAttribute('aria-valuetext',feet(h));
      $('send').href=wa('Hello Shakthi Engineering Works, please give me a price for this.\nWork: '+SIZES[t].name+'\nSize: '+feet(w)+' wide x '+feet(h)+' high\nPattern: '+{chevron:'Chevron',ladder:'Box rows',straight:'Straight bars'}[p]+'\nColour: '+c+'\nMy area: ');
    };
    form.addEventListener('input',function(e){if(e.target.name==='type')limits();draw()});
    form.addEventListener('submit',function(e){e.preventDefault()});
    limits();draw();
  }

  /* ---------- Contact form: opens WhatsApp with the details typed in ---------- */
  var enq=$('enquiry');
  if(enq)enq.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(k){return enq.elements[k].value.trim()};
    var m='Hello Shakthi Engineering Works.\nName: '+v('name')+'\nPhone: '+v('phone')+'\nWork: '+v('work');
    if(v('size'))m+='\nSize: '+v('size');
    if(v('area'))m+='\nArea: '+v('area');
    if(v('message'))m+='\n'+v('message');
    window.open(wa(m),'_blank','noopener');
  });

  /* ---------- Header, phone menu and opening hours ---------- */
  var burger=$('burger'),menu=$('menu');
  var top=document.querySelector('.top');
  function show(on){menu.classList.toggle('show',on);top.classList.toggle('menu-open',on);burger.setAttribute('aria-expanded',on)}
  burger.addEventListener('click',function(){show(!menu.classList.contains('show'))});
  menu.addEventListener('click',function(){show(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape')show(false)});
  function onScroll(){top.classList.toggle('scrolled',scrollY>40)}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  var now=new Date(Date.now()+330*60000),day=now.getUTCDay(),hr=now.getUTCHours(); // Bengaluru time
  if($('status'))$('status').textContent=day&&hr>=9&&hr<18?'Open now, until 6 pm':day&&hr<9?'Opens today at 9 am':day===6?'Closed now, opens Monday at 9 am':'Closed now, opens tomorrow at 9 am';
})();
