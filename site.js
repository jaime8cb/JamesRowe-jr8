document.querySelectorAll('[data-step]').forEach(function(b){b.onclick=function(){var t=document.querySelector('.track');t.scrollBy({left:b.dataset.step*t.clientWidth})}});
var f=document.getElementById('quote');if(f)f.addEventListener('submit',function(e){e.preventDefault();var n=f.negocio.value.trim(),d=f.necesidad.value.trim();if(!n||!d){var c=n?f.necesidad:f.negocio;c.value='';c.reportValidity();return}
window.location.href='https://wa.me/34644085932?text='+encodeURIComponent('Hola, me gustaría solicitar un presupuesto a JR STUDIO.\nNegocio: '+n+'\nNecesito: '+d)});
(function(){try{if(localStorage.getItem('aviso'))return}catch(e){}
var d=document.createElement('div');d.className='cookie';d.setAttribute('role','region');d.setAttribute('aria-label','Aviso de cookies');
d.innerHTML='<span>Esta web no usa cookies de publicidad ni de análisis. <a href="cookies.html">Más información</a></span><button type="button">Entendido</button>';
d.querySelector('button').onclick=function(){try{localStorage.setItem('aviso','1')}catch(e){}d.remove()};document.body.appendChild(d)})();
