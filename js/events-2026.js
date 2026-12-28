/* 2026 event wall on workcase2.html. To add an event, add its name to the right group. */
(function(){
  var box=document.getElementById('y26');
  if(!box)return;

  var GROUPS=[
    {key:'festival',label:'Festivals',colors:['#ff7a18','#c2185b'],
     icon:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
     events:['Shree Hari Jayanti','Chaitri Smayo','Hanuman Jayanti 2026','Akhatrij – Salangpur','Rathyatra','Guru Purnima','Jal Jhilani Ekadashi','Janmashtami','Shunya Chakra Garba','Sharad Purnima','Diwali Parv','Holi 2026','Navratri Green Places']},
    {key:'spiritual',label:'Katha & Mahotsav',colors:['#f4a100','#d9480f'],
     icon:'<path d="M12 3c3 3.5 4 5.5 4 7.5a4 4 0 0 1-8 0C8 8.5 9 6.5 12 3z"/><path d="M4 16h16c-1 3.5-4 5-8 5s-7-1.500-8-5z"/>',
     events:['Sundarkand Path','Sardh Shatabdi Mahotsav','178th Annual Patotsav','Sharad Punam & Vijaystambh Sthapan','Gadhpurpati Shri Gopinathji Maharajno 198 67mo Vaarshik Patotsav','Shri Hanuman Chalisa Youth Katha – Valsad','Surat Katha','Jetalpur Avsar','Samuh Lagnotsav – Dholeradham']},
    {key:'community',label:'Community',colors:['#12b886','#087f8c'],
     icon:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.500"/><path d="M16 14.500a5 5 0 0 1 5 5"/>',
     events:['Education Kit Distribution & Poonam Session','Cheque Distribution Program','Sardar Vallabhbhai Patel Jayanti','Purva Aayojan Meeting','Divyang Vandana Samaroh']},
    {key:'business',label:'Business & Expo',colors:['#3b5bdb','#1b2a6b'],
     icon:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
     events:['Youth Business Grand Summit','Sopariwalas – The Global Fusion','HYPX Exhibitions','Shopping Festival Opening','Gujarat University Convention and Exhibition Centre']},
    {key:'special',label:'Sports & Special',colors:['#9c36b5','#4a1a7a'],
     icon:'<path d="M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/>',
     events:['Polo Tournament','Jay Shah Visit','ICC Chairman Jay Shah','Avsar 2026','Variant Event']},
    {key:'media',label:'Shoots & Media',colors:['#e64980','#6b1d5c'],
     icon:'<rect x="2" y="6" width="13" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3z"/>',
     events:['Sarkar Jewellers','Dinesh Singhav Interview','Shabd ane Sur','Sopariwala','King of Salangpur Movie Launch','Sopariwala Influencer Shooting']}
  ];
  /* events that also have a full story further down the page */
  var STORIES={'Chaitri Smayo':'chaitri-samaiyo','Shri Hanuman Chalisa Youth Katha – Valsad':'valsad-katha','Hanuman Jayanti 2026':'hanuman-jayanti-2026','Jay Shah Visit':'jay-shah-visit','ICC Chairman Jay Shah':'jay-shah-visit','178th Annual Patotsav':'patotsav-178','Jetalpur Avsar':'avsar-2026','Avsar 2026':'avsar-2026','Shopping Festival Opening':'shopping-festival-opening','Akhatrij – Salangpur':'akhatrij-salangpur','Holi 2026':'holi-salangpur','Polo Tournament':'gujarat-polo'};
  /* events with a photo get a large card: 'Event name': 'image path' */
  var PHOTOS={};
  /* events with their own section are left out of the card list */
  GROUPS.forEach(function(g){g.events=g.events.filter(function(n){return !STORIES[n];});});
  /* events listed more than once */
  var TIMES={'Sarkar Jewellers':2};

  function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}
  var total=0,cards='',chips='<button type="button" class="on" data-key="all">All</button>';
  GROUPS.forEach(function(g){
    var style='--c1:'+g.colors[0]+';--c2:'+g.colors[1];
    chips+='<button type="button" data-key="'+g.key+'" style="'+style+'">'+esc(g.label)+' <b>'+g.events.length+'</b></button>';
    g.events.forEach(function(name){
      var story=STORIES[name],photo=PHOTOS[name],tag=story||photo?'a':'div';
      total++;
      cards+='<'+tag+' class="y26-card'+(photo?' y26-card--photo':'')+'" data-key="'+g.key+'" style="'+style+'"'+(story?' href="#'+story+'"':photo?' href="'+photo+'" target="_blank" rel="noopener"':'')+'>'+
        (photo?'<img src="'+photo+'" alt="'+esc(name)+'" loading="lazy">':'')+
        '<span class="y26-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+g.icon+'</svg></span>'+
        '<h3>'+esc(name)+'</h3>'+
        '<p><span>'+esc(g.label)+(TIMES[name]?' · ×'+TIMES[name]:'')+'</span>'+(story?'<span class="y26-more">View story ↓</span>':photo?'<span class="y26-more">View photo ↗</span>':'')+'</p></'+tag+'>';
    });
  });

  box.innerHTML='<div class="container"><header class="y26-head"><p>The year in events</p><h2>2026</h2>'+
    '<span>From temple utsavs and kathas to summits, sports and shoots.</span></header>'+
    '<div class="y26-chips" aria-label="Event type">'+chips+'</div><div class="y26-grid">'+cards+'</div></div>';
  /* number of events that have no story of their own, for the page's event count */
  box.setAttribute('data-extra',total);

  box.querySelector('.y26-chips').addEventListener('click',function(e){
    var b=e.target.closest('button');
    if(!b)return;
    var key=b.getAttribute('data-key');
    [].forEach.call(this.children,function(c){c.classList.toggle('on',c===b);});
    [].forEach.call(box.querySelectorAll('.y26-card'),function(c){c.hidden=key!=='all'&&c.getAttribute('data-key')!==key;});
  });
})();
