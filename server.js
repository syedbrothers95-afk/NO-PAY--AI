const express=require('express');
const app=express();
app.disable('x-powered-by');
app.use(express.json({limit:'1mb'}));
app.use(express.static(__dirname));
const base=process.env.OPENAI_BASE_URL||'';
const model=process.env.OPENAI_MODEL||'';
const secret=process.env.OPENAI_API_KEY||'';
const allow=(process.env.ALLOWED_MODEL_HOSTS||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
app.post('/api/chat',async(req,res)=>{
 try{
  const {messages,baseUrl,model:chosen}=req.body||{};
  if(!Array.isArray(messages)||!messages.length||messages.length>40||messages.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||m.content.length>20000)) return res.status(400).json({error:'Invalid messages. Limit: 40 messages, 20,000 characters each.'});
  let endpoint=base||baseUrl||'';
  while(endpoint.endsWith('/')) endpoint=endpoint.slice(0,-1);
  const selected=model||chosen;
  const auth=req.headers.authorization||'';
  const key=secret||(auth.toLowerCase().startsWith('bearer ')?auth.slice(7):auth);
  if(!endpoint||!selected||!key) return res.status(400).json({error:'Configure a provider URL, model and API key.'});
  let u; try{u=new URL(endpoint)}catch{return res.status(400).json({error:'Invalid provider URL.'})}
  if(!['https:','http:'].includes(u.protocol)) return res.status(400).json({error:'Provider must use HTTP or HTTPS.'});
  if(allow.length&&!allow.includes(u.hostname.toLowerCase())) return res.status(400).json({error:'Provider host is not allowed.'});
  const upstream=await fetch(endpoint+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify({model:selected,messages,temperature:.7,stream:false})});
  const data=await upstream.json().catch(()=>({}));
  if(!upstream.ok) return res.status(upstream.status).json({error:data.error?.message||data.message||'Provider rejected request.'});
  const reply=data.choices?.[0]?.message?.content;
  if(typeof reply!=='string') return res.status(502).json({error:'Unexpected provider response.'});
  res.json({reply});
 }catch(e){console.error(e.message);res.status(500).json({error:'Server could not complete request.'})}
});
app.get('/api/health',(_,res)=>res.json({ok:true,service:'NO PAY AI'}));
app.listen(process.env.PORT||3000,()=>console.log('NO PAY AI server started'));
