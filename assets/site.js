(()=>{
  'use strict';
  const cfg=window.UZAS_CONFIG||{};
  const nav=document.getElementById('main-nav');
  const toggle=document.querySelector('.nav-toggle');
  if(nav&&toggle){
    function setNav(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu')}
    toggle.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setNav(false)));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')setNav(false)});
    document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))setNav(false)});
  }

  const filters=document.querySelector('[data-filter-group="events"]');
  if(filters){
    const cards=[...document.querySelectorAll('[data-event]')];
    const empty=document.querySelector('.event-empty');
    filters.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
      const active=button.dataset.filter;
      filters.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
      let visible=0;
      cards.forEach(c=>{c.hidden=(active!=='all'&&c.dataset.event!==active);if(!c.hidden)visible++});
      if(empty)empty.hidden=visible!==0;
    }));
  }

  const safeEmail=(s)=>typeof s==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)?s:'';
  const wa=(s)=>typeof s==='string'&&/^\d{9,15}$/.test(s)?s:'';
  const openMail=(email,subject,body)=>{
    const href=`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href=href;
  };
  const memberStatus=document.querySelector('.route-feedback');
  document.querySelectorAll('[data-member-channel]').forEach(button=>button.addEventListener('click',()=>{
    const name=document.getElementById('member-name')?.value.trim()||'a prospective member';
    const year=document.getElementById('member-year')?.value||'not specified';
    const body=`Hello University of Zimbabwe Actuarial Society committee,\n\nI am ${name} and would like to enquire about becoming a member of the University of Zimbabwe Actuarial Society.\n\nYear of study: ${year}\n\nPlease share the current membership process.\n\nThank you.`;
    if(button.dataset.memberChannel==='whatsapp'){
      const number=wa(cfg.membershipWhatsApp);
      if(number){window.open(`https://wa.me/${number}?text=${encodeURIComponent(body)}`,'_blank','noopener,noreferrer');if(memberStatus)memberStatus.textContent='WhatsApp is opening. Press Send in WhatsApp to deliver the enquiry.';return}
      if(memberStatus)memberStatus.textContent='The committee WhatsApp number has not yet been provided. This enquiry has not been sent.';
    }else{
      const email=safeEmail(cfg.membershipEmail||cfg.committeeEmail);
      if(email){openMail(email,'University of Zimbabwe Actuarial Society membership enquiry',body);if(memberStatus)memberStatus.textContent='Your email app is opening. Press Send there to deliver the enquiry.';return}
      if(memberStatus)memberStatus.textContent='The committee membership email has not yet been provided. This enquiry has not been sent.';
    }
  }));

  // Netlify Forms: these named forms are present in the deployed static HTML.
  // Netlify detects them at deploy time when form detection is enabled.
  document.querySelectorAll('form[data-form]').forEach(form => {
    const status = form.querySelector('.form-status');
    const submit = form.querySelector('button[type="submit"]');
    let sending = false;

    function showStatus(message, kind) {
      if (!status) return;
      status.textContent = message;
      status.classList.add('visible');
      status.classList.toggle('success', kind === 'success');
      status.classList.toggle('pending', kind === 'pending');
    }

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (sending) return;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const formName = form.getAttribute('name');
      if (!formName) {
        showStatus('This form has not been configured. Please email the committee instead.', 'error');
        return;
      }
      sending = true;
      if (submit) submit.disabled = true;
      showStatus('Submitting your details…', 'pending');
      try {
        const data = new FormData(form);
        data.set('form-name', formName);
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(data).toString()
        });
        if (!response.ok) throw new Error(`Form service returned ${response.status}`);
        form.reset();
        showStatus('Thank you. Your ' + (form.dataset.form === 'contact' ? 'enquiry' : 'application') +
          ' has been submitted successfully. The University of Zimbabwe Actuarial Society committee will review it.', 'success');
      } catch (error) {
        showStatus('Your submission could not be confirmed. Please try again. If the problem persists, email uofzactuarialsociety@gmail.com. Your entries have been kept.', 'error');
      } finally {
        sending = false;
        if (submit) submit.disabled = false;
      }
    });
  });
})();
