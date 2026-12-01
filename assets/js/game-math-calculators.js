(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],n=x=>{const v=Number(x);return Number.isFinite(v)&&v>=0?v:0},v=(r,k)=>n($(`[name="${k}"]`,r)?.value),txt=(r,k,x)=>{const e=$(`[data-result="${k}"]`,r);if(e)e.textContent=x},pct=x=>`${(Math.max(0,Math.min(1,x))*100).toFixed(2)}%`,num=x=>Number.isFinite(x)?x.toLocaleString(undefined,{maximumFractionDigits:3}):'—',status=(r,x,b=false)=>{const e=$('.status',r);if(e){e.textContent=x;e.classList.toggle('error',b)}},valid=r=>{const bad=$$('input[type="number"]',r).some(i=>i.value.trim()===''||!Number.isFinite(Number(i.value))||Number(i.value)<0);if(bad)status(r,'Use finite, non-negative values in every numeric field.',true);return !bad},logC=(a,b)=>{if(b<0||b>a)return -Infinity;b=Math.min(b,a-b);let s=0;for(let i=1;i<=b;i++)s+=Math.log(a-b+i)-Math.log(i);return s},C=(a,b)=>Math.exp(logC(a,b)),bin=(N,p,k)=>k<0||k>N?0:p===0?Number(k===0):p===1?Number(k===N):Math.exp(logC(N,k)+k*Math.log(p)+(N-k)*Math.log(1-p)),binTail=(N,p,k,exact=false)=>{let s=0;for(let i=exact?k:Math.max(0,k);i<=(exact?k:N);i++)s+=bin(N,p,i);return s},hyper=(N,K,d,k)=>k<0||k>K||d-k>N-K?0:Math.exp(logC(K,k)+logC(N-K,d-k)-logC(N,d)),hyperTail=(N,K,d,k,exact=false)=>{let s=0;for(let i=exact?k:Math.max(0,k);i<=(exact?k:Math.min(K,d));i++)s+=hyper(N,K,d,i);return s},base=r=>{if(!valid(r))return null;return r},copy=r=>navigator.clipboard?.writeText($('.result-panel',r).innerText).then(()=>status(r,'Results copied.')).catch(()=>status(r,'Copy is unavailable in this browser.',true));
const calc={
dice(r){
  const controls=Object.fromEntries(['dice','sides','mode','target','target2'].map(key=>[key,$(`[name="${key}"]`,r)]));
  const mode=controls.mode.value,between=mode==='between';
  controls.target2.disabled=!between;
  controls.target2.required=between;
  $$('[aria-invalid]',r).forEach(input=>input.removeAttribute('aria-invalid'));
  const fail=(key,message)=>{
    r.dataset.invalid='true';controls[key].setAttribute('aria-invalid','true');
    txt(r,'main','Check inputs');['a','b','c','d'].forEach(key=>txt(r,key,'—'));
    $('.result-unit',r).textContent='Probability unavailable';
    txt(r,'scenario','No report is available until the dice inputs are corrected.');
    $$('.copy,.print',r).forEach(button=>button.disabled=true);status(r,message,true);
  };
  if(!['exact','atleast','atmost','between'].includes(mode)){fail('mode','Select an available target mode.');return}
  const values={};
  for(const [key,min,max,label] of [
    ['dice',1,30,'Number of dice'],['sides',1,100,'Sides per die'],
    ['target',0,Number.MAX_SAFE_INTEGER,'Target value'],...(between?[['target2',0,Number.MAX_SAFE_INTEGER,'Upper target']]:[])
  ]){
    const raw=controls[key].value.trim(),value=Number(raw);
    if(raw===''||!Number.isSafeInteger(value)||value<min||value>max){
      fail(key,max===Number.MAX_SAFE_INTEGER?`${label} must be a non-negative safe whole number.`:`${label} must be a whole number from ${min} to ${max}.`);
      return;
    }
    values[key]=value;
  }
  const {dice:d,sides:s,target:a,target2:b}=values;
  if(between&&b<a){fail('target2','The upper target must be at least the lower target.');return}
  // Sum the last s previous counts for each total; BigInt preserves every integer outcome.
  let distribution=[1n];
  for(let die=1;die<=d;die++){
    const next=Array(die*s+1).fill(0n);let window=0n;
    for(let sum=1;sum<next.length;sum++){
      window+=(distribution[sum-1]??0n)-(distribution[sum-s-1]??0n);
      next[sum]=window;
    }
    distribution=next;
  }
  const lower=mode==='atmost'?d:a,upper=mode==='atleast'?d*s:between?b:a;
  let wins=0n,peak=d;
  for(let sum=d;sum<=d*s;sum++){
    if(sum>=lower&&sum<=upper)wins+=distribution[sum];
    if(distribution[sum]>distribution[peak])peak=sum;
  }
  const total=BigInt(s)**BigInt(d),hundredths=(wins*10000n+total/2n)/total;
  const percent=wins>0n&&hundredths===0n?'<0.01%':wins<total&&hundredths===10000n?'>99.99%':`${(Number(hundredths)/100).toFixed(2)}%`;
  txt(r,'main',percent);txt(r,'a',wins.toLocaleString('en-US'));txt(r,'b',total.toLocaleString('en-US'));
  txt(r,'c',num(d*(s+1)/2));txt(r,'d',`${d}–${d*s}`);
  $('.result-unit',r).textContent='Chance of matching the target';
  txt(r,'scenario',`Most likely total: ${peak} (lowest shown if tied).`);
  r.dataset.invalid='false';$$('.copy,.print',r).forEach(button=>button.disabled=false);
  status(r,'Exact outcome counts for independent, fair dice. The displayed percentage is rounded.');
},
pool(r){
  const fail=(key,message)=>{
    r.dataset.invalid='true';$(`[name="${key}"]`,r).setAttribute('aria-invalid','true');
    txt(r,'main','Check inputs');['a','b','c','d'].forEach(k=>txt(r,k,'—'));
    $('.result-unit',r).textContent='Probability unavailable';
    txt(r,'scenario','No report is available until the pool inputs are corrected.');
    $$('.copy,.print',r).forEach(b=>b.disabled=true);status(r,message,true);
  };
  $$('[aria-invalid]',r).forEach(i=>i.removeAttribute('aria-invalid'));
  const values={};
  for(const key of ['dice','sides','threshold','required']){
    const raw=$(`[name="${key}"]`,r).value.trim(),value=Number(raw);
    if(raw===''||!Number.isSafeInteger(value)||value<0){fail(key,'Use non-negative safe whole numbers in every field. Fractional dice, sides, thresholds and success counts are not supported.');return}
    values[key]=value;
  }
  const {dice:d,sides:s,threshold:t,required:k}=values,mode=$('[name="mode"]',r).value;
  if(s<1){fail('sides','Each die needs at least one side, numbered from 1 to its side count.');return}
  if(d>1000){fail('dice','Use at most 1,000 dice within this browser calculator’s supported work limit.');return}
  if(!['atleast','exact'].includes(mode)){fail('mode','Select an available probability mode.');return}
  const exact=mode==='exact',p=t===0?1:t>s?0:(s-t+1)/s,success=binTail(d,p,k,exact);
  txt(r,'main',pct(success));txt(r,'a',pct(p));txt(r,'b',num(d*p));txt(r,'c',pct(1-success));
  txt(r,'d',`${p===1?d:0}–${p===0?0:d} successes`);
  const event=`${exact?'Exactly':'At least'} ${num(k)} ${k===1?'success':'successes'}`;
  $('.result-unit',r).textContent=event;
  txt(r,'scenario',d===1000?'At the 1,000-dice work limit; the extra-die comparison is not shown.':`${event} with one more die: ${pct(binTail(d+1,p,k,exact))}.`);
  r.dataset.invalid='false';$$('.copy,.print',r).forEach(b=>b.disabled=false);
  status(r,k>d?'Required successes exceed the pool. This is a valid impossible event with probability 0%.':'Independent identical fair dice; results use the selected success-count event and are rounded for display.');
},
custom(r){
  // Each physical face is an equally likely entry; repeated scores keep their multiplicity.
  const fail=(key,message)=>{
    r.dataset.invalid='true';
    $(`[name="${key}"]`,r).setAttribute('aria-invalid','true');
    txt(r,'main','Check inputs');
    ['a','b','c','d'].forEach(k=>txt(r,k,'—'));
    txt(r,'scenario','No report is available until the input is corrected.');
    $$('.copy,.print',r).forEach(b=>b.disabled=true);
    status(r,message,true);
  };
  $$('[aria-invalid]',r).forEach(i=>i.removeAttribute('aria-invalid'));
  const tokens=$('[name="faces"]',r).value.split(',').map(x=>x.trim());
  if(tokens.length>30||tokens.some(x=>x==='')){fail('faces','List 1–30 comma-separated integer face scores, with no empty entries.');return}
  const faces=tokens.map(Number);
  if(faces.some(x=>!Number.isSafeInteger(x))){fail('faces','Use finite safe integer face scores. For decimal scores, scale all faces and the target to integers first.');return}
  const rawDice=$('[name="dice"]',r).value.trim(),d=Number(rawDice);
  if(rawDice===''||!Number.isSafeInteger(d)||d<1||d>20){fail('dice','Use a whole number of dice from 1 to 20.');return}
  const rawTarget=$('[name="target"]',r).value.trim(),target=Number(rawTarget);
  if(rawTarget===''||!Number.isSafeInteger(target)||target<0){fail('target','Use a non-negative safe integer target, on the same scale as the faces.');return}
  const mode=$('[name="mode"]',r).value;
  if(!['exact','atleast'].includes(mode)){fail('mode','Select an available target mode.');return}
  const total=faces.length**d;
  if(!Number.isSafeInteger(total)){fail('dice','Reduce the dice or face count: ordered outcomes must fit within the safe integer range.');return}
  // Bound every partial sum, not just the final expected value.
  if(Math.max(...faces.map(Math.abs))>Math.floor(Number.MAX_SAFE_INTEGER/d)){fail('faces','Reduce the face scores so every possible pool total stays within the safe integer range.');return}
  let dist=new Map([[0,1]]),steps=0;
  for(let z=0;z<d;z++){
    const next=new Map;
    for(const [a,q] of dist)for(const f of faces){
      if(++steps>2000000){fail('dice','This distribution exceeds the 2,000,000-transition browser work limit. Reduce dice or simplify the face scores.');return}
      const sum=a+f;
      next.set(sum,(next.get(sum)||0)+q);
      if(next.size>50000){fail('faces','This distribution exceeds the 50,000-distinct-total browser limit. Simplify the scores or reduce dice.');return}
    }
    dist=next;
  }
  // Test the target first, then add its full ordered-outcome count (not a Boolean).
  const win=[...dist].reduce((sum,[score,count])=>sum+((mode==='exact'?score===target:score>=target)?count:0),0);
  // Sum integer scores exactly before converting averages for display.
  const faceSum=faces.reduce((sum,x)=>sum+BigInt(x),0n);
  const ev=Number(faceSum)/faces.length,poolEv=Number(faceSum*BigInt(d))/faces.length;
  txt(r,'main',pct(win/total));txt(r,'a',num(ev));txt(r,'b',num(poolEv));txt(r,'c',num(win));txt(r,'d',num(total));
  txt(r,'scenario',`Face values: ${faces.map(x=>`${x}: ${pct(faces.filter(y=>y===x).length/faces.length)}`).filter((x,i,a)=>a.indexOf(x)===i).join(' · ')}`);
  r.dataset.invalid='false';
  $$('.copy,.print',r).forEach(b=>b.disabled=false);
  status(r,'Repeated face values are weighted by their number of faces. Ordered-outcome counts are exact within the supported integer model.');
},
explode(r){
  // Validate raw values here: the shared reader maps missing/invalid input to zero.
  const fields=['sides','trigger','dice','limit','target'],values={};
  $$('input[aria-invalid]',r).forEach(i=>i.removeAttribute('aria-invalid'));
  const unavailable=(key,message)=>{
    r.dataset.invalid='true';
    $(`[name="${key}"]`,r).setAttribute('aria-invalid','true');
    txt(r,'main','Check inputs');
    ['a','b','c','d'].forEach(k=>txt(r,k,'—'));
    txt(r,'scenario','No report is available until the input is corrected.');
    $$('.copy,.print',r).forEach(b=>b.disabled=true);
    status(r,message,true);
  };
  for(const key of fields){
    const raw=$(`[name="${key}"]`,r).value.trim(),value=Number(raw);
    if(raw===''||!Number.isSafeInteger(value)||value<0){unavailable(key,'Enter a finite, non-negative whole number in every field.');return}
    values[key]=value;
  }
  const {sides:s,trigger:tr,dice:d,limit,target}=values;
  if(s<1||s>1000){unavailable('sides','Use 1–1,000 sides per die within this simulator’s supported range.');return}
  if(tr<1||tr>s){unavailable('trigger','Use a trigger value within the die’s face range.');return}
  if(d<1||d>100){unavailable('dice','Use 1–100 initial dice within this simulator’s supported range.');return}
  if(limit>100){unavailable('limit','Use 0 for unlimited chains or 1–100 extra rolls per initial die.');return}
  if(s===1&&limit===0){unavailable('limit','A one-sided die always triggers and never finishes an unlimited chain. Set a finite explosion limit.');return}
  r.dataset.invalid='false';
  $$('.copy,.print',r).forEach(b=>b.disabled=false);
  const q=1/s,meanFace=(s+1)/2,unlimited=limit===0;
  // q=1 is a deterministic finite chain, not the geometric sum's 0/0 case.
  const extra=s===1?d*limit:unlimited?d*q/(1-q):d*q*(1-q**limit)/(1-q);
  const mean=s===1?d*(limit+1):unlimited?d*meanFace/(1-q):d*meanFace*(1-q**(limit+1))/(1-q);
  let p=0;const sim=30000;
  if(s===1){p=mean>=target?sim:0}
  else for(let i=0;i<sim;i++){
    let sum=0;
    for(let z=0;z<d;z++){
      let e=0,f;
      do{f=1+Math.floor(Math.random()*s);sum+=f;e++}while(f===tr&&(unlimited?e<80:e<=limit));
    }
    if(sum>=target)p++;
  }
  txt(r,'main',num(mean));txt(r,'a',pct(1-(1-q)**d));txt(r,'b',num(extra));txt(r,'c',pct(p/sim));
  txt(r,'d',unlimited?'Unlimited chain (tail simulated)':'Explosion limit '+num(limit));
  txt(r,'scenario',s===1?'A one-sided die is deterministic: every initial die rolls once plus the entered number of extra rolls. All outputs are exact.':'Target probability is a 30,000-trial simulation; each trial rolls the entire pool. Unlimited chains are capped at 80 rolls per initial die in the simulation only.');
  status(r,s===1?'Finite deterministic chain calculated.':'Target chance is approximate; expected total, initial explosion chance and expected extra rolls use the entered rule exactly.');
},
reroll(r){
  const fail=(key,message)=>{
    r.dataset.invalid='true';$('[name="'+key+'"]',r).setAttribute('aria-invalid','true');
    txt(r,'main','Check inputs');['a','b','c','d'].forEach(k=>txt(r,k,'—'));
    $('.result-unit',r).textContent='Probability unavailable';
    txt(r,'scenario','No report is available until the reroll inputs are corrected.');
    $$('.copy,.print',r).forEach(button=>button.disabled=true);status(r,message,true);
  };
  $$('[aria-invalid]',r).forEach(i=>i.removeAttribute('aria-invalid'));
  const values={};
  for(const key of ['sides','dice','threshold','required']){
    const raw=$('[name="'+key+'"]',r).value.trim(),value=Number(raw);
    if(raw===''||!Number.isSafeInteger(value)||value<0){fail(key,'Enter non-negative safe whole numbers in every field.');return}
    values[key]=value;
  }
  const {sides:s,dice:d,threshold:t,required:k}=values,rule=$('[name="rule"]',r).value;
  if(s<1){fail('sides','Each die needs at least one side.');return}
  if(d>1000){fail('dice','Use at most 1,000 dice within this calculator’s browser work limit.');return}
  if(!['failures','selected','best','worst'].includes(rule)){fail('rule','Select an available reroll rule.');return}
  const p=t===0?1:t>s?0:(s-t+1)/s;
  const p2=Math.min(1,rule==='worst'?p*p:rule==='selected'?p+(1-p)/s:p*(2-p));
  const probability=x=>Math.max(0,Math.min(1,x));
  const before=probability(binTail(d,p,k)),after=probability(binTail(d,p2,k)),delta=after-before;
  const signed=(x,unit)=>{
    const n=x*100,magnitude=Math.abs(n);
    const shown=magnitude>=1e6?magnitude.toExponential(2):magnitude.toFixed(2);
    return (Number(shown)===0?'':n<0?'−':'+')+shown+unit;
  };
  txt(r,'main',pct(after));txt(r,'a',pct(before));txt(r,'b',signed(delta,' pp'));
  const ratio=before>0?delta/before:0;
  txt(r,'c',before>0&&Number.isFinite(ratio*100)?signed(ratio,'%'):'Unavailable');
  txt(r,'d',num(d*p2));
  $('.result-unit',r).textContent='After the rule: at least '+num(k)+' '+(k===1?'success':'successes');
  const note=before===0?' Relative change is unavailable at a zero computed baseline.':!Number.isFinite(ratio*100)?' Relative change exceeds the supported numeric range.':'';
  txt(r,'scenario','Per-die success: '+pct(p)+' before → '+pct(p2)+' after.'+note);
  r.dataset.invalid='false';$$('.copy,.print',r).forEach(button=>button.disabled=false);
  status(r,k>d?'Required successes exceed the pool. Both probabilities are 0%.':'Both pool probabilities use the same at-least success count.');
},
card(r){if(!base(r))return;const N=v(r,'deck'),K=v(r,'targets'),d=v(r,'draw'),k=v(r,'required'),exact=$('[name="mode"]',r).value==='exact';if(d>N||K>N){status(r,'Cards drawn and target cards cannot exceed deck size.',true);return}const p=hyperTail(N,K,d,k,exact);txt(r,'main',pct(p));txt(r,'a',num(d*K/N));txt(r,'b',pct(hyper(N,K,d,0)));txt(r,'c',num(k));txt(r,'d',`${N} cards, ${K} targets`);txt(r,'scenario',`Without replacement. Exactly one target: ${pct(hyper(N,K,d,1))}.`);status(r,'This uses an exact hypergeometric draw without replacement.');},
opening(r){if(!base(r))return;const N=v(r,'deck'),h=v(r,'hand'),A=v(r,'a'),B=v(r,'b'),m=$('[name="mulligan"]',r).value;if(h>N||A>N||B>N||A+B>N){status(r,'Hand and key-card counts must fit within the deck.',true);return}const hit=x=>1-hyperTail(N,x,h,0,true),one=hit(A),either=hit(A+B),both=1-hyperTail(N,A,h,0,true)-hyperTail(N,B,h,0,true)+hyperTail(N,A+B,h,0,true),multi=p=>m==='full'?1-(1-p)**2:p;txt(r,'main',pct(multi(one)));txt(r,'a',pct(one));txt(r,'b',pct(multi(either)));txt(r,'c',pct(multi(Math.max(0,both))));txt(r,'d',m==='full'?'Full redraw once':'No mulligan');txt(r,'scenario','Full redraw assumes the entire opening hand is returned before one independent redraw.');status(r,'This is a simple generic mulligan model, not a game-specific rules engine.');},
bag(r){
  const fail=(key,message)=>{
    r.dataset.invalid='true';
    $(`[name="${key}"]`,r).setAttribute('aria-invalid','true');
    txt(r,'main','Check inputs');['a','b','c','d'].forEach(k=>txt(r,k,'—'));
    $('.result-unit',r).textContent='Probability unavailable';
    txt(r,'scenario','No report is available until the input is corrected.');
    $$('.copy,.print',r).forEach(b=>b.disabled=true);
    status(r,message,true);
  };
  $$('[aria-invalid]',r).forEach(i=>i.removeAttribute('aria-invalid'));
  const values={};
  for(const key of ['total','targets','draw','required']){
    const raw=$(`[name="${key}"]`,r).value.trim(),value=Number(raw);
    if(raw===''||!Number.isSafeInteger(value)||value<0){fail(key,'Enter non-negative safe whole-number counts in every field.');return}
    values[key]=value;
  }
  const {total:N,targets:K,draw:d,required:k}=values,model=$('[name="replacement"]',r).value;
  if(!['with','without'].includes(model)){fail('replacement','Select an available draw model.');return}
  const replace=model==='with';
  if(N<1){fail('total','Start with at least one token in the bag. Zero draws are allowed.');return}
  if(K>N){fail('targets','Target tokens cannot exceed the total tokens in the bag.');return}
  if(d>1000){fail('draw','Use at most 1,000 draws within this browser calculator’s supported work limit.');return}
  if(!replace&&d>N){fail('draw','Without replacement, draws cannot exceed the starting bag size.');return}
  const chance=replace?binTail(d,K/N,k):hyperTail(N,K,d,k);
  const exact=replace?binTail(d,K/N,k,true):hyperTail(N,K,d,k,true);
  const none=replace?(1-K/N)**d:hyper(N,K,d,0);
  txt(r,'main',pct(chance));txt(r,'a',pct(exact));txt(r,'b',pct(none));txt(r,'c',num(d*(K/N)));
  txt(r,'d',replace?'With replacement':'Without replacement');
  $('.result-unit',r).textContent=`Chance of at least ${num(k)} target tokens`;
  const comparison=replace&&d>N?'Without-replacement comparison is unavailable when draws exceed the starting bag size.':
    `${replace?'Without':'With'} replacement, at least ${num(k)} targets: ${pct(replace?hyperTail(N,K,d,k):binTail(d,K/N,k))}.`;
  txt(r,'scenario',comparison);
  r.dataset.invalid='false';$$('.copy,.print',r).forEach(b=>b.disabled=false);
  status(r,k>d?'The required target count exceeds the number drawn, so both target chances are 0%.':'All readouts use the selected replacement rule. Percentages are rounded for display.');
},
ev(r){
  const fail=(control,message)=>{
    r.dataset.invalid='true';
    if(control)control.setAttribute('aria-invalid','true');
    txt(r,'main','Check inputs');['a','b','c','d'].forEach(k=>txt(r,k,'—'));
    $('.result-unit',r).textContent='Expected value unavailable';
    txt(r,'scenario','No report is available until the outcome table is corrected.');
    $('.ev-breakdown',r).textContent='';
    $$('.copy,.print',r).forEach(b=>b.disabled=true);status(r,message,true);
  };
  $$('[aria-invalid]',r).forEach(i=>i.removeAttribute('aria-invalid'));
  const rows=[];
  for(const row of $$('.ev-row',r)){
    const valueControl=$('[name="value"]',row),probControl=$('[name="prob"]',row);
    const rawValue=valueControl.value.trim(),rawProb=probControl.value.trim(),value=Number(rawValue),prob=Number(rawProb);
    if(rawValue===''||!Number.isFinite(value)){fail(valueControl,'Enter a finite outcome value in every row. Negative losses and decimal values are allowed.');return}
    if(rawProb===''||!Number.isFinite(prob)||prob<0||prob>100){fail(probControl,'Enter a probability from 0 to 100% in every row.');return}
    rows.push({label:$('[name="label"]',row).value.trim()||'Outcome',value,prob});
  }
  const total=rows.reduce((sum,x)=>sum+x.prob,0);
  if(!rows.length||Math.abs(total-100)>1e-8){
    $$('[name="prob"]',r).forEach(i=>i.setAttribute('aria-invalid','true'));
    fail(null,`Probabilities total ${total}%. Complete the mutually exclusive outcome table to 100%; weights are not automatically normalized.`);return;
  }
  // Rescale only accepted arithmetic roundoff, not incomplete/overfull tables.
  rows.forEach(x=>x.p=x.prob/total);
  const possible=rows.filter(x=>x.p>0);
  // Compensate signed additions so loss/reward cancellation retains small terms.
  const sum=values=>{let s=0,c=0;for(const x of values){const t=s+x;c+=Math.abs(s)>=Math.abs(x)?(s-t)+x:(x-t)+s;s=t}return s+c};
  const contributions=rows.map(x=>x.value*x.p),mean=sum(contributions);
  const variance=sum(possible.map(x=>(x.value-mean)**2*x.p)),spread=Math.sqrt(variance);
  if(![mean,variance,spread,...contributions].every(Number.isFinite)||rows.some(x=>x.prob>0&&x.p===0)){
    fail(null,'These magnitudes exceed supported floating-point arithmetic. Scale the values or probabilities before calculating.');return;
  }
  const display=x=>Math.abs(x)>=1e12?x.toExponential(3):num(x===0?0:x);
  txt(r,'main',display(mean));txt(r,'a',`${total.toFixed(2)}%`);txt(r,'b',display(spread));
  txt(r,'c',display(Math.max(...possible.map(x=>x.value))));txt(r,'d',display(Math.min(...possible.map(x=>x.value))));
  txt(r,'scenario','One mutually exclusive outcome occurs per event. Zero-probability rows are excluded from the possible range.');
  $('.ev-breakdown',r).textContent=rows.map((x,i)=>`${x.label}: ${display(contributions[i])}`).join(' · ');
  $('.result-unit',r).textContent='Expected value per event';
  r.dataset.invalid='false';$$('.copy,.print',r).forEach(b=>b.disabled=false);
  status(r,'Complete outcome distribution. Values, expectation and standard deviation use the same units; results are rounded for display.');
}
};document.addEventListener('DOMContentLoaded',()=>$$('[data-math-calc]').forEach(r=>{const run=()=>calc[r.dataset.mathCalc](r);r.addEventListener('input',run);r.addEventListener('change',run);$('.reset',r)?.addEventListener('click',()=>{r.querySelector('form').reset();run();status(r,'Defaults restored.')});$('.copy',r)?.addEventListener('click',()=>copy(r));$('.print',r)?.addEventListener('click',()=>window.print());$('.add-row',r)?.addEventListener('click',()=>{$('.ev-rows',r).insertAdjacentHTML('beforeend','<div class="ev-row fields"><div class="field"><label>Outcome label<input name="label" value="New outcome"></label></div><div class="field"><label>Value<input name="value" type="number" step="any" required value="0"></label></div><div class="field"><label>Probability %<input name="prob" type="number" min="0" max="100" step="any" required value="0"></label></div></div>');run()});run()}));})();
