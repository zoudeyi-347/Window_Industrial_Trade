import {defineCollection} from 'astro:content';
import {glob} from 'astro/loaders';
import {z} from 'astro/zod';
import {existsSync} from 'node:fs';
const text=z.string().trim().min(1);
const slug=text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date=z.preprocess(value=>value instanceof Date?value.toISOString().slice(0,10):value,z.iso.date());
const base={
  slug, summary:text,status:z.enum(['draft','review','published','archived']),
  seo:z.object({title:text.optional(),description:text.optional(),noindex:z.boolean().optional()}),
  updatedAt:date
};
const loader=(name:string)=>glob({base:'./src/content/'+name,pattern:'*.md',generateId:({entry})=>entry.slice(0,-3)});
const article=z.strictObject({...base,title:text,tags:z.array(text).default([]),publishedAt:date.optional(),author:text.optional()});
const product=z.strictObject({...base,productId:text.regex(/^[A-Z0-9]+(?:-[A-Z0-9]+)*$/), categoryId:slug,name:text,
  originalEnglishName:text.optional(), subcategoryId:text.optional(), supplierReference:text.optional(), reviewNote:text.optional(),
  verificationStatus:z.enum(['pending_supplier_verification','supplier_verified']).default('pending_supplier_verification'),
  demoVisibility:z.boolean().default(false),
  model:text.nullish(), reviewedBy:text.optional(), sourceReference:text.optional(),verifiedAt:date.nullish(),
  images:z.array(z.strictObject({src:text,alt:text,isPrimary:z.boolean()})),
  specifications:z.array(z.strictObject({key:slug,label:text,value:text,unit:text.optional(),verified:z.boolean()})),
  applications:z.array(text).default([]),customizationOptions:z.array(text).default([]),relatedProductIds:z.array(text).default([]),
  featured:z.boolean().default(false),featuredWeight:z.number().default(0)
}).superRefine((p,ctx)=>{
  const fail=(message:string)=>ctx.addIssue({code:'custom',message});
  for(const image of p.images){
    const prefix='/images/products/'+p.productId+'/';
    if(!image.src.startsWith(prefix)||!/^[-\w]+\.(png|webp|avif|jpe?g)$/i.test(image.src.slice(prefix.length))||!existsSync('public'+image.src))fail('Invalid local image: '+image.src);
  }
  if(p.status==='published' && p.verificationStatus!=='supplier_verified')fail('Publication requires supplier verification');
  if(p.status==='published' && (!p.verifiedAt || p.images.filter(i=>i.isPrimary).length!==1 || !p.seo.title || !p.seo.description))fail('Publication requires verification date, one primary image and SEO copy');
});
export const collections={
  products:defineCollection({loader:loader('products'),schema:product}),
  categories:defineCollection({loader:loader('categories'),schema:z.strictObject({...base,categoryId:slug,name:text,order:z.number()})}),
  solutions:defineCollection({loader:loader('solutions'),schema:article}),
  blog:defineCollection({loader:loader('blog'),schema:article})
};
