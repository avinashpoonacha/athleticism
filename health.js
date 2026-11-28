import {prescription,VERSION} from './plan.js';
export const healthUnits={vo2:'ml/kg/min',rhr:'bpm',hrv:'ms',sleep:'hours',resp:'breaths/min',distance:'mi',exercise:'min',med:'min'};
export function mergeHealth(db,input,overwrite=false){
 if(input?.type!=='athleticism-health' || input.schema!==1 || !Array.isArray(input.records))throw Error('Expected an athleticism-health JSON file (schema 1).');
 const next=structuredClone(db), seen=new Set();let added=0,updated=0,skipped=0;
 for(const row of input.records){const {date,metric,value,unit,source}=row??{};
 if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||!Object.hasOwn(healthUnits,metric)||unit!==healthUnits[metric]||!Number.isFinite(value)||value<0||source!=='Apple Health')throw Error('Invalid health measurement: '+String(date)+' '+String(metric));
 const key=date+' '+metric;if(seen.has(key))throw Error('Duplicate measurement: '+key);seen.add(key);
 const r=next.days[date]??={checks:{},metrics:{},logs:{},notes:'',version:VERSION,plan:prescription(date,next.start,next.cleared)};r.sources??={};
 if(r.metrics[metric]!==undefined){if(!overwrite||r.sources[metric]!=='Apple Health'){skipped++;continue}updated++;}else added++;
 r.metrics[metric]=value;r.sources[metric]='Apple Health';
 }return {next,added,updated,skipped};
}
export function healthRequest(first,last){return `Retrieve my connected Apple Health measurements for ${first} through ${last}, inclusive, in my local timezone. Return a downloadable JSON file with {"type":"athleticism-health","schema":1,"records":[{"date":"YYYY-MM-DD","metric":"vo2","value":37.6,"unit":"ml/kg/min","source":"Apple Health"}]}. Example value is illustrative only. Use actual readings only; omit missing values. Supported metric keys and units: ${JSON.stringify(healthUnits)}. Use daily averages for rhr, hrv and resp; latest daily VO2 max reading; actual sleep hours assigned to wake date; daily distance, exercise minutes and mindful minutes totals. Do not treat general exercise minutes as structured aerobic minutes. Do not infer meditation from missing data. Report unavailable metrics and any aggregation limitations. Do not include unrelated health information.`}
