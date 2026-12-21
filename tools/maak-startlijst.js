
const fs = require('fs');
const src = fs.readFileSync('/workspace/relativeringslaag-extensie/check.js','utf8').split('\n');
const secties = {nl:[7,34],en:[35,53],de:[54,67],fr:[68,81],es:[82,95],pt:[96,111],ru:[112,126],zh:[127,141],hi:[142,156],ar:[157,171],id:[172,184]};
const EN = {
 fuck:['annoying','too bad','frustrating'], fucking:['very','quite','really'], fucker:['annoying person','unreasonable person'],
 shit:['annoying','too bad','unfortunate'], bitch:['unfriendly person','difficult person'], bastard:['unreasonable person','unfair person'],
 asshole:['unreasonable person','rude person'], dick:['rude person','unreasonable person'], cunt:['annoying person','unreasonable person'],
 idiot:['short-sighted','clumsy','not well thought out'], moron:['clumsy','not well thought out'], retard:['clumsy','not well thought out'],
 motherfucker:['annoying person','unreasonable person'], wanker:['unreasonable person','annoying person'], dumbass:['clumsy','careless','not well thought out'],
 bullshit:['incorrect','doubtful','not convincing'], crap:['weak','poor','mediocre']
};
const now = '2026-12-21T22:45:00Z';
fs.mkdirSync('woorden',{recursive:true});
for (const [taal,[a,b]] of Object.entries(secties)) {
  const obj = eval('({' + src.slice(a-1,b).join('\n') + '})');
  const woorden = Object.entries(obj).map(([woord,alts]) => ({woord, alternatieven: taal==='en'?EN[woord]:alts, plus:5, min:0, status:'actief', laatstActief:'2026-12-21'}));
  if (woorden.some(w=>!w.alternatieven)) throw new Error('mist alt '+taal);
  fs.writeFileSync('woorden/'+taal+'.json', JSON.stringify({taal, maxActief:1000, bijgewerkt:now, woorden}, null, 2)+'\n');
  console.log(taal, woorden.length);
}
fs.writeFileSync('voorstellen.json', JSON.stringify({bijgewerkt:now, drempelActief:3, drempelInactief:-3, items:[]}, null, 2)+'\n');
