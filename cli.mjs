import {estimate} from './estimate.mjs';
import {readFileSync} from 'node:fs';
console.log(JSON.stringify(estimate(JSON.parse(readFileSync(process.argv[2]??'example.json','utf8'))),(k,v)=>typeof v==="number"?Number(v.toFixed(6)):v,2));

