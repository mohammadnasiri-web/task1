// AVA 1.6 — self-hosted multilingual Whisper, on-device only.
const root=new URL("./",self.location.href),vendor=new URL("vendor/",root).href;
let pipe=null,busy=false,lastFetch="";
const send=(type,data={})=>self.postMessage({type,...data});
const originalFetch=self.fetch.bind(self);
self.fetch=async(input,init)=>{try{const r=await originalFetch(input,init);if(!r.ok)lastFetch=r.status+" "+r.url;return r}catch(e){lastFetch=String(input?.url||input);throw e}};
async function load(){
 if(pipe)return pipe;
 send("stage",{message:"Loading offline Whisper engine…"});
 const lib=await import(vendor+"transformers.min.js");
 lib.env.allowLocalModels=true;lib.env.allowRemoteModels=false;
 lib.env.localModelPath=new URL("models/",root).href;
 lib.env.useBrowserCache=false;
 const wasm=lib.env.backends.onnx.wasm;
 wasm.numThreads=1;wasm.proxy=false;
 wasm.wasmPaths={mjs:vendor+"ort-wasm-simd-threaded.jsep.mjs",wasm:vendor+"ort-wasm-simd-threaded.jsep.wasm"};
 send("stage",{message:"Initializing multilingual model on this device…"});
 pipe=await lib.pipeline("automatic-speech-recognition","Xenova/whisper-tiny",{device:"wasm",dtype:"q8",local_files_only:true,progress_callback:p=>send("progress",{status:p.status,file:p.file,progress:p.progress})});
 return pipe;
}
self.onmessage=async({data:d})=>{
 if(busy)return;busy=true;lastFetch="";
 try{
  const p=await load();
  if(d.type==="prepare"){send("ready");return;}
  if(!(d.audio instanceof Float32Array)||!d.audio.length)throw Error("No recorded PCM audio");
  send("processing");
  const out=await p(d.audio,{language:d.language==="fa-IR"?"persian":"english",task:"transcribe",return_timestamps:false});
  send("result",{text:String(out.text||"").trim(),model:"Xenova/whisper-tiny"});
 }catch(e){send("error",{message:String(e.message||e)+(lastFetch?" ["+lastFetch+"]":"")});if(pipe)try{await pipe.dispose()}catch{}pipe=null;}finally{busy=false}
};
