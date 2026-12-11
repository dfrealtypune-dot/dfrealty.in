
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')})}
const page=(location.pathname.split('/').pop()||'index.html');
document.querySelectorAll('.nav a').forEach(a=>{if(a.getAttribute('href')===page)a.classList.add('active')});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#enquiry-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello DF Realty, I would like to enquire.\\nName: ${d.get('name')}\\nPhone: ${d.get('phone')}\\nInterested in: ${d.get('interest')}\\nMessage: ${d.get('message')||'Please contact me.'}`;window.open('https://wa.me/918177942263?text='+encodeURIComponent(msg),'_blank')})}
