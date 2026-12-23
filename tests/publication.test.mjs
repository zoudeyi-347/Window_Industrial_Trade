import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,cpSync,symlinkSync,mkdirSync,writeFileSync,readFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {openSync,closeSync} from 'node:fs';
import {stringify} from 'yaml';

test('publication lifecycle, invalid records and catalog integrity',()=>{
 const dir=mkdtempSync(join(tmpdir(),'mulan-test-'));
 const path=(file)=>join(dir,file);
 const build=()=>{
  const log=path('build.log');
  const fd=openSync(log,'w');
  try{
   const result=spawnSync(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'build'],{cwd:dir,stdio:['ignore',fd,fd],env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1',RAYON_NUM_THREADS:'2'}});
   if(result.error)throw result.error;
   return {status:result.status,log:readFileSync(log,'utf8')};
  }finally{closeSync(fd)}
 };
 try{
  for(const file of ['src','public','astro.config.mjs','package.json','tsconfig.json'])cpSync(file,path(file),{recursive:true});
  symlinkSync(resolve('node_modules'),path('node_modules'));
  mkdirSync(path('public/images/products/DEMO-TEST'),{recursive:true});
  writeFileSync(path('public/images/products/DEMO-TEST/demo.png'),Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAE0lEQVQImWP4z8DwnwGM/zMwAAAf7gP9qS/A4gAAAABJRU5ErkJggg==','base64'));
  const product={name:'DEMO test fixture',productId:'DEMO-TEST',categoryId:'pvc-window-machinery',slug:'demo-test',summary:'Synthetic fixture',status:'published',verificationStatus:'supplier_verified',verifiedAt:'2026-12-23',updatedAt:'2026-12-23',images:[{src:'/images/products/DEMO-TEST/demo.png',alt:'DEMO test pixel',isPrimary:true}],specifications:[],seo:{title:'Demo test',description:'Fixture for automated testing'}};
  const record=(data,body='Original body',file='fixture')=>writeFileSync(path('src/content/products/'+file+'.md'),'---\n'+stringify(data)+'---\n\n'+body);
  const run=()=>{const result=build();assert.equal(result.status,0,result.log)};
  const detail='dist/products/pvc-window-machinery/demo-test/index.html';
  const listing=['dist/products/index.html','dist/products/pvc-window-machinery/index.html','dist/sitemap-0.xml'];
  record(product);run();
  assert.ok(existsSync(path('dist/media/DEMO-TEST/demo.png-480.webp')));
  for(const file of listing)assert.match(readFileSync(path(file),'utf8'),/demo-test/);
  assert.match(readFileSync(path(detail),'utf8'),/request-quote\/\?productId=DEMO-TEST/);
  record(product,'Changed body');run();assert.match(readFileSync(path(detail),'utf8'),/Changed body/);
  for(const status of ['draft','review','archived']){
   record({...product,status});run();assert.equal(existsSync(path(detail)),false);
   for(const file of listing)assert.doesNotMatch(readFileSync(path(file),'utf8'),/demo-test/);
  }
  for(const [patch,error] of [[{categoryId:'missing'},/Invalid category/],[{verificationStatus:'pending_supplier_verification'},/supplier verification/],[{images:[]},/primary image/],[{updatedAt:'invalid'},/date/i]]){
   record({...product,...patch});const result=build();assert.equal(result.status,1,result.log);assert.match(result.log,error);
  }
  record(product);for(const [patch,error] of [[{slug:'alternate'},/Duplicate productId/],[{productId:'OTHER',status:'draft',images:[]},/Duplicate product slug/]]){
   record({...product,...patch},'Duplicate','duplicate');const result=build();assert.equal(result.status,1,result.log);assert.match(result.log,error);
  }
 }finally{rmSync(dir,{recursive:true,force:true})}
});
