import { createServer } from "vite";
const vite = await createServer({ root: process.cwd(), logLevel: "error", server:{middlewareMode:true,hmr:false}, appType:"custom", optimizeDeps:{noDiscovery:true,include:[]} });
const { costumes } = await vite.ssrLoadModule("/src/app/data/costumes.ts");
await vite.close();
const by = {};
for (const c of costumes) { (by[c.category] ??= {hw:[],tpl:[]})[c.handwritten?"hw":"tpl"].push(c.slug); }
for (const [k,v] of Object.entries(by)) console.log(k, "HW", v.hw.length, "TPL", v.tpl.length, "\n  tpl:", v.tpl.join(" "));
