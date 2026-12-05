// Suggestions « qui ressemblent » : le vrai mot est toujours là, entouré de mots qui lui ressemblent (sons inversés, sons voisins).
// Ce sont des aides pour choisir; une suggestion n'est jamais une réponse automatique.
const swapAt=(s,i)=>s.slice(0,i)+s[i+1]+s[i]+s.slice(i+2);
const CLUSTER=/([bcdfgpt])([lr])/;
const DIGRAPHS=[['ouille','eille'],['eille','aille'],['aille','ouille'],['ien','ein'],['ein','ain'],['ain','ien'],['ion','oin'],['oin','ion'],['ou','on'],['on','ou'],['an','en'],['en','an'],['eu','ou'],['ai','ei'],['ei','ai'],['eau','au'],['au','eau'],['in','un'],['é','è'],['è','é'],['ch','cr'],['gn','ng']];
const SIMILAR=['bdpq','mn','lr','stz','fv','cgk','jg'];
const VOWELS='aeiou';
const shuffle=(a,rnd)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const ONSETS=new Set('bl br cl cr dr fl fr gl gr pl pr tr sc sp st vr'.split(' '));
// Un ressemblant doit se prononcer en français : pas de « lfa » ni de « hcien ».
export function plausible(w){
 const x=w.replace(/ch|ph|gn|qu|th|sh/g,'C');
 if(/[bcdfgjklmnpqrstvwxzC]{3,}/.test(x.replace(/C/g,'k')))return false;
 const m=x.match(/^[bcdfgjklmnpqrstvwxz]{2}/);if(m&&!ONSETS.has(m[0]))return false;
 if(/^(uo|ua|ao|oa|ae|ui[oa])/.test(w)||/[aeiou]{4,}/.test(w))return false;
 if(/^h[^aeiouyàâéèêîôûœ]/.test(w))return false;                                       // « hcien »
 if(/[bcdfgjklmnpqrstvwxz]{2}$/.test(x.replace(/C/g,'k'))&&!/(rt|rd|rs|rc|rn|rm|rb|rf|rg|rl|rp|st|nt|nd|ns|lt|ld|ls|ct|pt|mp|nc|ng|lm|lf|lp|nf|rr|ll|ss|tt|nn|mm|ff|pp|bb|dd|gg)$/.test(x.replace(/C/g,'k'))&&!/k$/.test(x))return false; // fin de mot impossible (« …usr », « …aml »)
 if(/[bcdfgjklmnpqrstvwxz]{2}$/.test(w)&&!/(rt|rd|rs|rc|rn|rm|rb|rf|rg|rl|rp|st|nt|nd|ns|lt|ld|ls|ct|pt|mp|nc|ng|lm|lf|lp|nf|rr|ll|ss|tt|nn|mm|ff|pp|bb|dd|gg|ch|ph|gn|qu|th|sh)$/.test(w))return false;
 return /[aeiouyàâéèêîôû]/.test(w);
}
export function lookalikes(target,pool=[],n=3,rnd=Math.random){
 const t=String(target||'').normalize('NFC').toLowerCase(),out=[];
 const add=w=>{if(w&&w!==t&&!out.includes(w)&&plausible(w))out.push(w);};
 const m=t.match(CLUSTER);
 if(m){add(swapAt(t,m.index));add(t.slice(0,m.index+1)+({l:'r',r:'l'})[m[2]]+t.slice(m.index+2));}   // fla → fal, fra
 for(const [a,b] of DIGRAPHS)if(t.includes(a))add(t.replace(a,b));                                     // ien → ein
 const dbl=t.match(/(.)\1/);if(dbl)add(t.replace(dbl[0],dbl[1]));                                      // bonne → bone
 if(t.length<=3)add([...t].reverse().join(''));                                                             // mal → lam, sur → rus
 if(t.length<=4){add(swapAt(t,t.length-2));add(swapAt(t,0));for(let i=0;i<t.length-1;i++)add(swapAt(t,i));}  // syllabes : sons inversés
 for(let i=0;i<t.length;i++){const c=t[i];                                                             // un son voisin
  if(VOWELS.includes(c))for(const v of VOWELS)add(t.slice(0,i)+v+t.slice(i+1));
  else{const g=SIMILAR.find(s=>s.includes(c));if(g)for(const x of g)add(t.slice(0,i)+x+t.slice(i+1));}}
 if(t.length>4)for(let i=1;i<t.length-1;i++)add(swapAt(t,i));
 const head=out.slice(0,n);
 if(head.length<n)for(const w of pool.filter(w=>w!==t&&Math.abs(w.length-t.length)<=1&&w[0]===t[0]))if(head.length<n&&!head.includes(w))head.push(w);
 return head.slice(0,n);
}
// Le vrai mot et ses ressemblants, dans un ordre mélangé.
export const suggestionsFor=(target,pool=[],n=4,rnd=Math.random)=>shuffle([String(target),...lookalikes(target,pool,n-1,rnd)].filter((w,i,a)=>a.indexOf(w)===i),rnd);
