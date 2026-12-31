'use strict';
const $=id=>document.getElementById(id);
const entrance=$('entrance'),openButton=$('openButton'),reveal=$('reveal');
let gift=null;
const shortLinkBox={"iv":"QuMYjA26h1hYyzqB","data":"gFW_GTCtt38iTN2qCWteaYLK70CHY6-IfbZiMpBAdv9diJQuK6_ytNdU4aWmSmMY"};
function decode(value){let b=value.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(b.padEnd(Math.ceil(b.length/4)*4,'=')),c=>c.charCodeAt(0))}
function apply(data){
 $('entryTitle').textContent=data.name+', a little something for you.';
 $('entryIntro').textContent='I made this for you, my beautiful baby.';
 $('heading').textContent=data.heading;
 $('portrait').src=data.portrait;
 $('portrait').alt=data.name+' holding flowers';
 $('photoCaption').textContent='MY BEAUTIFUL '+data.name.toUpperCase();
 for(const line of data.lines){const p=document.createElement('p');p.textContent=line;$('lines').append(p)}
 $('finish').textContent=data.finish;$('signature').textContent=data.signature;
 openButton.hidden=false;
}
async function unlock(){
 const raw=location.hash.slice(1);
 if(!/^(?:[A-Za-z0-9_-]{22}|[A-Za-z0-9_-]{43})$/.test(raw))return;
 try{
  let keyBytes=decode(raw);
  if(raw.length===22){
   const linkKey=await crypto.subtle.importKey('raw',keyBytes,{name:'AES-GCM'},false,['decrypt']);
   keyBytes=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(shortLinkBox.iv)},linkKey,decode(shortLinkBox.data)));
  }
  const key=await crypto.subtle.importKey('raw',keyBytes,{name:'AES-GCM'},false,['decrypt']);
  const plaintext=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(window.SEALED_GIFT.iv)},key,decode(window.SEALED_GIFT.data));
  gift=JSON.parse(new TextDecoder().decode(plaintext));apply(gift);
 }catch(error){$('entryIntro').textContent='This is a sealed gift. Ask the sender for the complete link.'}
}
openButton.addEventListener('click',()=>{if(!gift)return;openButton.disabled=true;entrance.classList.add('opening');setTimeout(()=>{entrance.hidden=true;reveal.hidden=false;window.scrollTo(0,0);$('heading').focus({preventScroll:true})},matchMedia('(prefers-reduced-motion: reduce)').matches?20:580)});
$('closeButton').addEventListener('click',()=>{reveal.hidden=true;entrance.hidden=false;entrance.classList.remove('opening');openButton.disabled=false;window.scrollTo(0,0);openButton.focus({preventScroll:true})});
unlock();
