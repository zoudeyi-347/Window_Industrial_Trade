export interface RFQPayload {name:string;company:string;email:string;country:string;productId:string;quantity:string;message:string;consent:boolean}
export type LeadStatus='validated-locally'|'invalid';
export interface RFQResult {status:LeadStatus;message:string}
export interface RFQTransport {submit(payload:RFQPayload):RFQResult}
export const demo:RFQTransport={submit(p){
 const valid=[p.name,p.company,p.country,p.message].every(v=>v.trim().length>0)&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim())&&p.consent&&(!p.quantity||/^[1-9]\d*$/.test(p.quantity));
 return valid?{status:'validated-locally',message:'Demo only: inquiry validated locally; it has not been sent.'}:{status:'invalid',message:'Check required fields, email, whole-number quantity and consent.'};
}};
