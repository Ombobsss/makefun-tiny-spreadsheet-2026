import fs from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';const C=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],er=n=>({e:C[n]}),ie=v=>v?.e!==undefined,fl=Math.floor;const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];let D2;function P(s){ const t=[];let m,i=0;D2=[];TOK.lastIndex=0; while(m=TOK.exec(s))t.push(m); const o=v=>t[i]?.[5]==v; const B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a}; const j=()=>{
const e=t[i++];
if(e[1])return['l',+e[1]];
if(e[2])return['l',e[2].slice(1,-1).replace(/""/g,'"')];
if(e[3]){const[p,q=p]=e[3].replace(/\$/g,'').split(':').map(at),R=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];D2.push(p==q?p[1]*32+p[0]:R);return['g',R,p==q]}
if(e[4]){const w=e[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;!o(')');o(',')&&i++)a.push(K());i++;return['f',w,a]}
const y=K();return i++,y; }; const U=()=>{let a=o('-')||o('+')?['n',t[i++][5],U()]:j();for(;o('%');i++)a=['p',a];return a}; const K=B(B(B(B(B(U,'^'),'*/'),'+-'),'&'),'=<><=>=>='); return K();}const Q={__proto__:null,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};function W(text){ const m={},w=[]; for(const line of text.split('\n'))if(line){
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};
if(s[0]=='=')(x.ast=P(s.slice(1)),x.dp=D2),w.push(ref);
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
m[r*32+c]=x; } const p={}; for(const k in m){const x=m[k];if(x.dp){const s=new Set;for(const q of x.dp){if(typeof q=='number')s.add(q);else for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)s.add(r*32+c)}p[k]=[...s].filter(y=>m[y]?.ast)}} const K={}; for(let k in p){k=+k;const s=new Set,q=[...p[k]];while(q.length){const x=q.pop();if(x==k){K[k]=1;break}if(!s.has(x)){s.add(x);q.push(...p[x])}}} const g=(c,r)=>{const x=m[r*32+c];if(!x)return null;if(!('v'in x))x.v=K[r*32+c]?er(6):E(x.ast)??0;return x.v}; const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/; const k=v=>({number:0,string:1,boolean:2})[typeof v]??3; const n=v=>!k(v)?v:v==null?0:ie(v)?v:k(v)==2?(v?1:0):(w=>w?w[2]?+w[1]/100:+w[1]:er(1))(X.exec(v)); const t=v=>k(v)==1?v:v==null?'':ie(v)?v:k(v)==2?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15); const y=v=>k(v)==2?v:ie(v)?v:v==null?false:!k(v)?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:er(1))(v.toUpperCase()); const h=v=>ie(v)?v:Math.trunc(v); const f=x=>isFinite(x)?x:er(5); const M=x=>h(n(E(x))); const Z=v=>!k(v)?0:k(v)==1?'':false; const r=(a,b)=>{if(a==null)a=Z(b);if(b==null)b=Z(a);const x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0}; const Y=(a,b)=>a!=null&&b!=null&&!ie(a)&&!ie(b)&&k(a)==k(b); const T=w=>w[0]=='g'?w[1]:null; const A=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o}; const N=a=>{const o=[];for(const w of a){const q=T(w);for(const v of q?A(q):[E(w)]){const x=q?v:n(v);if(ie(x))return x;if(!k(x))o.push(x)}}return o}; const G=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!Y(x,v))continue;const o=r(x,v);if(!t){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}; const U=(a,f)=>{const x=N(a);return ie(x)?x:f(x)}; const F={__proto__:null,
SUM:a=>U(a,x=>f(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>U(a,x=>x.length?f(x.reduce((s,y)=>s+y,0)/x.length):er(0)),
MIN:a=>U(a,x=>x.length?Math.min(...x):0),
MAX:a=>U(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let c=0;for(const x of a){const q=T(x);for(const v of q?A(q):[E(x)]){const w=k(v);if(!w)c++;else if(!q&&(w==2||(w==1&&!ie(n(v)))))c++}}return c},
IF:a=>{const c=y(E(a[0]));if(ie(c))return c;return c?E(a[1]):a.length==3?E(a[2]):false},
VLOOKUP:a=>{const v=E(a[0]);if(ie(v))return v;if(v==null)return er(4);const q=T(a[1]);if(!q)return er(1);const c=M(a[2]);if(ie(c))return c;const p=a.length==4?y(E(a[3])):true;if(ie(p))return p;if(c<1)return er(1);if(c>q[2]-q[0]+1)return er(2);const k=G(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?er(4):g(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=T(a[0]);if(!q)return er(1);let r=M(a[1]);if(ie(r))return r;let c=1;if(a.length==3){c=M(a[2]);if(ie(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return er(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return er(2);return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=E(a[0]);if(ie(v))return v;if(v==null)return er(4);const q=T(a[1]);if(!q)return er(1);let t=1;if(a.length==3){t=M(a[2]);if(ie(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return er(4);const k=G(v,A(q),t);return k<0?er(4):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=T(x);for(const v of q?A(q):[E(x)]){const u=t(v);if(ie(u))return u;s+=u}}return s},
LEFT:a=>j(a,1),RIGHT:a=>j(a,0),
LEN:a=>{const u=t(E(a[0]));return ie(u)?u:u.length},
DATE:a=>{const p=[];for(const x of a){const v=M(x);if(ie(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return er(5);const t=y*12+m-1,yy=fl(t/12),e=new Date(0);e.setUTCFullYear(yy,t-yy*12,1);const s=e.getTime()/864e5+d+25568;return s<61||s>2958465||s!=s?er(5):s},
YEAR:a=>q(a,0),MONTH:a=>q(a,1),DAY:a=>q(a,2), }; function j(a,l){const u=t(E(a[0]));if(ie(u))return u;const w=a.length==2?M(a[1]):1;if(ie(w))return w;if(w<0)return er(1);return l?u.slice(0,w):w==0?'':u.slice(-w)} function q(a,k){let w=M(a[0]);if(ie(w))return w;if(w<61||w>2958465)return er(5);const d=new Date((w-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]} function E(w){
const z=w[0];
if(z=='l')return w[1];
if(z=='g')return w[2]?g(w[1][0],w[1][1]):er(1);
if(z=='m')return er(3);
if(z=='n'){const v=E(w[2]);if(w[1]=='+')return v;const x=n(v);return ie(x)?x:-x||0}
if(z=='p'){const x=n(E(w[1]));return ie(x)?x:x/100}
if(z=='f')return((f,q)=>f?.call?(q?w[2].length>=(q/10|0)&&w[2].length<=q%10?f(w[2]):er(1):f(w[2])):er(3))(F[w[1]],Q[w[1]]);
const a=E(w[2]),b=E(w[3]),o=w[1];
if(o=='&'){const s=t(a);if(ie(s))return s;const u=t(b);return ie(u)?u:s+u}
if('<=>'.includes(o[0])){if(ie(a))return a;if(ie(b))return b;const c=r(a,b);return o.includes(c<0?'<':c>0?'>':'=')}
const x=n(a);if(ie(x))return x;const y=n(b);if(ie(y))return y;
if(o=='/')return y==0?er(0):f(x/y);
if(o=='^'){if(x==0&&y==0)return er(5);if(x==0&&y<0)return er(0);const p=Math.pow(x,y);return p!=p?er(5):f(p)}
return f(o=='+'?x+y:o=='-'?x-y:x*y); } const z=v=>ie(v)?v.e:k(v)==2?(v?'TRUE':'FALSE'):k(v)==1?JSON.stringify(v):v==null?'0':''+(v||0); return w.map(ref=>`${ref}\t${z(g(...at(ref)))}\n`).join('');}for(const id of fs.readdirSync(I).sort()){ const o=O+'/'+id; fs.mkdirSync(o,{recursive:true}); fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}