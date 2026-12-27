globalThis.localStorage={};
import {writeFileSync} from 'fs';
const P=await import('./build-places.mjs');
if(!await P.build()){console.error('build failed');process.exit(1)}
const d=JSON.parse(localStorage.plx1).d;
if(d.length<5000){console.error('too few',d.length);process.exit(1)}
writeFileSync('places.json',JSON.stringify(d));console.log(d.length);
