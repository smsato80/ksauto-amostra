/* Rede de seguranca externa KS AUTO Ultra: arquivo separado e minimo.
   Se qualquer modulo principal falhar, forca o estado final visivel. */
(function(){
  function forceFinal(){
    try{document.documentElement.classList.add('fx-all');}catch(e){}
    try{document.documentElement.classList.add('ultra-all');}catch(e){}
    try{
      var sub=document.querySelector('[data-i18n="hero_sub"]');
      if(sub){
        var full=sub.getAttribute('data-ultra-full');
        if(full && sub.textContent!==full)sub.textContent=full;
        sub.classList.remove('ultra-typing');
      }
    }catch(e){}
    try{
      document.querySelectorAll('.uw').forEach(function(el){el.classList.add('on');});
    }catch(e){}
  }
  setTimeout(forceFinal,5000);
  setTimeout(forceFinal,9000);
})();
