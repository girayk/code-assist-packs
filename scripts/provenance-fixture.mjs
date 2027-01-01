import {createHash,generateKeyPairSync,sign} from "node:crypto";

// Build just enough DER for tests. Trust in real certificates comes from npm audit signatures.
const der=(tag,...parts)=>{
  const body=Buffer.concat(parts);
  const size=body.length<128?[body.length]:body.length<256?[0x81,body.length]:[0x82,body.length>>8,body.length&255];
  return Buffer.concat([Buffer.from([tag,...size]),body]);
};
const text=s=>der(0x0c,Buffer.from(s));
const oid=(...bytes)=>der(6,Buffer.from(bytes));
const fulcio=(n,value)=>der(0x30,oid(0x2b,6,1,4,1,0x83,0xbf,0x30,1,n),der(4,text(value)));

export function attestation({repository,commit,name,version}){
  const {privateKey,publicKey}=generateKeyPairSync("ec",{namedCurve:"P-256"});
  const algorithm=der(0x30,oid(0x2a,0x86,0x48,0xce,0x3d,4,3,2));
  const who=der(0x30,der(0x31,der(0x30,oid(0x55,4,3),text("test"))));
  const time=s=>der(0x17,Buffer.from(s));
  const body=der(0x30,der(0xa0,der(2,Buffer.from([2]))),der(2,Buffer.from([1])),algorithm,who,
    der(0x30,time("260101000000Z"),time("270101000000Z")),who,publicKey.export({type:"spki",format:"der"}),
    der(0xa3,der(0x30,fulcio(12,repository),fulcio(13,commit))));
  const certificate=der(0x30,body,algorithm,der(3,Buffer.from([0]),sign("sha256",body,privateKey)));
  const digest=createHash("sha512").update(name+version).digest();
  const type="application/vnd.in-toto+json";
  const payload=Buffer.from(JSON.stringify({predicateType:"https://slsa.dev/provenance/v1",
    subject:[{name:"pkg:npm/"+name.replace("@","%40")+"@"+version,digest:{sha512:digest.toString("hex")}}]}));
  const signed=Buffer.concat([Buffer.from("DSSEv1 "+type.length+" "+type+" "+payload.length+" "),payload]);
  return {
    meta:{name,version,dist:{integrity:"sha512-"+digest.toString("base64")}},
    doc:{attestations:[{predicateType:"https://slsa.dev/provenance/v1",bundle:{
      verificationMaterial:{certificate:{rawBytes:certificate.toString("base64")}},
      dsseEnvelope:{payload:payload.toString("base64"),payloadType:type,signatures:[{sig:sign("sha256",signed,privateKey).toString("base64")}]}}}]}
  };
}
