  function setLang(lang){
    const body = document.body;
    const btnEn = document.getElementById('btnEn');
    const btnTa = document.getElementById('btnTa');
    if(lang === 'ta'){
      body.classList.add('show-ta');
      if(btnTa) btnTa.classList.add('active');
      if(btnEn) btnEn.classList.remove('active');
      document.documentElement.setAttribute('lang','ta');
    } else {
      body.classList.remove('show-ta');
      if(btnEn) btnEn.classList.add('active');
      if(btnTa) btnTa.classList.remove('active');
      document.documentElement.setAttribute('lang','en');
    }
  }
  document.addEventListener('DOMContentLoaded', function(){
    const btnEn = document.getElementById('btnEn');
    const btnTa = document.getElementById('btnTa');
    if(btnEn) btnEn.addEventListener('click', function(){ setLang('en'); });
    if(btnTa) btnTa.addEventListener('click', function(){ setLang('ta'); });
  });
  try{
    const siteHeader = document.querySelector('header');
    if(siteHeader){
      const toggleHeaderShadow = () => {
        if(window.scrollY > 8){ siteHeader.classList.add('scrolled'); }
        else{ siteHeader.classList.remove('scrolled'); }
      };
      toggleHeaderShadow();
      window.addEventListener('scroll', toggleHeaderShadow, {passive:true});
    }
  }catch(err){ /* purely cosmetic */ }

  function collectFormData(){
    const name = document.getElementById('fname').value.trim();
    const phone = document.getElementById('fphone').value.trim();
    const dept = document.getElementById('fdept').value;
    const date = document.getElementById('fdate').value;
    const msg = document.getElementById('fmsg').value.trim();
    return {name, phone, dept, date, msg};
  }
  function validateForm(d){
    if(!d.name || !d.phone){
      alert('Please enter your name and phone number.');
      return false;
    }
    return true;
  }
  function sendViaWhatsApp(){
    const d = collectFormData();
    if(!validateForm(d)) return;
    let text = `Hi, I'd like to book an appointment at Nalam Prime Specialty Clinic.\nName: ${d.name}\nPhone: ${d.phone}\nLooking for: ${d.dept}`;
    if(d.date) text += `\nPreferred date: ${d.date}`;
    if(d.msg) text += `\nMessage: ${d.msg}`;
    window.open(`https://wa.me/919940401571?text=${encodeURIComponent(text)}`, '_blank');
  }
  function sendViaEmail(){
    const d = collectFormData();
    if(!validateForm(d)) return;
    let body = `Name: ${d.name}\nPhone: ${d.phone}\nLooking for: ${d.dept}`;
    if(d.date) body += `\nPreferred date: ${d.date}`;
    if(d.msg) body += `\nMessage: ${d.msg}`;
    const subject = `Appointment Request - ${d.name}`;
    window.location.href = `mailto:nalamprimeclinic@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  document.addEventListener('DOMContentLoaded', function(){
    const waBtn = document.getElementById('btnSendWa');
    const mailBtn = document.getElementById('btnSendMail');
    if(waBtn) waBtn.addEventListener('click', sendViaWhatsApp);
    if(mailBtn) mailBtn.addEventListener('click', sendViaEmail);
  });
