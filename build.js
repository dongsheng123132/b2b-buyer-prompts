'use strict';
const fs=require('node:fs');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const data=fs.existsSync(__dirname+'/data.json')?JSON.parse(read('data.json')):{example:read('example.html')};
const script=read('engine.js')+'\nconst data='+JSON.stringify(data).replace(/</g,'\\u003c')+';\n'+read('app.js');
const page=read('page.html').replace('<!-- CSS -->',()=>'<style>\n'+read('style.css')+'</style>')
  .replace('<!-- JS -->',()=>'<script>\n'+script+'</script>');
fs.writeFileSync(__dirname+'/index.html',page);
const {prompts}=require('./engine');
const library=data.map(s=>['## '+s.industry,'核对资料 · '+s.proof,
 ...prompts(s).map(([stage,zh,en])=>['### '+stage,zh,en].join('\n\n'))
].join('\n\n')).join('\n\n');
fs.writeFileSync(__dirname+'/library.md','# 制造业中英文采购问题\n\n全部为模拟询价条件。\n\n'+library+'\n');
