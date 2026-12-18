const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/campkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent.trim();
const set=(s,v)=>{$(s).value=v;$(s).dispatchEvent(new w.Event('input',{bubbles:true}));$(s).dispatchEvent(new w.Event('change',{bubbles:true}))};
const near=(a,b)=>Math.abs(a-b)<0.001;

setTimeout(()=>{click($('#intro'));},80);
setTimeout(()=>{
 try{
  /* intro, hero, structure */
  ok(txt('#introTitle')==='CampKit','intro title');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip hides');
  ok($('.heroImg').getAttribute('src')==='campkit-hero.webp','hero image referenced');
  ok($('.flatImg').getAttribute('src')==='campkit-flatlay.webp','flatlay image referenced');
  ok($$('.waypoint').length===5,'5 trail waypoints');
  ok($$('.section').length===5,'5 waypoint sections');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(d.body.textContent),'no pictographic emoji or dingbats in text');
  ok(!!w.CampKit,'CampKit API exposed');

  /* seed plan maths, hand-checked: 4 people, 2 nights, 8C, car camp
     berth=4+1=5; bag=8-5=3; water=3*4*2=24L; food=0.8*4*2=6.4kg;
     total=18 shared + 6*4 personal + 6.4 food + 24 water = 72.4kg; per person 18.1kg */
  const m=w.CampKit.planMath();
  ok(m.berth===5,'seed berth 5');
  ok(m.bag===3,'seed bag rating 3C');
  ok(m.water===24,'seed water 24L');
  ok(near(m.food,6.4),'seed food 6.4kg');
  ok(near(m.total,72.4),'seed total 72.4kg');
  ok(near(m.per,18.1),'seed per person 18.1kg');
  ok(txt('#outTent')==='5-berth','tent output shown');
  ok(txt('#outBag')==='3°C comfort','bag output shown');
  ok(txt('#outWater')==='24 litres','water output shown');
  ok(txt('#outFood')==='6.4 kg','food output shown');
  ok(txt('#outTotal')==='72.4 kg','total output shown');
  ok(txt('#outPer')==='18.1 kg each','per-person output shown');
  ok(txt('#statTent')==='5-berth'&&txt('#statBag')==='3°C'&&txt('#statWater')==='24 L','hero stats match seed');
  ok(txt('#planVerdict').indexOf('crisp winter night')>0,'verdict words for 8C');
  ok(txt('#servingsNote').indexOf('8 servings')>0,'servings 4x2=8');

  /* plan interactions */
  click($('#peoplePlus')); // 5 people: berth 6, water 30, food 8, total 18+30+8+30=86, per 17.2
  ok(txt('#outTent')==='6-berth','5 people -> 6-berth');
  ok(txt('#outWater')==='30 litres','5 people -> 30L water');
  ok(txt('#outTotal')==='86 kg','5 people -> 86kg total');
  ok(txt('#outPer')==='17.2 kg each','5 people -> 17.2kg each');
  ok(txt('#servingsNote').indexOf('10 servings')>0,'servings 5x2=10');
  click($('#peopleMinus'));
  ok(txt('#outTent')==='5-berth','back to 4 people');
  click($('#nightsPlus')); // 3 nights: water 36, food 9.6, total 18+24+9.6+36=87.6
  ok(txt('#outWater')==='36 litres','3 nights -> 36L');
  ok(txt('#outTotal')==='87.6 kg','3 nights -> 87.6kg');
  click($('#nightsMinus'));
  set('#tempRange',0);
  ok(txt('#outBag')==='-5°C comfort','0C night -> -5C bag');
  ok(txt('#planVerdict').indexOf('properly cold')>0,'verdict words for 0C');
  set('#tempRange',8);
  click($('[data-style="trek"]')); // total 7+4*4+6.4+24=53.4
  ok(txt('#outTotal')==='53.4 kg','trek total 53.4kg');
  ok(near(w.CampKit.planMath().per,13.35),'trek per person 13.35kg');
  click($('[data-style="bike"]')); // total 9+4.5*4+6.4+24=57.4
  ok(txt('#outTotal')==='57.4 kg','bike total 57.4kg');
  click($('[data-style="car"]'));
  ok(txt('#outTotal')==='72.4 kg','car total restored');

  /* pack seed: 25 items, 7 packed (tent,footprint,bag,mat,stove,torch,firstaid)
     packed weight 3200+450+1100+550+650+90+400=6440g; list total 13790g; 7/25=28% */
  ok(w.CampKit.allGear().length===25,'25 gear items');
  ok(txt('#packSummary')==='7 of 25 items packed','seed packed count');
  ok(txt('#ringPct')==='28%','seed ring 28%');
  ok(txt('#packWeight').indexOf('6.44 kg')>0&&txt('#packWeight').indexOf('13.79 kg')>0,'seed packed/list weights');
  ok($$('#gearList .gear').length===25,'all gear rendered');
  ok($$('#gearList .gearGroup').length===5,'5 gear groups');
  click($('[data-gear="tarp"]')); // +800g -> 8/25=32%, 7.24kg
  ok(txt('#packSummary')==='8 of 25 items packed','ticking tarp packs it');
  ok(txt('#ringPct')==='32%','ring 32% after tarp');
  ok(txt('#packWeight').indexOf('7.24 kg')>0,'packed weight 7.24kg after tarp');
  click($('[data-pfilter="unpacked"]'));
  ok($$('#gearList .gear').length===17,'unpacked filter shows 17');
  click($('[data-pfilter="all"]'));
  ok($$('#gearList .gear').length===25,'all filter restores 25');

  /* custom gear + escaping */
  set('#customName','Camp chair');set('#customWeight',2400);click($('#customAdd'));
  ok(txt('#packSummary')==='8 of 26 items packed','custom item joins list');
  ok(txt('#packWeight').indexOf('16.19 kg')>0,'list weight 13.79+2.40=16.19kg');
  ok(txt('#customMsg').indexOf('Camp chair added')===0,'custom add message');
  set('#customName','<img src=x onerror=alert(1)>');set('#customWeight',100);click($('#customAdd'));
  ok(!$('#gearList img'),'user text escaped, no injected img');
  ok($('#gearList').textContent.indexOf('<img src=x')>0,'escaped name shown as text');
  const delBtns=$$('#gearList [data-del]');
  ok(delBtns.length===2,'two custom delete buttons');
  click(delBtns[1]);
  ok(txt('#packSummary')==='8 of 26 items packed','deleting XSS item restores 26');
  set('#customName','');set('#customWeight','');click($('#customAdd'));
  ok(txt('#customMsg').indexOf('name first')>0,'empty custom name rejected');

  /* pitch scorer seed: 5+3+3+4+5+3=23 -> 23/30*100=76.67 -> 77 */
  ok(w.CampKit.scoreMath().sum===23,'seed criteria sum 23');
  ok(txt('#scoreVal')==='77','seed score 77');
  ok(txt('#scoreVerdict')==='A good pitch','seed score verdict');
  ok($('#warnList li').classList.contains('ok'),'no red flags at seed');
  set('[data-crit="stream"]',0); // sum 18 -> 60
  ok(txt('#scoreVal')==='60','stream 0 -> score 60');
  ok(txt('#scoreVerdict')==='Workable, with care','score 60 verdict');
  ok(txt('#warnList').indexOf('stream bed')>0,'stream-bed warning shown');
  set('[data-crit="stream"]',5);
  ok(txt('#scoreVal')==='77','score restored to 77');
  ok($$('#pitchSteps li').length===6,'6 pitch steps');
  click($$('#pitchSteps li')[0]);click($$('#pitchSteps li')[1]);
  ok(txt('#pitchProgress').indexOf('2 of 6 done')===0,'pitch progress 2 of 6');

  /* eat seed: Maggi + Khichdi at 8 servings
     noodles 70*8=560g; mixed veg (80+80)*8=1280g=1.28kg; onion 30*8=240g;
     oil 10*8=80ml; rice 60*8=480g; dal 40*8=320g; ghee 10*8=80ml -> 7 lines */
  ok($$('#mealGrid .meal').length===8,'8 camp meals');
  ok($$('#mealGrid .meal.on').length===2,'2 seed meals picked');
  const shop=w.CampKit.shopping();
  ok(shop.length===7,'shopping aggregates to 7 lines');
  const byName={};shop.forEach(i=>byName[i.n]=i.qty);
  ok(byName['Instant noodles']===560,'noodles 560g');
  ok(byName['Mixed vegetables']===1280,'mixed veg aggregated 1280g');
  ok(byName['Onion']===240,'onion 240g');
  ok(byName['Rice']===480,'rice 480g');
  ok(byName['Dal']===320,'dal 320g');
  ok(txt('#shopList').indexOf('1.28 kg')>0,'mixed veg shown as 1.28 kg');
  click($('[data-meal="pasta"]')); // pasta 80*8=640g; mixed veg +50*8=1680g
  const shop2={};w.CampKit.shopping().forEach(i=>shop2[i.n]=i.qty);
  ok(shop2['Pasta']===640,'pasta 640g when added');
  ok(shop2['Mixed vegetables']===1680,'mixed veg 1680g with pasta');
  click($('[data-meal="pasta"]'));
  click($('#copyShop'));
  ok(txt('#shopMsg').length>0,'copy shopping gives feedback');

  /* safe: budget seed 800+2400+1200+0=4400, per person 1100 */
  ok($$('#goList li').length===4,'4 go/no-go checks');
  ok($$('#lntList li').length===6,'6 leave-no-trace habits');
  ok(txt('#budTotal')==='₹4,400','seed budget total');
  ok(txt('#budPer')==='₹1,100','seed budget per person');
  set('#budSite',1200); // total 4800, per 1200
  ok(txt('#budTotal')==='₹4,800','budget total after site fee change');
  ok(txt('#budPer')==='₹1,200','budget per person after change');
  set('#budSite',800);
  $$('#goList li').forEach(li=>click(li));
  ok(txt('#goProgress')==='4 of 4 checks done.','all go checks ticked');
  ok(txt('#goVerdict').indexOf('Green light')>=0,'green light verdict');
  $$('#lntList li').forEach(li=>click(li));
  ok(txt('#lntProgress')==='6 of 6 habits pledged.','all LNT habits ticked');
  ok($$('#guideList .guide').length===6,'6 field guides');
  click($$('#guideList .guideHead')[1]);
  ok($$('#guideList .guide')[1].classList.contains('open'),'campfire guide opens');
  ok($$('#guideList .guide')[1].textContent.indexOf('check local rules')>0,'campfire guide says check local rules');
  click($('#copySummary'));
  ok(txt('#safeMsg').length>0,'copy summary gives feedback');

  /* coach + persistence */
  ok(!$('#coach').classList.contains('hide'),'coach visible first visit');
  click($('#coachDone'));
  ok($('#coach').classList.contains('hide'),'coach dismisses');
  const saved=JSON.parse(w.localStorage.getItem('campkit-v1'));
  ok(saved&&saved.people===4&&saved.coachDone===true,'state persisted to localStorage');

  /* remove samples: seed ticks/meals/budget cleared, custom gear survives */
  const chair=$$('#gearList .gear').find(el=>el.textContent.indexOf('Camp chair')>=0);
  click(chair); // pack the custom chair
  click($('#removeSamples'));
  ok(txt('#packSummary')==='1 of 26 items packed','samples cleared, packed custom item survives');
  ok($$('#mealGrid .meal.on').length===0,'sample meals cleared');
  ok(txt('#budTotal')==='₹0','sample budget cleared');
  ok(txt('#goProgress')==='0 of 4 checks done.','sample go ticks cleared');
  ok(txt('#safeMsg').indexOf('Samples cleared')===0,'remove samples message');

  /* two-tap erase */
  click($('#eraseAll'));
  ok(txt('#eraseAll').indexOf('Tap again')===0,'erase arms on first tap');
  ok(txt('#packSummary')==='1 of 26 items packed','nothing erased on first tap');
  click($('#eraseAll'));
  ok(txt('#packSummary')==='7 of 25 items packed','erase restores seed state');
  ok(txt('#outTotal')==='72.4 kg','erase restores seed plan');
  ok(txt('#safeMsg').indexOf('Everything erased')===0,'erase message');

  /* pack reset */
  click($('#packReset'));
  ok(txt('#packSummary')==='0 of 25 items packed','untick everything works');
  ok(txt('#ringPct')==='0%','ring back to 0%');

  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION: '+e.stack.split('\n').slice(0,3).join(' / '));}
 console.log('QA: '+pass+' passed, '+fail+' failed');
 if(fails.length){console.log('FAILURES:');fails.forEach(f=>console.log(' - '+f));process.exit(1);}
},600);
