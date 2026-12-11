/* One shared Vue application for Vite and the offline HTML edition. */
export function mountWrapped(Vue, report, content) {
  const {createApp, ref, computed, onMounted, onBeforeUnmount, nextTick} = Vue;
  const g = report.gitlab, c = g.commits, m = g.mergeRequests, t = g.tags, y = report.youtrack;
  const year = report.year;
  const int = n => new Intl.NumberFormat('ru-RU', {maximumFractionDigits:0}).format(n);
  const decimal = n => new Intl.NumberFormat('ru-RU', {minimumFractionDigits:1, maximumFractionDigits:1}).format(n);
  const pct = (n, d) => d ? Math.round(n / d * 100) : 0;
  const short = path => path.split('/').at(-1);
  const colors = ['lime','violet','blue','peach','pink'];
  const priorColors = ['#bba6ff','#83d5ff','#ffac86','#ff838d'];
  const repoList = [...g.repositories].sort((a,b) => (b.commits ?? 0)-(a.commits ?? 0));
  const repoTotal = c.totalAcrossRepositories ?? c.total;
  const activeDays = c.byDayAcrossRepositories ? Object.values(c.byDayAcrossRepositories).filter(n=>n>0).length : c.activeDays;
  const issueQuery = (y.query ?? '').replace(/\bfor:\s*me\b/i, 'for: '+(content.youtrackAssignee || 'me'));
  const youtrackKey = 'frontend-wrapped-youtrack-url';
  function readYouTrackUrl(){try{return content.youtrackUrl || localStorage.getItem(youtrackKey) || '';}catch{return content.youtrackUrl || '';}}
  function issueSearchUrl(base){
    const u=new URL(base);
    if(!['https:','http:'].includes(u.protocol)||u.username||u.password) throw new Error('Invalid URL');
    u.pathname=u.pathname.replace(/\/+$/,'').replace(/\/issues$/,'')+'/issues';
    u.search=''; u.hash=''; u.searchParams.set('q',issueQuery); return u.href;
  }
  const issues = y.matched ?? y.resolved;
  const p = y.byPriority ?? {};
  const priorityNames = ['Нормальный','Серьёзный','Срочный','Критический'];
  const priorityValues = [(p['Нормальный']??0)+(p.Normal??0), (p['Серьезный']??0)+(p['Серьёзный']??0),p['Срочный']??0,p['Критический']??0];
  const priorities = priorityNames.map((name,i)=>({name,value:priorityValues[i],color:priorColors[i]}));
  const other = issues-priorityValues.reduce((a,b)=>a+b,0);
  if(other>0) priorities.push({name:'Другие / не указано',value:other,color:'#79758b'});
  const elevated = priorityValues.slice(1).reduce((a,b)=>a+b,0);
  const urgent = priorityValues[2]+priorityValues[3];
  const tagTop = Object.entries(t.byProject??{}).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([name,value],i)=>({name:short(name).replace(/^landing-/,'').replace(/^./,s=>s.toUpperCase()),value,color:colors[i]}));
  const mrTop = [...g.repositories].sort((a,b)=>b.mergedMRs-a.mergedMRs).slice(0,4).map((r,i)=>({name:short(r.project).replace(/^landing-/,''),value:r.mergedMRs,color:colors[i]}));
  const mrTopSum = mrTop.reduce((a,b)=>a+b.value,0);
  const circumference = 2*Math.PI*76;
  let priorOffset=0;
  const segments = priorities.map(x=>{const length=issues?x.value/issues*circumference:0;const offset=priorOffset;priorOffset+=length;return {...x,length,offset};});
  const stats = [
    {value:repoTotal,label:'Коммитов',color:'lime'},
    {value:issues,label:'Решённых задач',color:'violet'},
    {value:c.lines.additions+c.lines.deletions,label:'Добавлений и удалений суммарно',color:'blue',wide:true},
    {value:m.merged,label:'Влитых MR',color:'peach'},
    {value:t.totalCreatedByMe,label:'Созданных тегов',color:'pink'},
    {value:g.activeRepositories,label:'Репозиториев',color:'yellow'}
  ];
  const base = [
    {key:'cover',eyebrow:'PERSONAL YEAR IN REVIEW',title:'Frontend Wrapped'},
    {key:'repos',eyebrow:'MULTIBRAND DEVELOPMENT',title:'Один разработчик. Множество проектов.'},
    {key:'mrs',eyebrow:'MERGE REQUESTS',title:'Ready to merge'},
    {key:'tags',eyebrow:'TAG ACTIVITY',title:'Не всё проходит через MR'},
    {key:'issues',eyebrow:'YOUTRACK',title:'Mission completed'},
    {key:'activity',eyebrow:'DAILY ACTIVITY',title:'В среднем за день'},
    {key:'lines',eyebrow:'THE CODE YOU LEFT BEHIND',title:'Между строк'},
    {key:'numbers',eyebrow:'THE NUMBERS',title:'Мой год в цифрах'}
  ];
  const closing = (content.closingSlides??[]).map(s=>({...s, title:s.title.replace('{nextYear}',String(year+1)),draft:!(s.items??[]).some(x=>x.title?.trim())}));
  const slides = [...base,...closing];
  const date = new Intl.DateTimeFormat('ru-RU',{timeZone:report.timeZone||'UTC'}).format(new Date(report.period.asOf));
  document.title=`Frontend Wrapped ${year}`;
  const template = `
    <main class="deck" :class="{ 'overview-open': overview }">
      <header class="topbar">
        <button class="brand" @click="go(0)" title="На первый слайд"><span class="brand-mark">&lt;/&gt;</span><span>FRONTEND<span class="brand-sub">WRAPPED / {{year}}</span></span></button>
        <div class="top-actions">
          <span class="date-label">Данные на {{date}}</span>
          <button class="icon-btn" @click="overview=!overview" :aria-expanded="overview" aria-label="Все слайды" title="Все слайды (O)"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg></button>
          <button class="icon-btn" @click="toggleFullscreen" :aria-label="fullscreen?'Выйти из полноэкранного режима':'Полноэкранный режим'" title="Полноэкранный режим (F)"><svg v-if="!fullscreen" viewBox="0 0 24 24" fill="none"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/></svg><svg v-else viewBox="0 0 24 24" fill="none"><path d="M3 8h5V3M21 8h-5V3M16 21v-5h5M8 21v-5H3"/></svg></button>
        </div>
      </header>
      <div class="progress" role="group" aria-label="Прогресс презентации"><button v-for="(s,i) in slides" :key="s.key" :class="{done:i<index, current:i===index}" :aria-current="i===index?'step':undefined" :aria-label="'Слайд '+(i+1)+': '+s.title" @click="go(i)"></button></div>
      <section v-if="overview" class="overview" aria-label="Оглавление">
        <div class="overview-heading"><div><div class="eyebrow">SLIDE INDEX</div><h2>Все слайды</h2></div><button class="icon-btn" @click="overview=false" aria-label="Закрыть">✕</button></div>
        <div class="overview-grid"><button v-for="(s,i) in slides" :key="s.key" @click="go(i)" :class="{selected:i===index}"><span class="eyebrow">{{pad(i+1)}} / {{s.eyebrow}}</span><strong>{{s.title}}</strong><span v-if="s.draft" class="draft-label">Черновик</span></button></div>
      </section>
      <div v-else class="stage" @touchstart.passive="touchStart" @touchend.passive="touchEnd">
        <article class="slide" :class="'slide-'+slide.key" :key="slide.key" :aria-label="slide.title">
          <header class="slide-head"><span class="eyebrow">{{pad(index+1)}} / {{slide.eyebrow}}</span><span class="slide-year">{{year}} <span class="small-cross">✳</span></span></header>
          <template v-if="slide.key==='cover'">
            <div class="cover-art" aria-hidden="true"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit orbit-c"></div><div class="cover-code">&lt; / &gt;</div><div class="orbit-dot"></div></div>
            <div class="cover-body"><div v-if="authorName" class="cover-author reveal">{{authorName}}</div><div class="hero-kicker reveal">FRONTEND WRAPPED</div><div class="cover-year reveal" style="--i:1">{{year}}</div><h1 class="reveal" style="--i:2">A year in code<span class="lime">.</span></h1><p class="lead reveal" style="--i:3">Один год. Множество проектов. Тысячи изменений.</p></div>
            <footer class="slide-foot"><span>GITLAB × YOUTRACK</span><span>Данные на {{date}}</span></footer>
          </template>
          <template v-else-if="slide.key==='numbers'">
            <h1 class="slide-title reveal">Мой год в цифрах<span class="lime">.</span></h1>
            <div class="stats-grid"><div v-for="(s,i) in stats" :key="s.label" class="metric reveal" :style="{'--i':i+1}"><span :class="['metric-value',s.color,{'metric-value-wide':s.wide}]" v-count="s.value">{{int(s.value)}}</span><span class="metric-label">{{s.label}}</span></div></div>
            <footer class="slide-foot"><span>GITLAB × YOUTRACK</span><span>01.01 — {{date}}</span></footer>
          </template>
          <template v-else-if="slide.key==='lines'">
            <h1 class="slide-title reveal">Между строк<span class="lime">.</span></h1>
            <div class="lines-body"><div class="line-fig reveal" style="--i:1"><span class="eyebrow">01 / ADDITIONS</span><span class="line-number lime">+<span v-count="c.lines.additions">{{int(c.lines.additions)}}</span></span><span class="metric-label">Добавлено строк</span></div><div class="line-fig reveal" style="--i:2"><span class="eyebrow">02 / DELETIONS</span><span class="line-number red">−<span v-count="c.lines.deletions">{{int(c.lines.deletions)}}</span></span><span class="metric-label">Удалено строк</span></div></div>
            <div class="lines-summary reveal" style="--i:3"><div class="line-strip"><span :style="{width:pct(c.lines.additions,c.lines.additions+c.lines.deletions)+'%'}"></span><span></span></div><div class="split-summary"><div><strong class="violet" v-count="c.lines.additions+c.lines.deletions">{{int(c.lines.additions+c.lines.deletions)}}</strong><span>Добавлений и удалений суммарно</span></div><p>Иногда лучший код — удалённый код.</p></div></div>
            <footer class="slide-foot"><span>Без merge-коммитов и повторяющихся SHA</span></footer>
          </template>
          <template v-else-if="slide.key==='repos'">
            <h1 class="slide-title compact-title reveal">Один разработчик.<br>Множество проектов<span class="lime">.</span></h1>
            <div class="repos-body"><div class="repos-left"><div class="repo-hero reveal" style="--i:1"><strong class="lime" v-count="g.activeRepositories">{{int(g.activeRepositories)}}</strong><span>Репозиториев</span></div><div class="repo-hero second reveal" style="--i:2"><strong class="violet" v-count="repoTotal">{{int(repoTotal)}}</strong><span>Коммитов с учётом всех репозиториев</span></div></div><div class="ranking reveal" style="--i:2"><div class="eyebrow">TOP 5 / РЕПОЗИТОРИИ</div><div v-for="(r,i) in repoList.slice(0,5)" :key="r.project" class="bar-row" :style="{'--i':i}"><div class="bar-label"><span>{{short(r.project)}}</span><b>{{int(r.commits)}}</b></div><div class="bar-track"><span :class="colors[i]+'-bg'" :style="{width:(r.commits/repoList[0].commits*100)+'%'}"></span></div></div></div></div>
            <footer class="slide-foot"><span>Мультибрендовая разработка</span><span>Коммиты в разрезе репозиториев</span></footer>
          </template>
          <template v-else-if="slide.key==='mrs'">
            <h1 class="slide-title reveal">Ready to merge<span class="lime">.</span></h1>
            <div class="mr-body"><div class="hero-panel reveal" style="--i:1"><div class="hero-number lime" v-count="m.merged">{{int(m.merged)}}</div><div class="hero-label">Влитых Merge Requests</div><div class="support-number"><b class="violet" v-count="m.created">{{int(m.created)}}</b><span>Созданных MR за период</span></div></div><div class="ranking reveal" style="--i:2"><div class="eyebrow">TOP 4 / ВЛИТЫЕ MR</div><div v-for="(r,i) in mrTop" :key="r.name" class="bar-row"><div class="bar-label"><span>{{r.name}}</span><b>{{int(r.value)}}</b></div><div class="bar-track"><span :class="r.color+'-bg'" :style="{width:(r.value/mrTop[0].value*100)+'%'}"></span></div></div><div class="mini-insight"><b class="lime">{{pct(mrTopSum,m.merged)}}%</b><span>влитых MR — в этих четырёх репозиториях</span></div></div></div>
            <footer class="slide-foot"><span>Слияния за отчётный период</span><span>Создание и слияние — отдельные события</span></footer>
          </template>
          <template v-else-if="slide.key==='tags'">
            <h1 class="slide-title reveal">Не всё проходит через MR<span class="lime">.</span></h1>
            <div class="tags-body"><div class="hero-panel reveal" style="--i:1"><div class="tag-art" aria-hidden="true"><svg viewBox="0 0 160 160" fill="none"><path d="M20 24h68l52 52-64 64-56-56V24Z"/><circle cx="49" cy="52" r="9"/><path d="M97 13l52 52"/></svg></div><div class="hero-number lime" v-count="t.totalCreatedByMe">{{int(t.totalCreatedByMe)}}</div><div class="hero-label">Созданных тегов</div><div class="metric-label">В {{Object.keys(t.byProject??{}).length}} репозиториях</div></div><div class="tag-grid"><div v-for="(r,i) in tagTop" :key="r.name" class="metric reveal" :style="{'--i':i+2}"><span :class="['metric-value',r.color]" v-count="r.value">{{int(r.value)}}</span><span class="metric-label">{{r.name}}</span></div></div></div>
            <footer class="slide-foot"><span>Git-теги · личная активность</span></footer>
          </template>
          <template v-else-if="slide.key==='issues'">
            <h1 class="slide-title reveal">Mission completed<span class="lime">.</span></h1>
            <div class="issues-body"><div class="hero-panel reveal" style="--i:1"><div class="hero-number lime" v-count="issues">{{int(issues)}}</div><div class="hero-label">Решённых задач</div><div class="support-number"><b class="peach" v-count="urgent">{{int(urgent)}}</b><span>Срочных и критических задач</span></div></div><div class="priority-panel reveal" style="--i:2"><div class="eyebrow">ПРИОРИТЕТЫ ЗАДАЧ</div><div class="donut-layout"><svg viewBox="0 0 200 200" class="donut" role="img" :aria-label="pct(elevated,issues)+' процентов повышенного приоритета'"><circle cx="100" cy="100" r="76" fill="none" stroke="#292637" stroke-width="24"/><circle v-for="s in segments.filter(x=>x.length>0)" :key="s.name" cx="100" cy="100" r="76" fill="none" :stroke="s.color" stroke-width="24" :stroke-dasharray="Math.max(0,s.length-3)+' '+(circumference-Math.max(0,s.length-3))" :stroke-dashoffset="-s.offset" transform="rotate(-90 100 100)"/><text x="100" y="102" class="donut-value">{{pct(elevated,issues)}}%</text><text x="100" y="119" class="donut-caption">выше обычного</text></svg><div class="legend"><div v-for="p in priorities" :key="p.name"><span class="legend-dot" :style="{background:p.color}"></span><span>{{p.name}}</span><b>{{int(p.value)}}</b></div></div></div></div></div>
            <footer class="slide-foot query-foot"><span class="query-label">YOUTRACK QUERY</span><a class="query-link" :href="queryHref || '#'" target="_blank" rel="noopener noreferrer" @click="openQuery" title="Открыть задачи в YouTrack"><span>{{issueQuery}}</span><span class="query-arrow" aria-hidden="true">↗</span></a></footer>
          </template>
          <template v-else-if="slide.key==='activity'">
            <div class="activity-art" aria-hidden="true"><svg viewBox="0 0 400 180" fill="none"><path d="M0 126h34l18-25 16 25h34l26-60 25 60h34l28-90 28 90h33l19-43 22 43h83"/><path d="M0 150h400" class="baseline"/></svg></div>
            <h1 class="slide-title reveal">В среднем за день<span class="lime">.</span></h1>
            <div class="activity-main reveal" style="--i:1"><div class="activity-number lime">{{decimal(repoTotal/Math.max(activeDays,1))}}</div><div class="hero-label">Коммита<br>за активный день</div></div>
            <div class="activity-summary reveal" style="--i:2"><div><b class="violet" v-count="activeDays">{{int(activeDays)}}</b><span>Дня с коммитами</span></div><div><b class="blue" v-count="repoTotal">{{int(repoTotal)}}</b><span>Коммитов</span></div></div>
            <footer class="slide-foot"><span>Учитываются только дни с коммитами</span><span>По всем репозиториям</span></footer>
          </template>
          <template v-else>
            <h1 class="slide-title reveal">{{slide.title}}</h1><p class="lead reveal" style="--i:1">{{slide.subtitle}}</p>
            <div v-if="!slide.draft" class="editorial-grid"><div v-for="(item,i) in slide.items.filter(x=>x.title?.trim())" :key="i" class="editorial-card reveal" :style="{'--i':i+2}"><span class="editorial-index">{{pad(i+1)}}</span><h2>{{item.title}}</h2><p>{{item.description}}</p></div></div>
            <div v-else class="editorial-grid"><div v-for="(prompt,i) in slide.prompts" :key="prompt" class="editorial-card placeholder reveal" :style="{'--i':i+2}"><span class="editorial-index">{{pad(i+1)}}</span><h2>{{prompt}}</h2><p>Добавить свой пример</p></div></div>
            <footer class="slide-foot"><span v-if="slide.draft" class="draft-label">ЧЕРНОВИК · Заполни src/content.json</span><span v-else>FRONTEND WRAPPED / {{year}}</span><span v-if="slide.key==='next'">NEXT / {{year+1}}</span></footer>
          </template>
        </article>
      </div>
      <footer class="navigation"><div class="nav-info"><span class="page-number">{{pad(index+1)}} <span>/ {{pad(slides.length)}}</span></span><span class="key-hint">← → для переключения · F — полный экран</span></div><div class="nav-buttons"><button class="nav-btn back" :disabled="index===0" @click="go(index-1)" aria-label="Предыдущий слайд">←</button><button class="nav-btn next" @click="go(index===slides.length-1?0:index+1)" :aria-label="index===slides.length-1?'В начало':'Следующий слайд'"><span>{{index===slides.length-1?'В начало':'Далее'}}</span><span>{{index===slides.length-1?'↺':'→'}}</span></button></div></footer>
      <div v-if="notice" class="notice" role="status">{{notice}}</div>
    </main>`;
  const app = createApp({
    template,
    setup(){
      const index=ref(0), overview=ref(false), fullscreen=ref(false), notice=ref('');
      const slide=computed(()=>slides[index.value]);
      const youtrackUrl=ref(readYouTrackUrl());
      const queryHref=computed(()=>{try{return issueSearchUrl(youtrackUrl.value);}catch{return '';}});
      function openQuery(e){
        if(queryHref.value)return;
        e.preventDefault();
        const base=window.prompt('Укажи адрес вашего YouTrack (из YOUTRACK_URL в .env). Адрес будет сохранён в этом браузере.');
        if(!base)return;
        try{
          const url=issueSearchUrl(base.trim());
          youtrackUrl.value=base.trim();
          try{localStorage.setItem(youtrackKey,youtrackUrl.value);}catch{}
          window.open(url,'_blank','noopener,noreferrer');
        }catch{notice.value='Некорректный адрес YouTrack. Укажи полный URL с https://.';clearTimeout(timer);timer=setTimeout(()=>notice.value='',3500);}
      }
      let x=0,y0=0, timer;
      function go(n){index.value=Math.max(0,Math.min(slides.length-1,n)); overview.value=false; nextTick(()=>{document.querySelector('.stage')?.scrollTo(0,0);window.scrollTo(0,0);});}
      async function toggleFullscreen(){try{if(document.fullscreenElement){await document.exitFullscreen();}else if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();}else{throw new Error('unsupported');}}catch{notice.value='Полноэкранный режим недоступен. Используй F11 в браузере.';clearTimeout(timer);timer=setTimeout(()=>notice.value='',3500);}}
      function syncFullscreen(){fullscreen.value=Boolean(document.fullscreenElement);}
      function keys(e){if(e.altKey||e.ctrlKey||e.metaKey||e.target?.matches('input,textarea,select,[contenteditable]'))return;if(e.key==='Escape'){overview.value=false;return;}if(e.key.toLowerCase()==='f'){e.preventDefault();toggleFullscreen();return;}if(e.key.toLowerCase()==='o'){e.preventDefault();overview.value=!overview.value;return;}if(e.key===' '&&e.target?.closest('button,a'))return;switch(e.key){case 'ArrowRight':case 'ArrowDown':case 'PageDown':case ' ':e.preventDefault();go(index.value+1);break;case 'ArrowLeft':case 'ArrowUp':case 'PageUp':e.preventDefault();go(index.value-1);break;case 'Home':e.preventDefault();go(0);break;case 'End':e.preventDefault();go(slides.length-1);break;}}
      function touchStart(e){x=e.changedTouches[0].clientX;y0=e.changedTouches[0].clientY;}
      function touchEnd(e){const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)go(index.value+(dx<0?1:-1));}
      onMounted(()=>{window.addEventListener('keydown',keys);document.addEventListener('fullscreenchange',syncFullscreen);});
      onBeforeUnmount(()=>{window.removeEventListener('keydown',keys);document.removeEventListener('fullscreenchange',syncFullscreen);clearTimeout(timer);});
      return {index,overview,fullscreen,notice,slide,go,toggleFullscreen,touchStart,touchEnd,slides,year,authorName:content.authorName,date,int,decimal,pct,short,pad:n=>String(n).padStart(2,'0'),stats,c,g,m,t,repoTotal,repoList,colors,mrTop,mrTopSum,tagTop,issues,activeDays,issueQuery,queryHref,openQuery,priorities,segments,circumference,elevated,urgent};
    }
  });
  app.directive('count',{
    mounted(el,{value}){
      if(!Number.isFinite(value)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      let start=0;
      const tick=time=>{if(!start)start=time;const fraction=Math.min((time-start)/850,1);el.textContent=int(Math.round(value*(1-Math.pow(1-fraction,3))));if(fraction<1)el._counter=requestAnimationFrame(tick);};
      el._counter=requestAnimationFrame(tick);
    },beforeUnmount(el){cancelAnimationFrame(el._counter);}
  });
  return app.mount('#app');
}
