(function(){
  var q=new URLSearchParams(location.search).get('lang');
  var l=q||localStorage.getItem('dil')||((navigator.language||'en').toLowerCase().indexOf('tr')===0?'tr':'en');
  if(l!=='tr'&&l!=='en')l='en';
  document.documentElement.lang=l;
  window.dilSec=function(x){localStorage.setItem('dil',x);document.documentElement.lang=x;
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.x===x)});};
  document.addEventListener('DOMContentLoaded',function(){window.dilSec(document.documentElement.lang)});
})();
