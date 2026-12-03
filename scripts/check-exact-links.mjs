import fs from "node:fs";
import { mergeExactLinks, tidyProductList } from "../src/app/data/itemUtils.ts";
const info = fs.readFileSync("utils/supabase/info.tsx","utf8");
const pid = info.match(/projectId\s*=\s*"([^"]+)"/)[1], key = info.match(/publicAnonKey\s*=\s*"([^"]+)"/)[1];
let map;
if (fs.existsSync(".tmp/itemmap.json")) map = JSON.parse(fs.readFileSync(".tmp/itemmap.json","utf8"));
else { const r = await fetch(`https://${pid}.supabase.co/functions/v1/make-server-0d51dc15/item-map`,{headers:{Authorization:`Bearer ${key}`}}); map=(await r.json()).items; fs.writeFileSync(".tmp/itemmap.json",JSON.stringify(map)); }
const files = process.argv.slice(2);
for (const f of files) {
  const mod = await import("../src/app/data/"+f);
  const g = Object.values(mod)[0];
  for (const [slug, c] of Object.entries(g)) {
    const scraped = tidyProductList(map[slug]?.items || []);
    const curated = c.items.map(i=>({name:i.name,url:i.url}));
    const out = mergeExactLinks(curated, scraped, `${slug} ${c.characterName??""}`);
    console.log(`\n## ${slug}`);
    out.forEach((o,i)=>console.log(`${i<curated.length?"  ":"+ "}${o.exact?"✓":"·"} ${o.name}`));
  }
}
