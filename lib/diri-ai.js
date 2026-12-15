const limits = new Map();
module.exports = async function generate(req,res,prompt,search=false) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw Error('Unavailable');
  const now = Date.now();
  const ip = req.headers['x-real-ip'] || req.socket?.remoteAddress;
  for (const [id,item] of limits) if (item.until <= now) limits.delete(id);
  const bucket = limits.get(ip) || {until:now+60000,count:0};
  limits.set(ip,bucket);
  if (++bucket.count > (search ? 10 : 40)) {
    res.statusCode = 429;
    throw Error('Rate limited');
  }
  const model = search ? 'gemini-3.5-flash' : 'gemini-3.5-flash-lite';
  const result = await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{
    method:'POST',signal:AbortSignal.timeout(22000),
    headers:{'Content-Type':'application/json','x-goog-api-key':key},
    body:JSON.stringify({
      contents:[{role:'user',parts:[{text:prompt}]}],
      ...(search ? {tools:[{google_search:{}}]} : {}),
      generationConfig: {temperature:0.1,maxOutputTokens:6000,...(search ? {} : {responseMimeType:'application/json'})}
    })
  });
  if (!result.ok) throw Error('Unavailable');
  return (await result.json()).candidates[0];
};
