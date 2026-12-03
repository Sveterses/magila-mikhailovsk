const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
 btn.classList.add('active');
 const f=btn.dataset.filter;
 document.querySelectorAll('.product-card').forEach(card=>card.hidden=!(f==='all'||card.dataset.type===f));
}));
const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
const form=document.getElementById('requestForm');
form?.addEventListener('submit',e=>{
 e.preventDefault();
 const d=new FormData(form);
 const subject=encodeURIComponent('Заявка с сайта «Могила Михайловск»');
 const body=encodeURIComponent(`Имя: ${d.get('name')}\nТелефон: ${d.get('phone')}\nИнтересует: ${d.get('interest')}\nКомментарий: ${d.get('message')}`);
 document.getElementById('formStatus').textContent='Открываем почтовое приложение для отправки заявки.';
 window.location.href=`mailto:rey11zxc@icloud.com?subject=${subject}&body=${body}`;
});
