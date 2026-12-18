document.querySelectorAll('[data-cinema]').forEach(root=>{
  const stage=root.querySelector('.cinema-stage'), image=root.querySelector('.cinema-image');
  const title=root.querySelector('.cinema-title'), desc=root.querySelector('.cinema-description'), index=root.querySelector('.cinema-index');
  const tabs=[...root.querySelectorAll('.cinema-tabs button')];
  if(!stage||!image||!title||!desc||!index||!tabs.length)return;
  let active=0, sequence=0;
  function select(i,focus=false){
    i=(i+tabs.length)%tabs.length;
    const tab=tabs[i], token=++sequence, preload=new Image();
    active=i;
    tabs.forEach((b,n)=>{b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1});
    if(focus)tab.focus();
    const update=()=>{
      if(token!==sequence)return;
      image.src=tab.dataset.image;
      image.alt=tab.dataset.alt||'';
      title.textContent=tab.dataset.title;
      desc.textContent=tab.dataset.description;
      index.textContent=tab.dataset.index||String(i+1).padStart(2,'0');
      stage.classList.remove('is-changing');
      void stage.offsetWidth;
      stage.classList.add('is-changing');
    };
    preload.onload=update;
    preload.onerror=update;
    preload.src=tab.dataset.image;
  }
  tabs.forEach((b,i)=>{
    b.setAttribute('role','tab');
    b.setAttribute('aria-selected',String(i===0));
    b.tabIndex=i===0?0:-1;
    b.addEventListener('click',()=>select(i));
    b.addEventListener('keydown',e=>{
      const n=e.key==='ArrowRight'?active+1:e.key==='ArrowLeft'?active-1:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;
      if(n!==null){e.preventDefault();select(n,true)}
    });
  });
  root.querySelector('.cinema-tabs').setAttribute('role','tablist');
  stage.setAttribute('aria-live','polite');
});
