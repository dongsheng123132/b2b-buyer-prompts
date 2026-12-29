const test=require('node:test'),assert=require('node:assert/strict');
const {prompts,sheet}=require('./engine'),data=require('./data.json');
test('40 distinct bilingual pairs',()=>{
  const items=data.flatMap(prompts);
  for(const col of [1,2])assert.equal(new Set(items.map(x=>x[col])).size,40);
  assert.ok(items.every(x=>/[一-龥]/.test(x[1])&&!/[一-龥]/.test(x[2])));
});
test('Every RFQ preserves terms and evidence',()=>{
  for(const s of data){
    const exportText=sheet(s);
    for(const key of ['qty','quantity','terms','condition','proof'])assert.ok(exportText.includes(s[key]));
  }
});
