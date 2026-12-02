import f from'node:fs';
const{MAKEFUN_INPUT_DIR:A='/input',MAKEFUN_OUTPUT_DIR:B='/output'}=process.env;
const V='#VALUE!',D='#DIV/0!',R='#REF!',H='#NAME?',N='#N/A',M='#NUM!',G='#CIRC!';
const isE=v=>v===v+''&&v[0]=='#';
const fin=x=>isFinite(x)?x:M;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const toN=v=>v===+v?v:v==null?0:isE(v)?v:v===!!v?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const toS=v=>v===v+''?v:v==null?'':v===!!v?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const toB=v=>v===!!v?v:isE(v)?v:v==null?false:v===+v?!!v:(m=v.toUpperCase())=='TRUE'?true:m=='FALSE'?false:V;
const K=v=>v===+v?0:v===v+''?1:2;
const z=(v,t)=>v??(t===+t?0:t===t+''?'':false);
const Q=(a,b)=>{
a=z(a,b);b=z(b,a);
const x=K(a),y=K(b);
if(x!=y)return x<y?-1:1;
if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return+a<+b?-1:+a>+b?1:0;
};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){
const ts=[];let i=0,u;s=s.trim();
while(i<s.length){TR.lastIndex=i;u=TR.exec(s);if(!u)throw 0;i=TR.lastIndex;ts.push(u);}
i=0;
const isOp=v=>ts[i]?.[5]==v;
const eat=v=>{if(!isOp(v))throw 0;i++;};
const bin=(nx,os)=>()=>{let a=nx();while(os.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a;};
const prim=()=>{
const t=ts[i++];
if(!t)throw 0;
if(t[1])return+t[1];
if(t[2])return t[2].slice(1,-1).replaceAll('""','"');
if(t[3]){
const p=t[3].replaceAll('$','').split(':'),a=at(p[0]),b=at(p[1]||p[0]);
return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
}
if(t[4]){
const w=t[4].toUpperCase();
if(isOp('(')){i++;const a=[];if(!isOp(')')){a.push(cm());while(isOp(',')){i++;a.push(cm());}}eat(')');return['f',w,a];}
return w=='TRUE'?true:w=='FALSE'?false:['x',w];
}
if(t[5]=='('){const x=cm();eat(')');return x;}
throw 0;
};
const un=()=>isOp('-')?(i++,['u',un()]):isOp('+')?(i++,un()):prim();
const pc=()=>{let a=un();while(isOp('%')){i++;a=['p',a];}return a;};
const pw=bin(pc,['^']),pd=bin(pw,['*','/']),sm=bin(pd,['+','-']),cc=bin(sm,['&']);
const cm=bin(cc,['=','<>','<','>','<=','>=']);
return cm();
}
function run(text){
const C={},F=[];
for(const L of text.trim().split('\n')){
const[q,s]=L.split('\t'),[c,r]=at(q),w=s[0]=='=';
const x={c,r,s:q,a:w?ps(s.slice(1)):null,v:w?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};
C[r*32+c]=x;
if(w)F.push(x);
}
const st=[];
const cv=(c,r)=>{
const x=C[r*32+c];
if(!x)return null;
if(!x.a)return x.v;
if(x.v!==undefined)return x.v;
if(x.b){st.slice(st.indexOf(x)).forEach(y=>y.v=G);return G;}
x.b=1;st.push(x);
const v=ev(x.a);
st.pop();x.b=0;
x.v??=v==null?0:v;
return x.v;
};
const rc=n=>n&&Array.isArray(n)&&n[0]=='g'?n.slice(1):null;
const cs=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(cv(x,r));return o;};
const ns=a=>{const o=[];for(const x of a){const y=rc(x);if(y){for(const v of cs(y)){if(isE(v))return v;if(v===+v)o.push(v);}}else{const v=toN(ev(x));if(isE(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||v==null||isE(x)||isE(v)||K(x)!=K(v))continue;const o=Q(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const J=x=>{const y=toN(ev(x));return isE(y)?y:Math.trunc(y);};
const sm=x=>x.reduce((s,y)=>s+y,0);
const mm=(a,h)=>{const x=ns(a);if(isE(x))return x;return x.reduce((m,v)=>h?v>m?v:m:v<m?v:m,x.length?x[0]:0);};
function sd(a,l){
const t=toS(ev(a[0]));if(isE(t))return t;
const n=a.length==2?J(a[1]):1;if(isE(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n==0?'':t.slice(-n);
}
function pt(a,k){
let n=toN(ev(a[0]));if(isE(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return M;
const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
}
const FN={
SUM:a=>{const x=ns(a);return isE(x)?x:fin(sm(x));},
AVERAGE:a=>{const x=ns(a);return isE(x)?x:x.length?fin(sm(x)/x.length):D;},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){const y=rc(x);if(y){for(const v of cs(y))if(v===+v)n++;continue;}const v=ev(x);if(v!=null&&!isE(v)&&(v!==v+''||!isE(toN(v))))n++;}return n;},
IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{
const v=ev(a[0]);if(isE(v))return v;if(v==null)return N;
const y=rc(a[1]);if(!y)return V;
const c=J(a[2]);if(isE(c))return c;
const p=a.length==4?toB(ev(a[3])):true;if(isE(p))return p;
if(c<1)return V;if(c>y[2]-y[0]+1)return R;
const k=lk(v,cs([y[0],y[1],y[0],y[3]]),p?1:0);
if(k<0)return N;return cv(y[0]+c-1,y[1]+k);
},
INDEX:a=>{
const y=rc(a[0]);if(!y)return V;
let r=J(a[1]);if(isE(r))return r;let c=1;
if(a.length==3){c=J(a[2]);if(isE(c))return c;}
else if(y[1]==y[3]&&y[2]>y[0]){c=r;r=1;}
if(r<1||c<1)return V;if(r>y[3]-y[1]+1||c>y[2]-y[0]+1)return R;
return cv(y[0]+c-1,y[1]+r-1);
},
MATCH:a=>{
const v=ev(a[0]);if(isE(v))return v;if(v==null)return N;
const y=rc(a[1]);if(!y)return V;
let t=1;if(a.length==3){t=J(a[2]);if(isE(t))return t;t=Math.sign(t);}
if(y[1]!=y[3]&&y[0]!=y[2])return N;
const k=lk(v,cs(y),t);return k<0?N:k+1;
},
CONCAT:a=>{let s='';for(const x of a){const y=rc(x);for(const v of y?cs(y):[ev(x)]){const t=toS(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=toS(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{
const p=a.map(J);for(const v of p)if(isE(v))return v;
const[y,mo,d]=p;
if(y<1900||y>9999)return M;
const s=Date.UTC(y,mo-1,d)/864e5+25569;
if(s<61||s>2958465)return M;return s;
},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)
};
function ev(n){
if(!Array.isArray(n))return n;
const k=n[0];
if(k=='g')return n[1]==n[3]&&n[2]==n[4]?cv(n[1],n[2]):V;
if(k=='x')return H;
if(k=='u'||k=='p'){const x=toN(ev(n[1]));return isE(x)?x:k=='u'?x&&-x:x/100;}
if(k=='f'){const g=FN[n[1]];return g?g(n[2]):H;}
return bn(n[1],ev(n[2]),ev(n[3]));
}
function bn(op,a,b){
if(op=='&'){const s=toS(a);if(isE(s))return s;const t=toS(b);return isE(t)?t:s+t;}
if(op[0]=='='||op[0]=='<'||op[0]=='>'){
if(isE(a))return a;if(isE(b))return b;
const o=Q(a,b);
return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=toN(a);if(isE(x))return x;
const y=toN(b);if(isE(y))return y;
if(op!='/'&&op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);
if(op=='/')return y==0?D:fin(x/y);
if(x==0)return y==0?M:y<0?D:0;
return fin(x**y);
}
const fmt=v=>isE(v)?v:v===!!v?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):''+(v||0);
return F.map(x=>x.s+'\t'+fmt(cv(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(A)){
f.mkdirSync(B+'/'+id,{recursive:true});
f.writeFileSync(B+'/'+id+'/values.txt',run(f.readFileSync(A+'/'+id+'/workbook.txt','utf8')));
}
