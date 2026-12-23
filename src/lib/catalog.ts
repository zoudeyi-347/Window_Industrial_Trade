import {parse} from 'yaml';
import taxonomy from '../data/subcategories.yaml?raw';
export const subcategories:Record<string,{name:string;categoryId:string}> = parse(taxonomy);
export const demo = import.meta.env.CATALOG_DEMO;
import {getCollection,type CollectionEntry} from 'astro:content';
export type Product=CollectionEntry<'products'>;
export const productUrl=(p:Product,category:string)=>'/products/'+category+'/'+p.data.slug+'/';
function unique(values:string[],field:string){
  if(new Set(values).size!==values.length)throw Error('Duplicate '+field);
}
export async function catalog(){
 const all=await getCollection('products'),groups=await getCollection('categories');
 unique(all.map(p=>p.data.productId),'productId');unique(all.map(p=>p.data.slug),'product slug');
 unique(groups.map(c=>c.data.categoryId),'categoryId');unique(groups.map(c=>c.data.slug),'category slug');
 for(const {data:p} of all){
   const category=groups.find(c=>c.data.categoryId===p.categoryId);
   if(!category || (p.status==='published' && category.data.status!=='published'))throw Error('Invalid category for '+p.productId);
   if(p.subcategoryId && subcategories[p.subcategoryId]?.categoryId!==p.categoryId)throw Error('Invalid subcategory for '+p.productId);
   if(p.relatedProductIds.some(id=>!all.some(item=>item.data.productId===id)))throw Error('Unknown related product for '+p.productId);
 }
 const categories=groups.filter(c=>c.data.status==='published').sort((a,b)=>a.data.order-b.data.order);
 const products=all.filter(({data:p})=>categories.some(c=>c.data.categoryId===p.categoryId) && (
   (p.status==='published' && p.verificationStatus==='supplier_verified') ||
   (demo && p.status==='draft' && p.demoVisibility)
 )).sort((a,b)=>a.data.productId.localeCompare(b.data.productId));
 return {categories,products};
}
