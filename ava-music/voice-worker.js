// AVA 1.5: same-origin assets first, remote fallback, private local inference.
const root=new URL("./",self.location.href), vendor=new URL("vendor/",root).href;
const runtimes=[vendor+"transformers.min.js","https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js","https://unpkg.com/@huggingface/transformers@3.8.1/dist/transformers.min.js"];
let runtime,pipe,model,busy=false,lastFetch="";
const send=(type,data={})=>self.postMessage({type,...data});
const originalFetch=self.fetch.bind(self);
self.fetch=async(input,init)=>{try{const r=await originalFetch(input,init);if(!r.ok)lastFetch=r.status+" "+new URL(r.url||String(input),root).pathname;return r}catch(e){let u;try{u=new URL(typeof input==="string"?input:input.url||String(input),root);lastFetch=u.host+u.pathname}catch{}throw e}};
async function available(url){try{const r=await originalFetch(url,{method:"HEAD",cache:"no-cache"});return r.ok&&!String(r.headers.get("content-type")).includes("text/html")}catch{return false}}
async function getRuntime(){
 if(runtime)return runtime;
 let errors=[];
 for(const url of runtimes){
  try{if(url.startsWith(vendor)&&!await available(url))continue;
   send("stage",{message:url.startsWith(vendor)?"Loading AVA voice runtime…":"Loading backup voice runtime…"});
   const lib=await import(url);if(!lib.pipeline)throw Error("Missing pipeline");
   lib.env.allowLocalModels=true;lib.env.localModelPath=new URL("models/",root).href;
   lib.env.allowRemoteModels=true;lib.env.useBrowserCache=true;
   lib.env.backends.onnx.wasm.numThreads=1;lib.env.backends.onnx.wasm.proxy=false;
   lib.env.backends.onnx.wasm.wasmPaths=new URL("./",url).href;
   runtime=lib;return lib;
  }catch(e){errors.push(String(e.message||e))}
 }
 throw Error("Runtime download: "+errors.join(" / "));
}
self.onmessage=async({data:d})=>{
 if(busy)return;busy=true;
 try{
  const lib=await getRuntime(),fa=d.language==="fa-IR";
  const tiny="Xenova/whisper-tiny";
  const local=await available(new URL("models/"+tiny+"/config.json",root).href);
  const candidates=[...(local?[{id:tiny,local:true}]:[]),{id:tiny,local:false},...(fa?[{id:"armantee/whisper-base-persian-onnx",local:false}]:[])];
  if(pipe){const n=candidates.findIndex(c=>model===c.id+":"+c.local);if(n>0)candidates.unshift(candidates.splice(n,1)[0])}
  let errors=[];
  for(const c of candidates){
   const key=c.id+":"+c.local;lastFetch="";
   try{
    if(!pipe||model!==key){
     if(pipe)try{await pipe.dispose()}catch{}
     pipe=null;model=null;
     lib.env.allowRemoteModels=!c.local;lib.env.allowLocalModels=c.local;
     send("stage",{message:c.local?"Loading voice model from AVA…":"Loading backup voice model…"});
     pipe=await lib.pipeline("automatic-speech-recognition",c.id,{device:"wasm",dtype:"q8",local_files_only:c.local,progress_callback:p=>send("progress",{status:p.status,file:p.file,progress:p.progress})});
     model=key;
    }
    send("processing");
    const out=await pipe(d.audio,{language:fa?"persian":"english",task:"transcribe",return_timestamps:false});
    send("result",{text:String(out.text||"").trim(),model:c.id});return;
   }catch(e){errors.push((c.local?"AVA":"Remote")+" "+c.id+": "+String(e.message||e)+(lastFetch?" ["+lastFetch+"]":""));if(pipe)try{await pipe.dispose()}catch{}pipe=null;model=null;}
  }
  throw Error(errors.join(" / "));
 }catch(e){send("error",{message:String(e.message||e)})}finally{busy=false}
};
