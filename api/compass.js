const generate = require('../lib/diri-ai');
module.exports = async function(req,res) {
  const code = req.query.country;
  if (req.method !== 'GET' || typeof code !== 'string' || !/^[A-Z]{2}$/.test(code)) return res.status(400).end();
  const name = new Intl.DisplayNames('en',{type:'region',fallback:'none'}).of(code);
  if (!name) return res.status(400).end();
  try {
    const answer = await generate(req,res,
      'Find official government or privacy authority sources in '+name+' ('+code+'). Write four short standalone plain English sentences for young travellers about current local digital privacy rules, sharing images and how to complain. Each sentence must name the law or agency and be supported by a search citation. No headings, markdown, legal advice, draft laws, or invented restrictions. If uncertain omit the sentence.',true);
    const meta = answer.groundingMetadata;
    const cards = [];
    for (const item of meta.groundingSupports) {
      const text = item.segment?.text?.trim();
      const page = meta.groundingChunks[item.groundingChunkIndices?.[0]]?.web;
      if (!text || text.length > 480 || !/^https:\/\//i.test(page?.uri || '') || cards.some(c=>c[2]===text)) continue;
      cards.push(['AI summary',name,text,'Source: '+(page.title || 'Search result'),page.uri]);
      if (cards.length === 5) break;
    }
    if (cards.length<2) throw Error();
    res.setHeader('Cache-Control','public, s-maxage=21600');
    res.json({cards});
  } catch { res.status(res.statusCode===429?429:503).end(); }
};
