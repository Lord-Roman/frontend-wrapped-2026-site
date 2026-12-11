import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const raw=JSON.parse(read('src/wrapped-2026.json'));
// Embed just the data used on slides, not internal IDs, user email or diagnostics; include the requested verification query.
const g=raw.gitlab,c=g.commits,m=g.mergeRequests,t=g.tags,y=raw.youtrack;
const report={year:raw.year,timeZone:raw.timeZone,period:{asOf:raw.period.asOf},gitlab:{
  activeRepositories:g.activeRepositories,
  commits:{total:c.total,uniqueTotal:c.uniqueTotal,totalAcrossRepositories:c.totalAcrossRepositories,sharedCommitOccurrences:c.sharedCommitOccurrences,activeDays:c.activeDays,byDayAcrossRepositories:c.byDayAcrossRepositories,lines:c.lines},
  mergeRequests:{created:m.created,merged:m.merged},
  tags:{totalCreatedByMe:t.totalCreatedByMe,byProject:t.byProject},
  repositories:g.repositories.map(({project,commits,openedMRs,mergedMRs})=>({project,commits,openedMRs,mergedMRs}))
},youtrack:{query:y.query,matched:y.matched,resolved:y.resolved,byPriority:y.byPriority}};
const content=JSON.parse(read('src/content.json'));
const json=x=>JSON.stringify(x).replace(/</g,'\\u003c');
const js=read('src/app.js').replace('export function mountWrapped','function mountWrapped');
const html=`<!doctype html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><meta name="theme-color" content="#101019"><title>Frontend Wrapped ${raw.year}</title><style>${read('src/styles.css')}</style></head><body><div id="app"></div><noscript>Для презентации требуется JavaScript.</noscript><!--\n${read('vendor/LICENSE-vue.txt')}\n--><script>${read('vendor/vue.global.prod.js').replace(/<\/script/gi,'<\\/script')}</script><script>${js.replace(/<\/script/gi,'<\\/script')}\nmountWrapped(Vue,${json(report)},${json(content)});</script></body></html>`;
const dest=resolve(process.argv[2]||fileURLToPath(new URL('../frontend-wrapped.html',import.meta.url)));
writeFileSync(dest,html);console.log(dest);
