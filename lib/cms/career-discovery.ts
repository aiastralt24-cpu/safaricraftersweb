import {employmentLabels,careerWindowState,careerStateLabels} from './career-display.ts';
import {usesCmsCareer,publicCareerConfig,readPublishedCareerList} from './public-career-runtime.ts';
import {resolveSeoDefaults} from './seo-resolution.ts';
import type {GlobalSettings} from './global-settings.ts';
type Items=Awaited<ReturnType<typeof readPublishedCareerList>>;
const fallback:GlobalSettings['seo']={titleTemplate:'%s',description:'',indexing:'index'};
export async function loadCareerDiscovery(env:Record<string,string|undefined>=process.env,fetcher:typeof fetch=fetch){if(!usesCmsCareer(env))return null;return readPublishedCareerList(publicCareerConfig(env,fetcher));}
function resolved(item:Items[number],defaults:GlobalSettings['seo']|undefined,origin:string){return resolveSeoDefaults(item.seo,defaults??fallback,{origin,path:item.path,title:item.title});}
export function careerSearchItems(items:Items,defaults?:GlobalSettings['seo'],origin='https://www.safaricrafters.com'){
 return items.filter(item=>{const seo=resolved(item,defaults,origin);return seo.indexing.value!=='noindex'&&seo.canonical.value===new URL(item.path,origin).href;}).map(item=>({title:item.title,href:item.path,type:'Career' as const,detail:employmentLabels[item.employment]+' · '+careerStateLabels[careerWindowState(item,Date.now())],searchText:item.summary}));
}
export function careerSitemapItems(items:Items,defaults?:GlobalSettings['seo'],origin='https://www.safaricrafters.com'){
 const eligible=items.filter(item=>resolved(item,defaults,origin).sitemap.value);if(!eligible.length)return [];
 return [{url:new URL('/careers',origin).href,lastModified:new Date(Math.max(...eligible.map(item=>Date.parse(item.modifiedAt))))},...eligible.map(item=>({url:new URL(item.path,origin).href,lastModified:new Date(item.modifiedAt)}))];
}
