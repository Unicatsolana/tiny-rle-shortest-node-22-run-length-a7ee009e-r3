r=require('fs'),[f]=r.globSync('/input/*'),
r.writeFileSync(f.replace(/in/g,'out'),`${r.readFileSync(f)}`.replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))