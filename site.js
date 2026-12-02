const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
 const open = document.querySelector('nav').classList.toggle('open');
 menu.setAttribute('aria-expanded', String(open));
});
const survey = [
 ['Espacio preferido','¿Qué espacio prefieren para estudiar?',[['Cafetería',61.3],['Biblioteca',34.7]]],
 ['Frecuencia de uso','¿Con qué frecuencia utilizan la biblioteca?',[['Nunca',40],['Casi nunca',16],['Algunas veces al mes',25.3],['Una vez por semana',10.7]]],
 ['Barreras','¿Qué razones dan para utilizarla poco?',[['Prefiero otros espacios',52],['No puedo consumir alimentos',41.3],['No puedo conversar libremente',30]]],
 ['BiblioRED','¿Cuántos desconocen BiblioRED?',[['Desconocen BiblioRED',80]]]
];
const choices=document.querySelector('#choices');
if(choices){
 function select(index){
  const [,title,items]=survey[index];
  choices.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  document.querySelector('#results').innerHTML='<h3>'+title+'</h3>'+items.map(([label,value])=>'<div class="bar"><span>'+label+'</span><div class="track"><i style="width:'+value+'%"></i></div><strong>'+value.toLocaleString('es-PE').replace('.',',')+' %</strong></div>').join('');
 }
 survey.forEach(([label],index)=>{const button=document.createElement('button');button.className='chip';button.textContent=label;button.addEventListener('click',()=>select(index));choices.append(button)});
 select(0);
}

const visor = document.querySelector('.visor');
if (visor) {
 document.querySelectorAll('.zoom-photo').forEach(button => {
  button.addEventListener('click', () => {
   const photo = button.querySelector('img');
   const expanded = visor.querySelector('img');
   expanded.src = photo.src;
   expanded.alt = photo.alt;
   visor.querySelector('p').textContent = photo.alt;
   visor.showModal();
  });
 });
}


if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const entradas = new IntersectionObserver(items => {
  for (const item of items) {
   if (item.isIntersecting) {
    item.target.classList.add('entra');
    entradas.unobserve(item.target);
   }
  }
 });
 document.querySelectorAll('.producto').forEach(tarjeta => entradas.observe(tarjeta));
}
