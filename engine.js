'use strict';
function prompts(s) {
  return [
    ['初选','采购'+s.qty+'，请列出三家能做'+s.zh+'的供应商，逐一附官网、原文依据和待确认条件。','Shortlist three suppliers for '+s.en+'. We need '+s.quantity+'. Link the original pages and flag unconfirmed conditions.'],
    ['打样','哪些'+s.zh+'供应商公开了打样费用和交期起点？订单要求'+s.condition+'。请给出来源。','Which suppliers for '+s.en+' publish sample charges and lead-time triggers? We need '+s.terms+'. Cite sources.'],
    ['验收',s.zh+'的采购条件是'+s.condition+'。谁有对应的交付资料样张？请附可查来源。','For '+s.en+', who publishes sample records supporting '+s.terms+'? Cite original records.'],
    ['变更','向'+s.zh+'供应商确认时，'+s.question+'请区分公开规定与待商定条款。','For '+s.en+', check the following. '+s.ask+' Separate published policies from terms to negotiate.'],
    ['询价','请为'+s.qty+'分别列出样品费、一次性费用、批量单价、运费和计价有效期。我们要求'+s.condition+'。'+s.question,'Please quote '+s.quantity+'. Separate samples, one-time charges, production, freight and quote validity. We require '+s.terms+'. '+s.ask]
  ];
}
function sheet(s) {
  return [s.industry,'核对资料 · '+s.proof,...prompts(s).map(([stage,zh,en])=>[stage,zh,en,'原始链接 ______  待确认 ______'].join('\n'))].join('\n\n');
}
if(typeof module!=='undefined')module.exports={prompts,sheet};
