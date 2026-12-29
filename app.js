function el(tag,text){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;}
const $=id=>document.getElementById(id);
function save(name,text){
  const a=el('a');a.download=name;
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function render(){
  const s=data[Number($('sector').value)];
  $('count').textContent='核对资料 · '+s.proof;
  $('results').replaceChildren();
  prompts(s).forEach(([stage,zh,en],i)=>{
    const a=el('article'),b=el('button','复制中英文');
    b.onclick=async()=>{try{await navigator.clipboard.writeText(zh+'\n'+en);b.textContent='已复制';}catch{prompt('请复制问题',zh+'\n'+en);}};
    a.append(el('small','0'+(i+1)+'　/　'+(i===4?'给供应商':'问 AI')),el('h2',stage),el('p',zh),el('p',en),b);
    $('results').append(a);
  });
  $('export').onclick=()=>save('buyer-questions.txt',sheet(s));
}
data.forEach((s,i)=>$('sector').add(new Option(s.industry,i)));
$('sector').onchange=render;render();
