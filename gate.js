/* 通關密碼閘門 gate.js v1 — 五站共用：同網域解鎖一次全部通用 */
(function(){
window.__gateLoaded=true;
var SALT='fp-gate-2026-12', HASH='16c8b00073de5bfd240136024e029dc78658f519ecbe5ee854d18680a3d15029', KEY='fp_gate_ok_v1';
function ready(){document.documentElement.classList.remove('glk');}
function digest(t){
  if(window.crypto&&crypto.subtle){
    return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(b){
      return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2);}).join('');});
  }
  return Promise.reject(new Error('no subtle'));
}
try{if(localStorage.getItem(KEY)===HASH){ready();return;}}catch(e){}
function build(){
var ov=document.createElement('div');ov.id='gateOv';
ov.innerHTML='<style>#gateOv{position:fixed;inset:0;visibility:visible;background:#f4f8f7;z-index:999999;display:flex;align-items:center;justify-content:center;font-family:-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif}'+
'#gateOv .box{width:92%;max-width:420px;background:#fff;border:2px solid #0d7a6d;border-radius:16px;padding:28px 22px;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.12)}'+
'#gateOv h1{font-size:26px;color:#0d5c53;margin:0 0 8px}'+
'#gateOv p{font-size:17px;color:#333;margin:0 0 18px;line-height:1.5}'+
'#gateOv input{width:100%;box-sizing:border-box;font-size:24px;padding:14px;border:2px solid #0d7a6d;border-radius:12px;text-align:center;letter-spacing:2px}'+
'#gateOv button{width:100%;margin-top:14px;font-size:24px;font-weight:700;padding:16px;background:#0d7a6d;color:#fff;border:0;border-radius:12px;cursor:pointer}'+
'#gateOv .err{display:none;margin-top:12px;font-size:18px;color:#c0392b;font-weight:700}</style>'+
'<div class="box"><h1>請輸入通關密碼</h1><p>這是私人頁面，請輸入密碼後進入</p>'+
'<input id="gateIn" type="password" autocomplete="off" placeholder="密碼">'+
'<button id="gateBtn" type="button">進入</button><div class="err" id="gateErr">密碼不對，請再試一次</div></div>';
(document.body||document.documentElement).appendChild(ov);
var inp=document.getElementById('gateIn'),btn=document.getElementById('gateBtn'),err=document.getElementById('gateErr');
var busy=false;
function go(){if(busy)return;var v=(inp.value||'').trim();if(!v)return;busy=true;
digest(SALT+v).then(function(h){
  busy=false;
  if(h===HASH){try{localStorage.setItem(KEY,HASH);}catch(e){}ov.remove();ready();}
  else{err.style.display='block';inp.value='';inp.focus();}
}).catch(function(){busy=false;err.textContent='瀏覽器不支援，請改用最新版 Safari 或 Chrome';err.style.display='block';});}
btn.addEventListener('click',go);
inp.addEventListener('keydown',function(ev){if(ev.key==='Enter')go();});
setTimeout(function(){inp.focus();},150);}
if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();
