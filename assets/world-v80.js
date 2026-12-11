/* Creative Space V80 — world archive UI layer. Existing data and actions stay authoritative. */
(function(){
  const svg=(name,size=16)=>{
    const paths={
      file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/>',
      users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
      route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h6.5a3.5 3.5 0 0 0 0-7H8.5a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
      arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
    };
    return `<svg class="lucide" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.file}</svg>`;
  };

  window.world80AtlasSvg=function(){
    return `<svg viewBox="0 0 760 520" aria-hidden="true" focusable="false">
      <defs><radialGradient id="w80core"><stop offset="0" stop-color="#e3262e" stop-opacity=".36"/><stop offset=".58" stop-color="#20272b" stop-opacity=".92"/><stop offset="1" stop-color="#151a1e"/></radialGradient></defs>
      <g class="atlas-grid">${Array.from({length:11},(_,i)=>`<path d="M${i*76} 0V520"/>`).join('')}${Array.from({length:8},(_,i)=>`<path d="M0 ${i*74}H760"/>`).join('')}</g>
      <ellipse class="atlas-orbit" cx="410" cy="250" rx="300" ry="138" transform="rotate(-16 410 250)"/>
      <ellipse class="atlas-orbit o2" cx="410" cy="250" rx="230" ry="196" transform="rotate(24 410 250)"/>
      <circle class="atlas-core" cx="438" cy="250" r="126" fill="url(#w80core)"/>
      <circle class="atlas-ring" cx="438" cy="250" r="60"/><circle class="atlas-ring" cx="438" cy="250" r="31"/>
      <path class="atlas-path" d="M92 356C173 124 338 102 438 250S635 370 714 164"/>
      <g stroke="#eef0f0" stroke-width="1.4"><path d="M424 250h28M438 236v28"/></g>
      <g fill="#e3262e"><circle cx="164" cy="237" r="4"/><circle cx="264" cy="167" r="4"/><circle cx="438" cy="250" r="6"/><circle cx="584" cy="311" r="4"/></g>
    </svg>`;
  };

  window.world80PersonCard=function(p,i){
    const portrait=p.portrait?`<img src="${p.portrait}" alt="${esc(p.name)}">`:`<span class="initial">${esc(p.initial||p.name.slice(0,1))}</span>`;
    return `<button class="w80-person" onclick="worldArchivePerson('${p.id}')"><span class="w80-person-portrait">${portrait}<i class="w80-person-id">ID-${String(i+17).padStart(4,'0')}</i></span><b>${esc(p.name)}</b><small>${esc(p.role||'身份待设')}</small></button>`;
  };

  /* The latest public build referenced this renderer but did not define it. */
  window.worldArchiveSection=window.worldArchiveSection||function(group){
    const entries=worldArchiveGroup(group),label=worldArchiveGroupLabel(group);
    return `<div class="wa-article"><div class="wa-record-header"><div class="wa-record-top"><span class="wa-eyebrow">WORLD ARCHIVE / ${esc(String(group).toUpperCase())}</span><button class="btn small" onclick="worldArchiveCreate()">＋ 新增档案</button></div><h2>${esc(label)}</h2><p>按类别查阅当前世界的设定；每一份档案都可以独立编辑并关联人物与故事。</p></div><div class="wa-article-body">${entries.length?`<div class="wa-article-grid">${entries.map(worldArchiveCard).join('')}</div>`:`<div class="softcard"><b>这个分类还是空的</b><p class="tiny">从第一份「${esc(label)}」档案开始，让世界逐渐显形。</p><button class="btn small" onclick="worldArchiveCreate()">＋ 创建第一份档案</button></div>`}</div></div>`;
  };

  window.worldArchiveHome=function(){
    const info=worldPageValues(),name=archiveWorldName(),index=archiveWorldNames().indexOf(name)+1;
    const settings=(state.worldSettings||[]).map((x,i)=>({...x,i})).filter(x=>(x.world||'改造日')===name);
    const people=scopedWorldPeople(),stories=(state.stories||[]).filter(x=>x.world===name);
    const rules=worldArchiveGroup('rules'),orgs=worldArchiveGroup('orgs'),places=worldArchiveGroup('places');
    const premise=(info.heroText||state.worldDescriptions?.[name]||'一个新的世界，正等待第一份记录。').replace(/<br\s*\/?>/gi,'\n');
    const timeline=['世界建立','制度成形','矛盾浮现','故事发生','当下'];
    return `<main class="w80-home w80-enter" aria-label="${esc(name)}世界档案主页">
      <section class="w80-hero">
        <div class="w80-hero-copy">
          <div class="w80-overline">WORLD ARCHIVE / 世界观</div>
          <div class="w80-title-row">${worldInlineField('heroTitle','h1',esc(info.heroTitle||name),'class="w80-title"')}<span class="w80-world-no">WORLD ${String(index).padStart(3,'0')}</span></div>
          ${worldInlineField('heroText','div',esc(premise).replace(/\n/g,'<br>'),'class="w80-premise"')}
          <div class="w80-meta"><span>世界类型 <b>${esc(info.heroLabel||'独立世界')}</b></span><span>档案总量 <b>${settings.length+people.length}</b></span><span>关联作品 <b>${stories.length}</b></span><span>状态 <b>持续生长</b></span></div>
        </div>
        <div class="w80-atlas" style="${info.coverImage?`--w80-user-cover:url('${info.coverImage}')`:''}">
          ${world80AtlasSvg()}<span class="w80-coordinates">LAT 31°14′27″ N<br>LON 121°28′09″ E<br>ARCHIVE / ${String(index).padStart(3,'0')}</span>
          <button class="w80-atlas-node w80-node-a" onclick="worldArchiveGo('orgs')">A-01　组织制度</button>
          <button class="w80-atlas-node w80-node-b" onclick="worldArchiveGo('places')">A-02　地点场景</button>
          <button class="w80-atlas-node w80-node-c" onclick="worldArchiveGo('people')">A-03　人物样本</button>
          <button class="w80-atlas-node w80-node-d" onclick="worldArchiveGo('rules')">A-04　运行规则</button>
          <div class="w80-edit">${worldEditAction()}${state.worldInlineEditing?'<input type="file" id="wvInlineCoverInput" accept="image/*" hidden onchange="worldPreviewCover(this)">':''}</div>
        </div>
      </section>
      <section class="w80-grid">
        <article class="w80-panel w80-rules w80-corner"><div class="w80-section-head"><small>/ DOSSIER　01</small><span class="w80-file-code">WA-${String(index).padStart(3,'0')}-RULE</span></div><h2>世界规则</h2><p>${esc((rules[0]?.desc||'记录这个世界得以运转的基本法则、限制与代价。').slice(0,120))}</p><button class="w80-action" onclick="worldArchiveGo('rules')">${svg('file')} 进入规则档案 ${svg('arrow')}</button></article>
        <div class="w80-categories"><button class="w80-category w80-corner" onclick="worldArchiveGo('places')"><em>02</em><b>地点与场景</b><small>${places.length} 份资料 · 城市、区域与重要场所</small></button><button class="w80-category w80-corner" onclick="worldArchiveGo('orgs')"><em>03</em><b>组织与阵营</b><small>${orgs.length} 份资料 · 权力、身份与社会秩序</small></button></div>
        <article class="w80-panel w80-people"><div class="w80-section-head"><div><small>PERSONNEL FILES</small><br><b>人物档案</b></div><button class="w80-action" onclick="worldArchiveGo('people')">共 ${people.length} 人 ${svg('arrow')}</button></div><div class="w80-person-strip">${people.slice(0,4).map(world80PersonCard).join('')||`<button class="w80-person" onclick="worldCreatePerson()"><span class="w80-person-portrait"><span class="initial">＋</span></span><b>新增人物</b><small>建立第一份人物档案</small></button>`}</div></article>
      </section>
      <section class="w80-lower">
        <article class="w80-panel w80-timeline w80-corner"><div class="w80-section-head"><div><small>CHRONOLOGY / 04</small><br><b>世界时间线</b></div><button class="w80-action" onclick="worldArchiveGo('timeline')">完整年表 ${svg('arrow')}</button></div><div class="w80-timeline-track">${timeline.map((t,i)=>`<div class="w80-time ${i===1?'active':''}"><b>${t}</b><small>${i===0?'起源与旧秩序':i===1?'关键协议正式生效':i===2?'人物与制度产生冲突':i===3?'关联故事开始推进':'仍在持续记录'}</small></div>`).join('')}</div></article>
        <article class="w80-panel w80-stories w80-corner"><div class="w80-section-head"><div><small>NARRATIVES / 05</small><br><b>关联故事</b></div><button class="w80-action" onclick="worldArchiveGo('stories')">共 ${stories.length} 篇 ${svg('arrow')}</button></div><div class="w80-story-list">${stories.slice(0,3).map((s,i)=>`<button class="w80-story" onclick="worldArchiveGo('stories')"><code>[ST-${String(i+1).padStart(3,'0')}]</code><b>《${esc(s.name)}》</b><span>${esc(s.status||'构思中')}</span></button>`).join('')||'<button class="w80-story" onclick="go(\'stories\')"><code>[ST-000]</code><b>还没有关联故事</b><span>去创建</span></button>'}</div></article>
      </section>
      <footer class="w80-footer"><b>${esc(name)}</b><small>CREATIVE SPACE / WORLD ${String(index).padStart(3,'0')}　·　ALL RECORDS REMAIN EDITABLE</small></footer>
    </main>`;
  };

  const oldRender=window.render;
  if(typeof oldRender==='function'){
    window.render=function(){
      const value=oldRender.apply(this,arguments);
      if(state.page==='worlds'&&(state.worldArchiveNode||'home')==='home')requestAnimationFrame(()=>document.querySelector('.w80-home')?.classList.add('is-ready'));
      return value;
    };
  }
})();
