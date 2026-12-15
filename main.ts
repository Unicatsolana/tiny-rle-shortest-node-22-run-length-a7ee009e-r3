q=require('fs'),[f]=q.globSync('/input/*'),
q.writeFileSync(f.replace(/in/g,'out'),`${q.readFileSync(f)}`.replace(/\d+\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))