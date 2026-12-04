/* CIPHERVAULT */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var mode='caesar';
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){
  document.querySelectorAll('.tabs button').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');mode=b.getAttribute('data-m');
  $('#param').style.display=(mode==='caesar'||mode==='xor')?'block':'none';
})});
$('#shift').addEventListener('input',function(){$('#shiftV').textContent=this.value});
function caesar(t,d){return t.replace(/[a-zA-Z]/g,function(c){var base=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-base+d+26)%26+base)})}
function rot13(t){return caesar(t,13)}
function xor(t,k){var out='';for(var i=0;i<t.length;i++)out+=String.fromCharCode(t.charCodeAt(i)^k);return btoa(unescape(encodeURIComponent(out)))}
function xorDec(t,k){try{var s=decodeURIComponent(escape(atob(t))),out='';for(var i=0;i<s.length;i++)out+=String.fromCharCode(s.charCodeAt(i)^k);return out}catch(e){return '解码失败'}}
function run(enc){
  var t=$('#input').value,out='',s=parseInt($('#shift').value)||3;
  try{
    if(mode==='caesar')out=caesar(t,enc?s:-s);
    else if(mode==='rot13')out=rot13(t);
    else if(mode==='base64')out=enc?btoa(unescape(encodeURIComponent(t))):decodeURIComponent(escape(atob(t)));
    else if(mode==='xor')out=enc?xor(t,s):xorDec(t,s);
  }catch(e){out='错误：'+e.message}
  $('#output').value=out;
}
$('#enc').addEventListener('click',function(){run(true)});
$('#dec').addEventListener('click',function(){run(false)});
$('#swap').addEventListener('click',function(){var a=$('#input'),b=$('#output'),t=a.value;a.value=b.value;b.value=''});
$('#copy').addEventListener('click',function(){var t=$('#output').value;if(t&&navigator.clipboard)navigator.clipboard.writeText(t)});
})();
