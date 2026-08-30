const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.onclick=()=>nav.classList.toggle('open');document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));document.getElementById('year').textContent=new Date().getFullYear();
const contactForm=document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const btn=document.getElementById('sendBtn');
    const status=document.getElementById('formStatus');
    btn.disabled=true; btn.innerHTML='Sending…';
    status.textContent='';
    try{
      const response=await fetch(contactForm.action,{method:'POST',body:new FormData(contactForm),headers:{'Accept':'application/json'}});
      if(response.ok){
        status.textContent='✓ Message sent successfully to Prathviraj.';
        contactForm.reset();
      }else{
        status.textContent='Could not send the message. Please try again.';
      }
    }catch(err){
      status.textContent='Network error. Please try again.';
    }finally{
      btn.disabled=false; btn.innerHTML='Send Message <span>↗</span>';
    }
  });
}
