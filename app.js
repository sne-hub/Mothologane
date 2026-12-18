'use strict';
const views = ['home','seat','programme','photos'];
const search = document.querySelector('#guest-search');
const resultList = document.querySelector('#results');
const status = document.querySelector('#search-status');
const chosen = document.querySelector('#selected-guest');
const clear = document.querySelector('#clear-search');
const form = document.querySelector('#search-form');
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const guests = TABLES.flatMap(t=>t.guests.map(name=>({name,table:t.table,group:t.group,searchable:normalize(name)})));
function activePage(){
 const key = location.hash.slice(1);
 return views.includes(key) ? key : 'home';
}
function renderRoute(){
 const route = activePage();
 for(const name of views) document.getElementById(name).hidden= name!==route;
 window.scrollTo({top:0,behavior:'instant'});
 if(route!=='home') document.querySelector('#'+route+' h2').focus({preventScroll:true});
 if(route==='home') search.value='',filterGuests();
}
function make(el,text,cls){
 const item=document.createElement(el);if(text!==undefined)item.textContent=text;if(cls)item.className=cls;return item;
}
function filterGuests(){
 const q=normalize(search.value);clear.hidden=!search.value;
 chosen.hidden=true;chosen.replaceChildren();resultList.replaceChildren();
 if(q.length<2){status.textContent='Enter at least two letters to search.';return}
 const tokens=q.split(' ');
 const matches=guests.filter(g=>tokens.every(t=>g.searchable.includes(t)));
 matches.sort((a,b)=>{
 const aScore=a.searchable===q?0:a.searchable.startsWith(q)?1:2;
 const bScore=b.searchable===q?0:b.searchable.startsWith(q)?1:2;
 return aScore-bScore||a.name.localeCompare(b.name);
 });
 if(!matches.length){status.textContent='No matching name. Check the spelling, try only your surname, or ask an usher.';return;}
 status.textContent=matches.length===1?'1 matching guest':matches.length+' matching guests'+(matches.length>15?' — type more letters to narrow your search.':'');
 for(const g of matches.slice(0,15)){
  const li=make('li'),btn=make('button',undefined,'result-btn');btn.type='button';
  const info=make('span');info.append(make('strong',g.name),make('span',g.group));
  btn.append(info,make('span',g.table,'table-mini'));btn.addEventListener('click',()=>selectGuest(g));
  li.append(btn);resultList.append(li);
 }
}
function selectGuest(g){
 resultList.replaceChildren();status.textContent='';
 chosen.hidden=false;chosen.replaceChildren();
 const reset=make('button','Search again','reset');reset.type='button';
 reset.addEventListener('click',()=>{search.value='';filterGuests();search.focus()});
 chosen.append(make('p',g.name,'guest'),make('p',g.table,'table'),make('p',g.group,'group'),reset);
 chosen.scrollIntoView({behavior:'smooth',block:'nearest'});
}
search.addEventListener('input',filterGuests);
form.addEventListener('submit',e=>{e.preventDefault();const first=resultList.querySelector('button');if(first&&resultList.children.length===1)first.click()});
clear.addEventListener('click',()=>{search.value='';filterGuests();search.focus()});
window.addEventListener('hashchange',renderRoute);renderRoute();
