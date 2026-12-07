(() => {
  'use strict';
  const data = window.AFFORDART;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let toastTimer;
  const toast = message => {const el=$('#toast'); el.textContent=message; el.classList.add('visible'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('visible'),3500);};
  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const placeholder = (title, note='Media in preparation', mark='＋') => `<div class="media-placeholder"><span class="placeholder-mark" aria-hidden="true">${escape(mark)}</span><strong>${escape(title)}</strong><small>${escape(note)}</small></div>`;
  const figureMarkup = key => {const f=data.figures[key];return `<button class="figure-open" data-open-figure="${escape(key)}" aria-label="Enlarge: ${escape(f.caption)}"><img src="${escape(f.src)}" alt="${escape(f.caption)}" width="${f.width}" height="${f.height}" loading="lazy" decoding="async"><span class="expand-hint">View larger ↗</span></button>`;};
  const pauseWithin = root => $$('video',root).forEach(v=>v.pause());
  const videoVisibility = new IntersectionObserver(entries=>entries.forEach(({target:video,isIntersecting})=>{
    video.dataset.inView=String(isIntersecting);
    if (!isIntersecting) {video.pause();return;}
    if (video.dataset.auto === 'true' && !prefersReducedMotion.matches && !document.hidden && !video.closest('#asset-marquees.paused')) video.play().catch(()=>{});
  }),{threshold:.15});

  function mountMedia(root, media, title, options={}) {
    pauseWithin(root);$$('video',root).forEach(v=>videoVisibility.unobserve(v));root.replaceChildren();
    if(!media?.src) {root.innerHTML=placeholder(title,options.note || 'Media in preparation',options.mark);return null;}
    const isVideo=media.type==='video'||/\.(mp4|webm|mov)(\?|$)/i.test(media.src);
    const el=document.createElement(isVideo?'video':'img'); el.className='media-element';
    if(isVideo){
      el.muted=options.muted!==false;el.playsInline=true;el.preload='metadata';el.controls=options.controls!==false;
      el.loop=!!options.loop;if(media.poster)el.poster=media.poster;
      if(options.auto)el.dataset.auto='true';
      if(options.observeVisibility!==false)videoVisibility.observe(el);
    }else{el.alt=title;el.loading='lazy';el.decoding='async';}
    el.addEventListener('error',()=>{root.innerHTML=placeholder(title,'Media file unavailable');options.onError?.();},{once:true});
    el.setAttribute('aria-label',title);
    if(isVideo&&media.sources?.length){
      // Only codec alternatives of the configured display version belong here.
      // canPlayType reports decoder support, not HDR display capability.
      const candidates=media.sources.filter(source=>el.canPlayType(source.mime));
      let selected=0;const sources=candidates.length?candidates:media.sources.slice(-1);
      el.src=sources[0].src;
      el.addEventListener('loadedmetadata',()=>{
        if(!el.videoWidth&&selected+1<sources.length){el.src=sources[++selected].src;el.load();}
      });
    }else el.src=media.src;
    root.append(el);return el;
  }

  // Local draft markers and release links are configured in content.js.
  if(!data.localPreview){$('.preview-indicator').hidden=true;$('.local-footer').hidden=true;}
  const renderAuthors = () => {
    const authors = data.authors || [], affiliations = data.affiliations || [];
    if (authors.length) {
      $('#paper-authors').innerHTML = authors.map(author => {
        const a = typeof author === 'string' ? { name: author } : author;
        const superscript = (a.affiliations || []).join(',') + (a.markers || '');
        const name = a.url ? `<a href="${escape(a.url)}" target="_blank" rel="noopener noreferrer">${escape(a.name)}</a>` : escape(a.name);
        return `<span class="paper-author">${name}${superscript ? `<sup>${escape(superscript)}</sup>` : ''}</span>`;
      }).join('');
      $('#paper-authors').hidden = false;
    }
    if (affiliations.length) {
      $('#paper-affiliations').innerHTML = affiliations.map(a => `<span class="paper-affiliation affiliation-${escape(a.id)}">${a.id != null ? `<sup>${escape(a.id)}</sup>` : ''}${escape(a.name)}</span>`).join('');
      $('#paper-affiliations').hidden = false;
      const logos = affiliations.filter(a => a.logo);
      if (logos.length) {
        $('#paper-institutions').innerHTML = logos.map(a => {
          const logo = `<span class="institution-logo ${escape(a.logoClass || '')}"><img src="${escape(a.logo)}" alt="${escape(a.name)}" loading="lazy"></span>`;
          return a.url ? `<a href="${escape(a.url)}" target="_blank" rel="noopener noreferrer">${logo}</a>` : `<span>${logo}</span>`;
        }).join('');
        $('#paper-institutions').hidden = false;
      }
    }
    if (data.authorNotes?.length) { $('#paper-author-notes').textContent = data.authorNotes.join(' · '); $('#paper-author-notes').hidden = false; }
    // Layout placeholders are only shown in the local draft, never as real credits.
    if (data.localPreview && !authors.length) {
      $('#paper-authors').innerHTML = Array.from({length:6}, (_,i)=>`<span class="paper-author author-placeholder">Author ${i+1}</span>`).join('');
      $('#paper-authors').setAttribute('aria-label','Six author placeholders');
      $('#paper-authors').hidden = false;
    }
    if (data.localPreview && !affiliations.length) {
      $('#paper-affiliations').innerHTML = '<span class="affiliation-placeholder">Institutions · to be added</span>';
      $('#paper-affiliations').hidden = false;
    }
    if (data.localPreview && !affiliations.some(a=>a.logo)) {
      $('#paper-institutions').innerHTML = '<span class="institution-logo-placeholder" aria-hidden="true"></span>'.repeat(3);
      $('#paper-institutions').setAttribute('aria-label','Reserved space for institution logos');
      $('#paper-institutions').hidden = false;
    }
  };
  renderAuthors();
  const resourceIcons = {
    Paper: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    Code: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.09c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1.01 1.72 2.65 1.22 3.3.93.1-.73.39-1.22.72-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.09 1.15a10.77 10.77 0 0 1 5.62 0c2.15-1.46 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg>',
    Dataset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18Z"/></svg>',
    Models: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="1"/><path d="M12 17v4M8 21h8"/></svg>'
  };
  $('#hero-resources').innerHTML=['Paper','Code','Dataset','Models'].map(label=>{
    const icon=resourceIcons[label].replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
    const content=`${icon}<span>${escape(label)}</span>`, url=data.resources[label];
    return url ? `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${content}</a>` : `<button type="button" disabled title="${escape(label)} · Coming soon" aria-label="${escape(label)} · Coming soon">${content}</button>`;
  }).join('');
  if(data.heroVideo?.src){
    const v=mountMedia($('#hero-video'),data.heroVideo,'Background film',{auto:true,loop:true,controls:false});
    if(v){
      v.className='';v.preload='auto';$('#top').classList.add('has-background-film');
      const control=document.createElement('button');control.type='button';control.className='hero-motion-toggle';
      const sync=()=>{control.textContent=v.paused?'Play background ▷':'Pause background Ⅱ';control.setAttribute('aria-label',v.paused?'Play background video':'Pause background video');};
      control.addEventListener('click',()=>{if(v.paused){v.dataset.auto='true';v.play().catch(()=>{});}else{v.dataset.auto='false';v.pause();}sync();});
      v.addEventListener('play',sync);v.addEventListener('pause',sync);sync();$('#top').append(control);
    }
    $('.film-label').hidden=true;
  }

  $('#abstract-full').textContent=data.abstract;
  $$('[data-figure]').forEach(el=>el.innerHTML=figureMarkup(el.dataset.figure));
  if(data.demoVideo?.src){mountMedia($('#demo-media'),data.demoVideo,'AffordArt project film',{muted:data.demoVideo.muted!==false});$('.media-topline .muted').textContent=data.demoVideo.label||'Multi-object project film';}
  else $('#demo-media').innerHTML=`<div class="demo-poster"><img class="overview-thumb" src="${escape(data.figures.overview.src)}" alt="Project overview from the current manuscript" loading="lazy"><div><span class="eyebrow">Paper overview</span><h3>See the whole<br>picture.</h3><p>Images become articulated assets. Local contact regions connect those assets to robotic interaction.</p><div class="film-status"><span class="play-symbol" aria-hidden="true">▷</span>Multi-object film in preparation</div><br><button class="text-button" data-open-figure="overview">Explore the paper figure ↗</button></div></div>`;
  // Two continuous rows; duplicate cards are visual copies, not extra samples.
  function card(asset,index,clone=false){
    const visual=asset.preview?.src?`<video src="${escape(asset.preview.src)}" ${asset.thumbnail?`poster="${escape(asset.thumbnail)}"`:''} muted playsinline loop preload="none" data-auto="true" aria-hidden="true"></video>`:asset.thumbnail?`<img src="${escape(asset.thumbnail)}" alt="" loading="lazy">`:`<span class="slot-number">${String(index+1).padStart(2,'0')}</span><span class="slot-status">${escape(asset.status||'Media pending')}</span>`;
    return `<button class="asset-card ${index===0?'selected':''}" data-asset="${index}" aria-label="View ${escape(asset.name)}" aria-pressed="${index===0}" ${clone?'data-clone aria-hidden="true" tabindex="-1"':''}><div class="asset-card-visual">${visual}</div><div class="asset-card-footer">${escape(asset.name)}<span aria-hidden="true">↗</span></div></button>`;
  }
  $('#asset-marquees').innerHTML=[0,1].map(row=>{const start=row*10;const items=data.assets.slice(start,start+10);return `<div class="marquee"><div class="marquee-track">${items.map((a,i)=>card(a,start+i)).join('')}${items.map((a,i)=>card(a,start+i,true)).join('')}</div></div>`;}).join('');
  $$('#asset-marquees video').forEach(v=>{v.muted=true;videoVisibility.observe(v);});
  let currentAsset=0, assetVideos=[], assetMotionPlaying=false, assetMotionVersion=0;
  let assetVisible=false, assetPausedByUser=false, assetSyncFrame=0;
  const assetMediaFields=[
    {key:'rgb',id:'asset-rgb',title:'RGB image'},
    {key:'mask',id:'asset-mask',title:'Part mask'},
    {key:'texture',id:'asset-texture',title:'Textured geometry'},
    {key:'parts',id:'asset-parts',title:'Final part segmentation'},
    {key:'affordances',id:'asset-affordance',title:'Prehensile / non-prehensile regions'}
  ];
  const assetReady=()=>assetVideos.length===3&&assetVideos.every(v=>v.readyState>=3&&Number.isFinite(v.duration)&&!v.error);
  function pauseAssetMotion(){
    cancelAnimationFrame(assetSyncFrame);assetSyncFrame=0;
    assetMotionPlaying=false;assetVideos.forEach(v=>v.pause());
    $('#asset-motion-play').textContent='Play motion ▷';
  }
  function keepAssetMotionTogether(version){
    if(version!==assetMotionVersion||!assetMotionPlaying)return;
    const leader=assetVideos[0];
    if(leader&&!leader.seeking){
      assetVideos.slice(1).forEach(v=>{
        if(v.readyState<3||v.seeking)return;
        const difference=Math.abs(v.currentTime-leader.currentTime);
        const circularDifference=Math.min(difference,Math.abs(leader.duration-difference));
        if(circularDifference>.09)v.currentTime=leader.currentTime;
      });
    }
    assetSyncFrame=requestAnimationFrame(()=>keepAssetMotionTogether(version));
  }
  async function startAssetMotion(userGesture=false){
    if(assetMotionPlaying||!assetReady())return;
    if(!userGesture&&(!assetVisible||document.hidden||assetPausedByUser||prefersReducedMotion.matches))return;
    const videos=[...assetVideos],version=assetMotionVersion;
    const time=videos[0].currentTime>=videos[0].duration-.04?0:videos[0].currentTime;
    videos.forEach(v=>{if(Math.abs(v.currentTime-time)>.01)v.currentTime=time;});
    assetMotionPlaying=true;$('#asset-motion-play').textContent='Pause motion Ⅱ';
    try{
      await Promise.all(videos.map(v=>v.play()));
      if(version!==assetMotionVersion||!assetMotionPlaying){videos.forEach(v=>v.pause());return;}
      keepAssetMotionTogether(version);
    }catch{if(version===assetMotionVersion)pauseAssetMotion();}
  }
  function refreshAssetMotion(){
    const ready=assetReady();
    $('#asset-motion-play').disabled=!ready;$('#asset-motion-restart').disabled=!ready;
    if(ready)startAssetMotion();
  }
  function renderAsset(){
    pauseAssetMotion();assetMotionVersion+=1;assetVideos=[];assetPausedByUser=false;
    const version=assetMotionVersion,asset=data.assets[currentAsset];
    $('#asset-index').textContent=`Selected example / ${String(currentAsset+1).padStart(2,'0')}`;
    $('#asset-name').textContent=asset.name;
    $('#part-count').textContent=asset.partCount==null?'K —':`K = ${asset.partCount}`;
    $('#asset-description').textContent=asset.description;
    assetMediaFields.forEach(({key,id,title})=>{
      const el=mountMedia($('#'+id),asset[key],title,{controls:false,loop:true});
      if(el?.tagName==='IMG'){
        const button=document.createElement('button');button.type='button';button.className='asset-image-open';
        button.dataset.openAssetImage=key;button.setAttribute('aria-label',`Enlarge ${asset.name}: ${title}`);
        el.replaceWith(button);button.append(el);
      }else if(el?.tagName==='VIDEO'){
        // One group owns playback, including columns outside the mobile viewport.
        videoVisibility.unobserve(el);el.preload='auto';assetVideos.push(el);
        el.setAttribute('aria-label',`${asset.name}: ${title}`);
        ['loadeddata','canplay'].forEach(event=>el.addEventListener(event,()=>{if(version===assetMotionVersion)refreshAssetMotion();}));
        el.addEventListener('error',()=>{if(version===assetMotionVersion){pauseAssetMotion();refreshAssetMotion();}});
      }
    });
    $('#asset-motion-controls').hidden=!assetVideos.length;refreshAssetMotion();
    $$('[data-asset]').forEach(b=>{const selected=Number(b.dataset.asset)===currentAsset;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',selected);});
  }
  $('#asset-motion-play').addEventListener('click',()=>{
    if(assetMotionPlaying){assetPausedByUser=true;pauseAssetMotion();}
    else{assetPausedByUser=false;startAssetMotion(true);}
  });
  $('#asset-motion-restart').addEventListener('click',()=>{
    pauseAssetMotion();assetPausedByUser=false;assetVideos.forEach(v=>v.currentTime=0);startAssetMotion(true);
  });
  new IntersectionObserver(entries=>{
    assetVisible=entries[0].isIntersecting;
    if(assetVisible)startAssetMotion();else pauseAssetMotion();
  },{threshold:.1}).observe($('#asset-detail'));
  $('#asset-marquees').addEventListener('click',e=>{const b=e.target.closest('[data-asset]');if(b){currentAsset=Number(b.dataset.asset);renderAsset();$('#asset-detail').scrollIntoView({behavior:prefersReducedMotion.matches?'instant':'smooth',block:'nearest'});}});
  $('#gallery-pause').addEventListener('click',()=>{
    const paused=$('#asset-marquees').classList.toggle('paused');
    $('#gallery-pause').setAttribute('aria-pressed',paused);
    $('#gallery-pause').innerHTML=paused?'Resume gallery <span aria-hidden="true">▷</span>':'Pause gallery <span aria-hidden="true">Ⅱ</span>';
    $$('#asset-marquees video').forEach(v=>{
      if(paused)v.pause();
      else if(v.dataset.inView==='true'&&!prefersReducedMotion.matches&&!document.hidden)v.play().catch(()=>{});
    });
  });renderAsset();

  const chartMetrics=[{title:'Fixed-position SR (%)',column:1,max:100},{title:'Contact coverage',column:2,max:140},{title:'Varying-position SR (%)',column:3,max:100}];
  $('#metric-charts').innerHTML=chartMetrics.map(metric=>`<div class="metric-chart"><h4>${metric.title} ↑</h4>${data.interactionRows.map((r,i)=>`<div class="bar-row ${i===2?'ours':''}"><span>${escape(r[0].text.replace(' (Ours)',''))}</span><div class="bar-track"><div class="bar ${i===2?'ours':i===1?'manual':''}" style="width:${100*Number(r[metric.column].text)/metric.max}%"></div></div><span class="bar-value">${escape(r[metric.column].text)}</span></div>`).join('')}</div>`).join('');
  function contactEvidence(mode) {
    const root = $('#contact-evidence');
    pauseWithin(root);
    const caption = `<p class="figure-note">${escape(data.figures[mode].caption)}</p>`;
    root.innerHTML = `<div class="paper-figure">${figureMarkup(mode)}</div>${caption}`;
  }
  $$('[data-evidence]').forEach(b=>b.addEventListener('click',()=>{ $$('[data-evidence]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b);});contactEvidence(b.dataset.evidence);}));contactEvidence('coverage');
  let simulationMode='objects',sharedObject=0,simulationAuto=!prefersReducedMotion.matches;
  function simulationVideos(){return $$('#simulation-grid video');}
  function simulationState(){
    const videos=simulationVideos();
    $('#simulation-play').textContent=videos.some(v=>!v.paused)?'Pause all Ⅱ':'Play all ▷';
  }
  function simulation(){
    const controls=$('#simulation-controls'),grid=$('#simulation-grid');pauseWithin(grid);let items;
    if(simulationMode==='objects'){
      controls.innerHTML='<span class="small-label">Robot: AC one</span>';items=data.simulation.objects;
      $('#simulation-description').textContent='AC one · Dishwasher / Faucet / Storage furniture';
    }else{
      controls.innerHTML='<span class="small-label">Shared object</span>'+data.simulation.sharedObjects.map((a,i)=>`<button data-shared-object="${i}" class="${i===sharedObject?'active':''}" aria-pressed="${i===sharedObject}">${escape(a.name)}</button>`).join('');
      const obj=data.simulation.sharedObjects[sharedObject];items=data.simulation.robots.map((robot,i)=>({name:robot,media:obj.clips[i]}));
      $('#simulation-description').textContent=`${obj.name} · AC one / R1 Pro / RM75`;
    }
    grid.innerHTML=items.map((item,i)=>`<div class="simulation-card"><h4>${escape(item.name)}</h4><div id="simulation-clip-${i}"></div></div>`).join('');
    items.forEach((item,i)=>{
      const video=mountMedia($(`#simulation-clip-${i}`),item.media,simulationMode==='objects'?item.robot+' · '+item.name:item.name,{auto:simulationAuto,loop:true});
      if(video?.tagName==='VIDEO')for(const event of ['play','pause'])video.addEventListener(event,simulationState);
    });simulationState();
  }
  $$('[data-simulation]').forEach(b=>b.addEventListener('click',()=>{simulationMode=b.dataset.simulation;$$('[data-simulation]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b);});simulation();}));
  $('#simulation-controls').addEventListener('click',e=>{const b=e.target.closest('[data-shared-object]');if(b){sharedObject=Number(b.dataset.sharedObject);simulation();}});
  $('#simulation-play').addEventListener('click',()=>{
    const videos=simulationVideos();simulationAuto=!videos.some(v=>!v.paused);
    videos.forEach(v=>{v.dataset.auto=String(simulationAuto);if(simulationAuto)v.play().catch(()=>{});else v.pause();});simulationState();
  });
  $('#simulation-restart').addEventListener('click',()=>simulationVideos().forEach(v=>{v.currentTime=0;if(simulationAuto)v.play().catch(()=>{});}));
  simulation();

  // Equal-length, 30 fps presentation clips. Real footage keeps its native timing;
  // the simulation copy follows the reviewed phase-to-frame map saved with the materials.
  let pair=[],pairFrames=0,pairDuration=0,pairPlaying=false,currentTask=0,pairVersion=0,pairFrame=0,pairInitialized=false,pairRequest=0,pairSelectedFrame=0;
  const pairFPS=30;
  const pairControls=['#replay-play','#replay-restart','#replay-progress'];
  const setPairState=playing=>{pairPlaying=playing;$('#replay-play').textContent=playing?'Pause both Ⅱ':'Play both ▷';};
  function pausePair(){pairRequest++;setPairState(false);cancelAnimationFrame(pairFrame);pair.forEach(v=>{v?.pause();if(v)v.playbackRate=1;});}
  const timeText=t=>`${String(Math.floor(t/60)).padStart(2,'0')}:${String(Math.floor(t%60)).padStart(2,'0')}`;
  function currentPairFrame(){return pairPlaying?Math.min(pairFrames-1,Math.max(0,Math.floor((pair[1]?.currentTime||0)*pairFPS+1e-4))):pairSelectedFrame;}
  function updatePairProgress(frame=currentPairFrame()){
    pairSelectedFrame=frame;$('#replay-progress').value=frame;
    $('#replay-time').textContent=`${timeText(frame>=pairFrames-1?pairDuration:frame/pairFPS)} / ${timeText(pairDuration)}`;
  }
  function seekPair(frame){
    if(!pairFrames)return;
    frame=Math.min(pairFrames-1,Math.max(0,Math.round(frame)));pairSelectedFrame=frame;
    // Seek slightly inside the frame to avoid rounding to the preceding frame.
    pair.forEach(v=>{if(v?.tagName==='VIDEO'&&Number.isFinite(v.duration))v.currentTime=(frame+.05)/pairFPS;});
    updatePairProgress(frame);
  }
  function pairReady(){
    if(pairInitialized||pair.length!==2||!pair.every(v=>v?.tagName==='VIDEO'&&v.readyState>=2&&v.videoWidth>0))return;
    const t=data.realTasks[currentTask];
    // Editorial end bounds apply equally to both videos. Full-length sources
    // are retained; the page never plays or scrubs into the excluded tail.
    pairFrames=Math.min(t.playback?.endFrameExclusive??t.alignment.frames,t.alignment.frames,...pair.map(v=>Math.round(v.duration*pairFPS)));
    pairDuration=pairFrames/pairFPS;pairInitialized=true;
    $('#replay-progress').max=pairFrames-1;$('#replay-progress').step=1;
    pairControls.forEach(s=>$(s).disabled=pairFrames<=1);seekPair(0);
  }
  function pairTick(){
    if(!pairPlaying)return;
    const sim=pair[0],real=pair[1];
    if(real.ended||real.currentTime>=(pairFrames-1)/pairFPS){pausePair();seekPair(pairFrames-1);return;}
    updatePairProgress();
    if(!sim.seeking&&sim.readyState>=2&&!real.seeking){
      const drift=real.currentTime-sim.currentTime;
      if(Math.abs(drift)>1/pairFPS){sim.currentTime=real.currentTime;sim.playbackRate=1;}
      else sim.playbackRate=Math.min(1.03,Math.max(.97,1+drift*.6));
    }
    pairFrame=requestAnimationFrame(pairTick);
  }
  async function playPair(){
    if(!pairInitialized||pairFrames<=1)return;
    const version=pairVersion,request=++pairRequest;
    if(pairSelectedFrame>=pairFrames-1)seekPair(0);
    setPairState(true);
    // Wait for both seeks so rapidly scrubbing/restarting cannot launch an old frame.
    const start=performance.now();
    while(pair.some(v=>v.seeking||v.readyState<2)){
      if(request!==pairRequest||version!==pairVersion)return;
      if(performance.now()-start>10000){pausePair();toast('The videos are still loading. Please try again.');return;}
      await new Promise(resolve=>setTimeout(resolve,25));
    }
    if(request!==pairRequest||version!==pairVersion)return;
    const outcomes=await Promise.allSettled(pair.map(v=>v.play()));
    if(version!==pairVersion||request!==pairRequest||!pairPlaying)return;
    if(outcomes.some(r=>r.status==='rejected')){pausePair();toast('Playback could not start. Please try again.');return;}
    cancelAnimationFrame(pairFrame);pairTick();
  }
  function task(index){
    pausePair();currentTask=index;pairVersion++;const version=pairVersion,t=data.realTasks[index];
    $('#replay-task').textContent=t.name;$('#replay-counter').textContent=`${String(index+1).padStart(2,'0')} / ${String(data.realTasks.length).padStart(2,'0')}`;
    pairControls.forEach(s=>$(s).disabled=true);
    $('#replay-progress').value=0;$('#replay-time').textContent='Loading clips…';pairFrames=0;pairDuration=0;pairInitialized=false;pairSelectedFrame=0;
    const onError=()=>{if(version!==pairVersion)return;pausePair();pairFrames=0;pairControls.forEach(s=>$(s).disabled=true);$('#replay-time').textContent='Video unavailable';};
    pair=[mountMedia($('#replay-sim'),t.simulation,t.name+' · Simulation',{controls:false,observeVisibility:false,onError}),mountMedia($('#replay-real'),t.real,t.name+' · Real World',{controls:false,observeVisibility:false,onError})];
    pair.forEach((v,i)=>{
      if(v?.tagName!=='VIDEO')return;v.preload='auto';
      for(const event of ['loadeddata','canplay'])v.addEventListener(event,()=>{if(pairVersion===version)pairReady();});
      v.addEventListener('ended',()=>{if(pairVersion===version&&i===1){pausePair();seekPair(pairFrames-1);}});
    });
    $$('[data-task]').forEach((b,i)=>{b.classList.toggle('active',i===index);b.setAttribute('aria-pressed',i===index);});pairReady();
  }
  $('#task-selector').innerHTML=data.realTasks.map((t,i)=>`<button data-task="${i}" class="${i===0?'active':''}" aria-pressed="${i===0}">${t.thumbnail?`<img src="${escape(t.thumbnail)}" alt="" loading="lazy">`:''}<span>TASK ${String(i+1).padStart(2,'0')}</span><strong>${escape(t.name)}</strong></button>`).join('');
  $('#task-selector').addEventListener('click',e=>{const b=e.target.closest('[data-task]');if(b)task(Number(b.dataset.task));});
  $('#replay-play').addEventListener('click',()=>{if(pairPlaying){const frame=currentPairFrame();pausePair();seekPair(frame);}else playPair();});
  $('#replay-restart').addEventListener('click',()=>{pausePair();seekPair(0);});
  $('#replay-progress').addEventListener('input',e=>{const playing=pairPlaying;pausePair();seekPair(Number(e.target.value));if(playing)playPair();});
  $('#replay-fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('#replay-stage').requestFullscreen();}catch{toast('Fullscreen is not available in this browser.');}});
  task(0);


  function table(headers,rows,caption,extraClass=''){
    return `<div class="table-scroll" tabindex="0" role="region" aria-label="${escape(caption)}"><table class="${extraClass}"><caption class="sr-only">${escape(caption)}</caption><thead><tr>${headers.map(h=>'<th scope="col">'+h.split('|').map(s=>`<span>${escape(s)}</span>`).join('')+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>`<tr class="${r[0].text.includes('AffordArt')?'ours':''}">${r.map((c,i)=>`<${i===0?'th scope="row"':'td'}>${c.bold?'<strong>':''}${escape(c.text)}${c.bold?'</strong>':''}</${i===0?'th':'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function results(type){const root=$('#results-content');if(type==='generation'){root.innerHTML=data.generationGroups.map(g=>`<div class="table-group"><h3>${escape(g.title)}</h3>${table(data.headers,g.rows,g.title)}</div>`).join('')+'<p class="table-caption">AffordArt is evaluated on the corresponding set in each group. Bold marks the best reported value within each group; N/A denotes unavailable results.</p>';}
    else if(type==='ablation'){root.innerHTML=table(['PAM','PT',...data.headers.slice(1)],data.ablationRows,'Ablation of PAM and part visual tokens','ablation-table')+'<p class="table-caption">PAM: Part-Aware Module. PT: part visual tokens. Bold marks the best reported value per metric.</p>';}
  }
  $$('[data-results]').forEach(b=>b.addEventListener('click',()=>{$$('[data-results]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b);});results(b.dataset.results);}));results('generation');
  $('#citation-text').textContent=data.bibtex||`@misc{affordart,
  title = {${data.projectTitle}},
  % Authors and publication details will be added with the public release.
}`;
  if(data.bibtex){$('#citation-status').textContent='If you use this work, please cite:';$('#copy-citation').disabled=false;$('#copy-citation').title='Copy BibTeX';}
  $('#copy-citation').addEventListener('click',async()=>{if(!data.bibtex)return;try{await navigator.clipboard.writeText(data.bibtex);toast('BibTeX copied.');}catch{const range=document.createRange();range.selectNodeContents($('#citation-text'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);toast('Citation selected. Press Ctrl+C or Cmd+C to copy.');}});

  const dialog=$('#figure-dialog');let previousFocus;
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-open-figure],[data-open-asset-image]');if(!b)return;
    let f;
    if(b.dataset.openAssetImage){
      const key=b.dataset.openAssetImage,asset=data.assets[currentAsset],media=asset[key];
      if(!media?.src)return;
      f={src:media.src,caption:`${asset.name} · ${assetMediaFields.find(field=>field.key===key)?.title||key}`};
    }else f=data.figures[b.dataset.openFigure];
    if(!f)return;previousFocus=b;$('#dialog-image').src=f.src;$('#dialog-image').alt=f.caption;$('#dialog-caption').textContent=f.caption;dialog.showModal();document.body.style.overflow='hidden';
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();}});
  const closeDialog=()=>dialog.close();$('.dialog-close').addEventListener('click',closeDialog);dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDialog();}});dialog.addEventListener('close',()=>{document.body.style.overflow='';previousFocus?.focus({preventScroll:true});});
  $('#mobile-nav').innerHTML=$('.desktop-nav').innerHTML;
  const menu=$('.menu-toggle');document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}});menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');$('#mobile-nav').hidden=!open;menu.textContent=open?'×':'☰';});
  $$('#mobile-nav a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');$('#mobile-nav').hidden=true;menu.textContent='☰';}));
  const sections=$$('.desktop-nav a').map(a=>$(a.getAttribute('href'))).filter(Boolean);
  let navFrame = 0;
  const updateNavigation = () => {
    navFrame = 0;
    const threshold = $('.site-header').getBoundingClientRect().height + 170;
    let active = null;
    sections.forEach(section => { if (section.getBoundingClientRect().top <= threshold) active = section.id; });
    $$('.desktop-nav a, #mobile-nav a').forEach(a => {
      const selected = a.getAttribute('href') === '#' + active;
      a.classList.toggle('active', selected);
      if (selected) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', () => { if (!navFrame) navFrame = requestAnimationFrame(updateNavigation); }, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){pausePair();pauseAssetMotion();$$('video').forEach(v=>v.pause());}
    else{
      startAssetMotion();
      $$('video[data-auto="true"]').forEach(v=>{if(v.dataset.inView==='true'&&!prefersReducedMotion.matches&&!v.closest('#asset-marquees.paused'))v.play().catch(()=>{});});
    }
  });
  prefersReducedMotion.addEventListener('change',()=>{
    if(prefersReducedMotion.matches){pauseAssetMotion();$$('video[data-auto="true"]').forEach(v=>v.pause());}
    else startAssetMotion();
  });
  new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)pausePair();},{threshold:.1}).observe($('#replay-stage'));
})();
