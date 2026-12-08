import express from 'express';
import webpush from 'web-push';
import { readFileSync,writeFileSync,renameSync,mkdirSync } from 'node:fs';
import { resolve,dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { timingSafeEqual } from 'node:crypto';
const {ACCESS_KEY,VAPID_PUBLIC_KEY,VAPID_PRIVATE_KEY,VAPID_SUBJECT,PORT='3000',PUSH_DATA='./private-data/push.json'}=process.env;
if(!ACCESS_KEY||ACCESS_KEY.length<32||!VAPID_PUBLIC_KEY||!VAPID_PRIVATE_KEY||!VAPID_SUBJECT)throw Error('Set ACCESS_KEY (32+ chars), VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT.');
webpush.setVapidDetails(VAPID_SUBJECT,VAPID_PUBLIC_KEY,VAPID_PRIVATE_KEY);
const dataPath=resolve(PUSH_DATA);mkdirSync(dirname(dataPath),{recursive:true,mode:0o700});
let store={};try{store=JSON.parse(readFileSync(dataPath,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e}
function persist(){writeFileSync(dataPath+'.tmp',JSON.stringify(store),{mode:0o600});renameSync(dataPath+'.tmp',dataPath)}
const app=express();app.disable('x-powered-by');app.use('/api',express.json({limit:'80kb'}));
app.use('/api',(req,res,next)=>{res.set('Cache-Control','no-store');const supplied=Buffer.from(req.get('authorization')||''),expected=Buffer.from('Bearer '+ACCESS_KEY);if(supplied.length!==expected.length||!timingSafeEqual(supplied,expected))return res.status(401).json({error:'Unauthorized'});next()});
function validEndpoint(s){try{let u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&(u.hostname==='web.push.apple.com'||u.hostname.endsWith('.push.apple.com')||u.hostname==='fcm.googleapis.com'||u.hostname==='updates.push.services.mozilla.com'||u.hostname.endsWith('.notify.windows.com'))}catch{return false}}
function validSub(s){return s&&typeof s.endpoint==='string'&&s.endpoint.length<2048&&validEndpoint(s.endpoint)&&typeof s.keys?.p256dh==='string'&&typeof s.keys?.auth==='string'&&/^[\w-]{80,100}$/.test(s.keys.p256dh)&&/^[\w-]{20,30}$/.test(s.keys.auth)}
app.get('/api/config',(req,res)=>res.json({publicKey:VAPID_PUBLIC_KEY}));
app.post('/api/sync',(req,res)=>{const {subscription,jobs,lang}=req.body||{};if(!validSub(subscription)||!Array.isArray(jobs)||jobs.length>365)return res.status(400).json({error:'Invalid subscription/jobs'});const now=Date.now();let unique={};for(const j of jobs){let timed=typeof j?.id==='string'&&/^p-[a-zA-Z0-9-]{1,100}-\d{7,12}$/.test(j.id),daily=typeof j?.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(j.id);if(!j||(!timed&&!daily)||!Number.isSafeInteger(j.at)||j.at<now-86400000||j.at>now+5*366*86400000||(daily&&j.at!==Date.parse(j.id+'T04:30:00Z'))||(timed&&(j.at%60000!==0||Number(j.id.split('-').at(-1))!==j.at/60000||typeof j.title!=='string'||j.title.length>150)))return res.status(400).json({error:'Invalid job'});unique[j.id]={id:j.id,at:j.at,...(timed?{title:j.title}:{})}}let old=store[subscription.endpoint];if(!old&&Object.keys(store).length>=50)return res.status(429).json({error:'Device limit'});const sent=Object.fromEntries(Object.entries(old?.sent||{}).filter(([id,time])=>time>now-7*86400000));store[subscription.endpoint]={subscription,lang:lang==='fa'?'fa':'en',jobs:Object.values(unique),sent};persist();res.json({ok:true})});
app.post('/api/disconnect',(req,res)=>{if(typeof req.body?.endpoint==='string'){delete store[req.body.endpoint];persist()}res.json({ok:true})});
const appRoot=resolve(dirname(fileURLToPath(import.meta.url)),'..');
app.get('/',(req,res)=>res.redirect('/chekban/'));
app.get('/chekban/',(req,res)=>{res.set('Cache-Control','no-cache');res.sendFile(resolve(appRoot,'index.html'))});
for(const asset of ['index.html','sw.js','manifest.webmanifest','icon.svg','icon.png'])app.get('/chekban/'+asset,(req,res)=>{res.set('Cache-Control','no-cache');res.sendFile(resolve(appRoot,asset))});
let running=false;
async function tick(){if(running)return;running=true;try{for(const [endpoint,entry] of Object.entries(store)){for(const j of entry.jobs){if(entry.sent[j.id]||j.at>Date.now()||Date.now()-j.at>86400000)continue;try{await webpush.sendNotification(entry.subscription,JSON.stringify({lang:entry.lang,tag:'financial-'+j.id,...(j.title?{title:j.title}:{})}),{TTL:3600,urgency:'normal',timeout:15000});if(store[endpoint]===entry){entry.sent[j.id]=Date.now();persist()}else if(store[endpoint]){store[endpoint].sent[j.id]=Date.now();persist()}}catch(e){if(e.statusCode===404||e.statusCode===410){delete store[endpoint];persist();break}console.warn('Push failed',e.statusCode||e.code||'unknown')}}}}finally{running=false}}
setInterval(()=>tick().catch(e=>console.error('Scheduler error',e.message)),15000);app.listen(Number(PORT),()=>{console.log('Financial Assistant listening');tick().catch(e=>console.error('Scheduler error',e.message))});
