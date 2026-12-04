import {test} from 'node:test';import assert from 'node:assert/strict';import {Game} from './game.js';
const photo={name:'example',data:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRVEAAAAASUVORK5CYII='};
function setup(){const g=new Game();const {room:r,player:a}=g.create('Alice');const {player:b}=g.join(r.code,'Bob');g.connected(r,a,'a');g.connected(r,b,'b');g.addPhoto(r,a,photo);return {g,r,a,b}}
test('complete 2-player match, voting, points and replay',()=>{const {g,r,a,b}=setup();g.settings(r,a,{rounds:1});g.start(r,a);assert.equal(r.phase,'caption');g.submit(r,a,{top:'hello'});assert.equal(g.view(r,b).caption.submitted,false);g.submit(r,b,{bottom:'world'});assert.equal(r.phase,'vote');while(r.phase==='vote'){const e=r.entries[r.voteIndex];const voter=e.author===a.id?b:a;g.vote(r,voter,{id:e.id,value:1})}assert.equal(r.phase,'results');assert.equal(a.score,100);assert.equal(b.score,100);g.advance(r,a);assert.equal(r.phase,'final');g.reset(r,a);assert.equal(r.phase,'lobby');g.remove(r)});
test('private session, host permissions and private photos',()=>{const {g,r,a,b}=setup();const id=r.photos[0].id;assert.throws(()=>g.resume(r.code,'wrong'));assert.equal(g.resume(r.code,a.token).player,a);assert.throws(()=>g.getPhoto(r,b,id));assert.throws(()=>g.addPhoto(r,b,photo));assert.throws(()=>g.start(r,b));assert.equal(g.view(r,b).photos.length,0);g.start(r,a);assert.equal(g.getPhoto(r,b,id),photo.data);assert.throws(()=>g.join(r.code,'Late'));g.remove(r)});
test('no self vote, duplicate vote or stale meme vote; reconnect retains state',()=>{const {g,r,a,b}=setup();const {player:c}=g.join(r.code,'C');g.connected(r,c,'c');g.start(r,a);for(const p of [a,b,c])g.submit(r,p,{top:'a joke'});const e=r.entries[r.voteIndex],author=r.players.get(e.author),voter=[a,b,c].find(p=>p!==author);assert.throws(()=>g.vote(r,author,{id:e.id,value:1}));assert.throws(()=>g.vote(r,voter,{id:'stale',value:1}));g.vote(r,voter,{id:e.id,value:-1});assert.throws(()=>g.vote(r,voter,{id:e.id,value:1}));g.disconnected(r,voter,voter.socketId);g.connected(r,voter,'new');assert.equal(g.view(r,voter).vote.voted,true);assert.equal('author' in g.view(r,voter).vote,false);g.remove(r)});
test('expired caption, skipped entries, timer-safe reset',()=>{const {g,r,a,b}=setup();g.start(r,a);g.submit(r,a,{top:'hello'});r.deadline=Date.now()-1;assert.throws(()=>g.submit(r,b,{top:'late'}));g.beginVoting(r);assert.equal(r.entries.length,1);g.vote(r,b,{id:r.entries[0].id,value:0});assert.equal(r.phase,'results');g.reset(r,a);assert.equal(r.deadline,null);g.remove(r)});
test('same photo mode, settings validation and invalid image rejection',()=>{const {g,r,a,b}=setup();g.addPhoto(r,a,{...photo,name:'second'});assert.throws(()=>g.settings(r,a,{rounds:0}));assert.throws(()=>g.addPhoto(r,a,{data:'data:image/svg+xml;base64,abc'}));g.settings(r,a,{mode:'same'});g.start(r,a);assert.equal(g.view(r,a).caption.photoId,g.view(r,b).caption.photoId);g.remove(r)});

test('rooms open without a host key, and uploads are isolated by room',()=>{
  const {g,r,a,b}=setup();const {room:other,player:c}=g.create('Carol');assert.equal(other.photos.length,0);assert.throws(()=>g.getPhoto(other,c,r.photos[0].id));assert.throws(()=>g.getPhoto(r,b,r.photos[0].id));g.remove(r);g.remove(other);
});
test('host configures layout before upload or in lobby; players cannot override it',()=>{
  const {g,r,a,b}=setup();const id=r.photos[0].id;
  const layout={slots:1,topPosition:{x:20,y:45},bottomPosition:{x:82,y:70}};
  assert.throws(()=>g.updatePhotoLayout(r,b,{id,layout}));
  for(const invalid of [{slots:5},{topPosition:{x:-1,y:50}},{topPosition:{x:1.5,y:50}},null]){
    assert.throws(()=>g.addPhoto(r,a,{...photo,layout:invalid}));assert.equal(r.photos.length,1);
  }
  g.addPhoto(r,a,{...photo,layout});assert.equal(r.photos.length,1);assert.deepEqual(r.photos[0].layout,layout);
  g.updatePhotoLayout(r,a,{id,layout});assert.deepEqual(g.view(r,a).photos[0].layout,layout);
  g.start(r,a);assert.throws(()=>g.updatePhotoLayout(r,a,{id,layout}));
  for(const p of [a,b]){const entry=g.view(r,p).caption;assert.equal(entry.slots,1);assert.deepEqual(entry.topPosition,layout.topPosition);}
  assert.throws(()=>g.submit(r,a,{bottom:'ignored'}));
  g.submit(r,a,{top:'hello',bottom:'ignored',topPosition:{x:99,y:99}});assert.equal(g.view(r,a).caption.bottom,'');assert.deepEqual(g.view(r,a).caption.topPosition,layout.topPosition);
  g.disconnected(r,a,'a');g.connected(r,a,'new');assert.deepEqual(g.view(r,a).caption.topPosition,layout.topPosition);
  g.submit(r,b,{top:'world'});while(r.phase==='vote'){const e=r.entries[r.voteIndex],voter=e.author===a.id?b:a;assert.deepEqual(g.view(r,voter).vote.topPosition,layout.topPosition);g.vote(r,voter,{id:e.id,value:1})}
  assert.deepEqual(g.view(r,a).results[0].topPosition,layout.topPosition);g.remove(r);
});

test('round count starts at 1/3, advances to 2/3 and finishes at 3/3',()=>{
  const {g,r,a,b}=setup();g.settings(r,a,{rounds:3});g.start(r,a);
  for(let round=1;round<=3;round++){
    for(const p of [a,b]){const state=g.view(r,p);assert.equal(state.round,round);assert.equal(state.settings.rounds,3);g.submit(r,p,{top:'round '+round});}
    while(r.phase==='vote'){const e=r.entries[r.voteIndex];g.vote(r,e.author===a.id?b:a,{id:e.id,value:1})}
    assert.equal(g.view(r,b).round,round);assert.equal(r.phase,'results');g.advance(r,a);
  }
  assert.equal(r.phase,'final');assert.equal(g.view(r,a).round,3);assert.equal(a.score,300);g.reset(r,a);assert.equal(r.round,0);g.remove(r);
});

test('meme renderer moves both captions and keeps text within photo edges',async()=>{
  const {drawMeme}=await import('../src/meme-render.js');const calls=[];
  const ctx={drawImage(){},measureText(s){return {width:s.length*12}},strokeText(){},fillText(text,x,y){calls.push({text,x,y})}};
  const canvas={getContext(){return ctx}};const image={width:800,height:600};
  drawMeme(canvas,image,{top:'Hi',bottom:'Bye',topPosition:{x:25,y:40},bottomPosition:{x:75,y:60}});
  assert.deepEqual(calls,[{text:'Hi',x:200,y:240},{text:'Bye',x:600,y:360}]);calls.length=0;
  drawMeme(canvas,image,{top:'Longer caption',topPosition:{x:0,y:0},bottom:'Bottom',bottomPosition:{x:100,y:100}});
  assert.ok(calls.every(c=>c.x>0&&c.x<800&&c.y>0&&c.y<600));
});

test('four independent caption areas survive all phases, including reconnect and final results',()=>{
 const {g,r,a,b}=setup();const id=r.photos[0].id;
 const layout={slots:4,topPosition:{x:11,y:15},bottomPosition:{x:88,y:90},thirdPosition:{x:22,y:34},fourthPosition:{x:76,y:64}};
 g.updatePhotoLayout(r,a,{id,layout});g.start(r,a);
 const text={top:'א',bottom:'ב',third:'ג',fourth:'ד'};
 for(const p of [a,b]){const e=g.view(r,p).caption;assert.equal(e.slots,4);assert.deepEqual(e.fourthPosition,layout.fourthPosition);g.submit(r,p,{...text,thirdPosition:{x:99,y:99}});if(r.phase==='caption')assert.equal(g.view(r,p).caption.third,'ג')}
 while(r.phase==='vote'){const e=r.entries[r.voteIndex],voter=e.author===a.id?b:a;const view=g.view(r,voter).vote;assert.equal(view.fourth,'ד');assert.deepEqual(view.thirdPosition,layout.thirdPosition);g.vote(r,voter,{id:e.id,value:1})}
 assert.equal(g.view(r,a).results[0].third,'ג');g.remove(r);
});
test('duplicate photo upload is idempotent and room-local',async()=>{
 const {g,r,a}=setup();const {photoKey}=await import('../src/photo-library.js');const expected=await photoKey(photo.data);assert.equal(r.photos[0].key,expected);const id=g.addPhoto(r,a,{...photo,layout:{slots:4}});assert.equal(r.photos.length,1);assert.equal(id,r.photos[0].id);assert.equal(r.photos[0].layout.slots,4);g.remove(r);
});
test('four caption areas render at their configured coordinates',async()=>{
 const {drawMeme}=await import('../src/meme-render.js');const calls=[];const ctx={drawImage(){},measureText(s){return {width:s.length*10}},strokeText(){},fillText(text,x,y){calls.push([text,x,y])}};
 drawMeme({getContext(){return ctx}},{width:1000,height:1000},{slots:4,top:'א',bottom:'ב',third:'ג',fourth:'ד',topPosition:{x:20,y:20},bottomPosition:{x:80,y:80},thirdPosition:{x:30,y:35},fourthPosition:{x:70,y:65}});
 assert.deepEqual(calls,[['א',200,200],['ב',800,800],['ג',300,350],['ד',700,650]]);
});

test('players keep selected icons through create, join and resume',()=>{
  const g=new Game();
  const {room:r,player:a}=g.create('Alice','market');
  const {player:b}=g.join(r.code,'Bob','dog');
  assert.equal(g.view(r,a).players.find(p=>p.id===a.id).icon,'market');
  assert.equal(g.view(r,a).players.find(p=>p.id===b.id).icon,'dog');
  assert.equal(g.resume(r.code,a.token).player.icon,'market');
  g.remove(r);
});
