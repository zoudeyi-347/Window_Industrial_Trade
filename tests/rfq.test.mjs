import test from 'node:test';
import assert from 'node:assert/strict';
import {demo} from '../src/lib/rfq.ts';
const sample={name:'Demo',company:'Example',email:'demo@example.invalid',country:'Example',productId:'',quantity:'',message:'Demo request',consent:true};
test('validates locally',()=>assert.equal(demo.submit(sample).message,'Demo only: inquiry validated locally; it has not been sent.'));
for(const [key,value] of Object.entries({name:' ',company:'',email:'invalid',country:'',message:'',quantity:'0',consent:false})){
 test('rejects invalid '+key,()=>assert.equal(demo.submit({...sample,[key]:value}).status,'invalid'));
}
