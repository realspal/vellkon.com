(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const menu = $('.menu'), nav = $('#navigation');
  const closeMenu = () => {nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
  menu.addEventListener('click', () => {const open = nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
  $$('a',nav).forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  document.addEventListener('click',e=>{if(!e.target.closest('.top'))closeMenu();});
  const assembly = $('.assembly');
  if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
    assembly.addEventListener('pointermove',e=>{const r=assembly.getBoundingClientRect();assembly.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));assembly.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3));});
    assembly.addEventListener('pointerleave',()=>{assembly.style.setProperty('--px',0);assembly.style.setProperty('--py',0);});
  }
  let filter='All';const search=$('#search'), rows=$$('tbody tr');
  function applyFilter(){let count=0;const q=search.value.toLowerCase().trim();rows.forEach(r=>{const ok=(filter==='All'||r.dataset.group===filter)&&r.textContent.toLowerCase().includes(q);r.hidden=!ok;if(ok)count++;});$('#results').textContent=`${count} product${count===1?'':'s'}`;$('.empty').hidden=count!==0;}
  $$('.chip').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;$$('.chip').forEach(c=>c.setAttribute('aria-pressed',String(c===b)));applyFilter();}));search.addEventListener('input',applyFilter);
  const form=$('#enquiry-form'), spec=$('#spec-rows'), mail=$('#email'), status=$('#status');
  const labels={category:'Product category',product:'Product / style',material:'Material',size:'Dimensions / size',construction:'Construction / lining',branding:'Colour / branding',quantity:'Quantity',delivery:'Delivery location',name:'Name',company:'Company',contact:'Email / phone',notes:'Notes / application'};
  let text='';
  function update(){const values=new FormData(form);spec.replaceChildren();let lines=[];for(const [key,label] of Object.entries(labels)){const value=(values.get(key)||'').trim();const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value||'—';div.append(dt,dd);spec.append(div);if(value)lines.push(`${label}: ${value}`);}text='VELLKON INDUSTRIES — PRODUCT ENQUIRY\n\n'+lines.join('\n')+'\n\nPlease advise on feasibility, pricing and lead time.';mail.href='mailto:info@vellkon.com?subject='+encodeURIComponent('Product enquiry — '+(values.get('product')||values.get('category')))+'&body='+encodeURIComponent(text);}
  form.addEventListener('input',update);form.addEventListener('change',update);form.addEventListener('submit',e=>e.preventDefault());
  const catMap={'Welding':'Welding & heat-application gloves','Industrial leather':'General industrial leather gloves','Combination':'Canvas & combination gloves'};
  function selectCategory(cat){const select=form.elements.category;const value=catMap[cat]||cat;if([...select.options].some(o=>o.value===value))select.value=value;}
  $$('[data-category]').forEach(el=>el.addEventListener('click',()=>{selectCategory(el.dataset.category);if(el.dataset.item){form.elements.product.value=el.dataset.item;$('#enquiry').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});status.textContent='Added to your specification: '+el.dataset.item;}update();}));
  $('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);status.textContent='Enquiry copied to clipboard.';}catch(e){const field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.left='-9999px';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();status.textContent=ok?'Enquiry copied to clipboard.':'Copy unavailable. Please use Email enquiry.';}});
  const params=new URLSearchParams(location.search);if(params.has('category'))selectCategory(params.get('category'));if(params.has('product'))form.elements.product.value=params.get('product').slice(0,200);$('#year').textContent=new Date().getFullYear();update();applyFilter();
})();
