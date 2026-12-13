// AVA 1.4: staged runtime/model diagnostics, private on-device inference.
const runtimes=["https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1","https://unpkg.com/@huggingface/transformers@3.8.1/dist/transformers.min.js"];
let runtime,pipe,model,busy=false;
const send=(type,data={})=>self.postMessage({type,...data});
async function getRuntime(){
 if(runtime)return runtime;
 let errors=[];
 for(const url of runtimes){
  try{send("stage",{message:"Loading voice runtime…"});let lib=await import(url);if(!lib.pipeline)throw Error("Missing pipeline");lib.env.allowLocalModels=false;lib.env.useBrowserCache=true;lib.env.backends.onnx.wasm.numThreads=1;runtime=lib;return lib}
  catch(e){errors.push(String(e.message||e))}
 }
 throw Error("Runtime download: "+errors.join(" / "));
}
self.onmessage=async({data:d})=>{
 if(busy)return;busy=true;
 try{
  const lib=await getRuntime(),fa=d.language==="fa-IR";
  const candidates=fa?["armantee/whisper-base-persian-onnx","Xenova/whisper-tiny"]:["Xenova/whisper-tiny.en"];
  if(pipe&&candidates.includes(model)){candidates.splice(candidates.indexOf(model),1);candidates.unshift(model)}
  let errors=[];
  for(const m of candidates){
   try{
    if(!pipe||model!==m){
     if(pipe)try{await pipe.dispose()}catch{}
     pipe=null;model=null;
     send("stage",{message:m.includes("base-persian")?"Loading Persian voice model…":"Loading lightweight voice model…"});
     pipe=await lib.pipeline("automatic-speech-recognition",m,{device:"wasm",dtype:"q8",progress_callback:p=>send("progress",{status:p.status,file:p.file,progress:p.progress})});
     model=m;
    }
    send("processing");
    const out=await pipe(d.audio,{...(fa?{language:"persian",task:"transcribe"}:{}),return_timestamps:false});
    send("result",{text:String(out.text||"").trim(),model});return;
   }catch(e){
    errors.push(m+": "+String(e.message||e));if(pipe)try{await pipe.dispose()}catch{}pipe=null;model=null;
    if(candidates.indexOf(m)<candidates.length-1)send("stage",{message:"First model unavailable. Trying lighter model with the same recording…"});
   }
  }
  throw Error(errors.join(" / "));
 }catch(e){send("error",{message:String(e.message||e)})}finally{busy=false}
};
