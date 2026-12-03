// Read-only bridge; fixed destination and no secret or financial data in logs.
function validate(x){
 const keys=["schema_version","storefront","currency","start_date","end_date_exclusive","basis","submitted","payment_confirmed","paid_delivered","cancelled","paid_delivered_order_total_rsd","profit_available"];
 if(!x||typeof x!=="object"||Array.isArray(x)||Object.keys(x).length!==keys.length||keys.some(k=>!Object.hasOwn(x,k))||x.schema_version!==1||x.storefront!=="ruma"||x.currency!=="RSD"||x.basis!=="created_date_cohort_current_status"||x.profit_available!==false)throw Error("Unsupported snapshot contract");
 for(const k of ["submitted","payment_confirmed","paid_delivered","cancelled"])if(!Number.isSafeInteger(x[k])||x[k]<0)throw Error("Invalid count");
 if(x.paid_delivered>x.payment_confirmed||x.payment_confirmed>x.submitted||x.cancelled>x.submitted)throw Error("Inconsistent counts");
 if(typeof x.paid_delivered_order_total_rsd!=="string"||!/^\d+\.\d{2}$/.test(x.paid_delivered_order_total_rsd))throw Error("Invalid monetary value");
 for(const k of ["start_date","end_date_exclusive"])if(typeof x[k]!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(x[k]))throw Error("Invalid date");
 return x;
}
function test(){const sample={schema_version:1,storefront:"ruma",currency:"RSD",start_date:"2026-09-04",end_date_exclusive:"2026-12-03",basis:"created_date_cohort_current_status",submitted:3,payment_confirmed:2,paid_delivered:1,cancelled:0,paid_delivered_order_total_rsd:"3500.00",profit_available:false};validate(sample);let passed=1;for(const bad of [{...sample,customer_phone:"synthetic"},{...sample,storefront:"indjija"},{...sample,paid_delivered:3},{...sample,paid_delivered_order_total_rsd:3500},{...sample,profit_available:true}]){let failed=false;try{validate(bad)}catch{failed=true}if(!failed)throw Error("Invalid contract accepted");passed++}return passed}
if(process.argv.includes("--test"))console.log(test()+" bridge contract checks OK");
else{
 const token=process.env.MARKETING_BRIDGE_TOKEN;
 if(!token||token.length<32)throw Error("MARKETING_BRIDGE_TOKEN missing");
 const res=await fetch("https://cvecararuma-api.onrender.com/internal/marketing/v1/snapshot/",{headers:{Authorization:"Bearer "+token,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(20000)});
 if(!res.ok)throw Error("Bridge HTTP "+res.status);
 const x=validate(await res.json());
 console.log("Bridge contract OK: "+x.storefront+" "+x.start_date+" to "+x.end_date_exclusive+" (exclusive); financial amounts withheld from logs; profit unavailable");
}
