import {getCollection} from 'astro:content';
export const sections={solutions:'Solutions',blog:'Field notes'} as const;
export async function articles(section:keyof typeof sections){
 const entries=await getCollection(section);
 if(new Set(entries.map(e=>e.data.slug)).size!==entries.length)throw Error('Duplicate slug in '+section);
 return entries.filter(e=>e.data.status==='published').sort((a,b)=>a.id.localeCompare(b.id));
}
