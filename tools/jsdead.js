// remove top-level function/arrow declarations that nothing references (exact AST ranges)
const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
const P=process.argv[2];let h=fs.readFileSync(P,'utf8');
const NAMES=new Set(process.argv[3].split(','));
const re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,edits=[];
while((m=re.exec(h))){const code=m[1],base=m.index+m[0].indexOf(m[1]);if(!code.trim())continue;
 const ast=acorn.parse(code,{ecmaVersion:'latest',sourceType:'script',allowAwaitOutsideFunction:true});
 walk.ancestor(ast,{FunctionDeclaration(n,st,anc){if(n.id&&NAMES.has(n.id.name))edits.push([base+n.start,base+n.end,n.id.name])},
  VariableDeclaration(n){if(n.declarations.length===1){const d=n.declarations[0];if(d.id.type==='Identifier'&&NAMES.has(d.id.name)&&d.init&&/Function/.test(d.init.type))edits.push([base+n.start,base+n.end,d.id.name])}}});}
edits.sort((a,b)=>b[0]-a[0]);let saved=0;
for(const [s,e,n] of edits){saved+=e-s;h=h.slice(0,s)+h.slice(e);console.log('removed',n,e-s,'chars')}
fs.writeFileSync(P,h);console.log('saved',saved);
