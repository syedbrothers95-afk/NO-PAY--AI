const express = require('express');
const path = require('path');
const app = express();
app.disable('x-powered-by');
app.use(express.json({limit:'1mb'}));
app.use(express.static(path.join(__dirname)));
const PORT = process.env.PORT || 3000;
const DEFAULT_BASE = process.env.OPENAI_BASE_URL || '';
const DEFAULT_MODEL = process.env.OPENAI_MODEL || '';
const SERVER_KEY = process.env.OPENAI_API_KEY || '';
const allowedHosts = (process.env.ALLOWED_MODEL_HOSTS || '').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);

app.post('/api/chat', async (req,res) => {
  try {
    const {messages,baseUrl,model} = req.body || {};
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 40) return res.status(400).json({error:'Send between 1 and 40 messages.'});
    if (messages.some(m=>!m || !['user','assistant'].includes(m.role) || typeof m.content!=='string' || m.content.length>20000)) return res.status(400).json({error:'Invalid message format or message too long.'});
    const endpoint = (DEFAULT_BASE || baseUrl || '').replace(/\/+$/,'');
    const modelName = DEFAULT_MODEL || model || '';
    const key = SERVER_KEY || (req.headers.authorization || '').replace(/^Bearer\s+/i,'');
    if (!endpoint || !modelName || !key) return res.status(400).json({error:'Model provider is not configured. Add provider settings or server environment variables.'});
    let parsed; try { parsed = new URL(endpoint); } catch { return res.status(400).json({error:'Invalid provider URL.'}); }
    if (!['https:','http:'].includes(parsed.protocol)) return res.status(400).json({error:'Provider URL must use HTTP or HTTPS.'});
    if (allowedHosts.length && !allowedHosts.includes(parsed.hostname.toLowerCase())) return res.status(400).json({error:'This provider host is not allowed by the server.'});
    const upstream = await fetch(endpoint + '/chat/completions', {
      method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
      body:JSON.stringify({model:modelName,messages,temperature:0.7,stream:false})
    });
    const data = await upstream.json().catch(()=>({}));
    if (!upstream.ok) return res.status(upstream.status).json({error:data.error?.message || data.message || 'The model provider rejected the request.'});
    const reply = data.choices?.[0]?.message?.content;
    if (typeof reply !== 'string') return res.status(502).json({error:'Unexpected response from model provider.'});
    res.json({reply});
  } catch (err) {
    console.error('Chat request failed:',err.message);
    res.status(500).json({error:'Server could not complete the request.'});
  }
});
app.get('/api/health',(_req,res)=>res.json({ok:true,service:'NO PAY AI'}));
app.listen(PORT,()=>console.log('NO PAY AI running on port '+PORT));