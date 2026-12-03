// Pure bootstrap policy and profit calculator. No network calls, publication or spending.
export function economics(x){
 const fields=["incrementalNetRevenueMinor","incrementalVariableCostMinor","advertisingMinor","aiMinor","hostingMinor","laborMinor","otherMinor"];
 if(!x||fields.some(k=>!Number.isSafeInteger(x[k]))||fields.slice(1).some(k=>x[k]<0))return {ready:false,reason:"MISSING_OR_INVALID_FINANCIAL_DATA"};
 if(!["matched_holdout","adjusted_baseline"].includes(x.method))return {ready:false,reason:"BASELINE_NOT_VALIDATED"};
 const costs=fields.slice(1).reduce((a,k)=>a+BigInt(x[k]),0n),net=BigInt(x.incrementalNetRevenueMinor)-costs;
 if(costs>BigInt(Number.MAX_SAFE_INTEGER)||net>BigInt(Number.MAX_SAFE_INTEGER)||net<BigInt(Number.MIN_SAFE_INTEGER))return {ready:false,reason:"OVERFLOW"};
 return {ready:true,incrementalProfitMinor:Number(net),costMinor:Number(costs),method:x.method,estimated:true};
}
export function gate(policy,action){
 if(!policy||!action||policy.killSwitch!==false)return {allow:false,reason:"KILL_SWITCH_OR_MISSING_POLICY"};
 if(!["read","draft","publish","paid_change"].includes(action.kind))return {allow:false,reason:"UNKNOWN_ACTION"};
 if(["read","draft"].includes(action.kind))return {allow:true,reason:"LOCAL_READ_OR_DRAFT_ONLY"};
 if(policy.mode!=="APPROVAL")return {allow:false,reason:"SHADOW_ONLY"};
 if(!["facebook","instagram","google_business","portal","google_ads","meta_ads"].includes(action.channel))return {allow:false,reason:"CHANNEL_NOT_ALLOWED"};
 if(action.approved!==true||action.factsVerified!==true||action.rightsVerified!==true||action.duplicate!==false)return {allow:false,reason:"APPROVAL_OR_QUALITY_REQUIRED"};
 if(action.kind==="publish")return ["facebook","instagram","google_business","portal"].includes(action.channel)?{allow:true,reason:"APPROVED_ORGANIC_ONLY"}:{allow:false,reason:"INVALID_CHANNEL"};
 if(!["google_ads","meta_ads"].includes(action.channel))return {allow:false,reason:"INVALID_PAID_CHANNEL"};
 // Bootstrap never makes advertising changes. Future reservation + provider reconciliation required.
 return {allow:false,reason:"PAID_EXECUTION_NOT_IMPLEMENTED"};
}
