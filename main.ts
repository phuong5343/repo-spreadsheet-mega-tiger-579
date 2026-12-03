import fs from'fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[E1,E2,E3,E4,E5,E6,E7]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const J=v=>v?.e;
const N=v=>typeof v=='number'?v:v==null?0:J(v)?v:typeof v=='boolean'?+v:(m=>m&&+m[1]==+m[1]?m[2]?+m[1]/100:+m[1]:E1)(/^\s*([+-]?[\d.]+(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const T=v=>typeof v=='string'?v:v==null?'':J(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='number'?+v.toPrecision(15)+'':E1;
const B=v=>typeof v=='boolean'?v:J(v)?v:v==null?!1:typeof v=='number'?v!=0:typeof v=='string'?(u=>u=='TRUE'?!0:u=='FALSE'?!1:E1)(v.toUpperCase()):E1;
const K=v=>({number:0,string:1}[typeof v]??2);
const D=(v,w)=>v==null?(K(w)==0?0:K(w)==1?'':!1):v;
const C=(a,b)=>{a=D(a,b);b=D(b,a);let x=K(a),y=K(b);if(x!=y)return(x>y)-(x<y);if(x==1)return(a.toLowerCase()>b.toLowerCase())-(a.toLowerCase()<b.toLowerCase());return(a>b)-(a<b)};
const F=v=>isFinite(v)?v:E6;
const H=v=>J(v)?v:Math.trunc(v);
const G=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let A,Ti;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const is=v=>A[Ti]?.[5]==v;
function X(s){A=[];G.lastIndex=0;for(let m;(m=G.exec(s));)A.push(m);Ti=0;return Q()}
const Y=(n,o)=>()=>{let a=n(),t;while((t=A[Ti])&&o.includes(t[5]))a=[6,(Ti++,t[5]),a,n()];return a};
function q5(){let t=A[Ti++];if(!t)throw 0;if(t[1]!=null)return[0,+t[1]];if(t[2]!=null)return[0,t[2].slice(1,-1).replaceAll('""','"')];if(t[3]!=null){let p=t[3].replaceAll('$','').split(':'),u=cc(p[0]),v=cc(p[1]||p[0]);if((u[0]-v[0]||u[1]-v[1])>0)[u,v]=[v,u];return p[1]?[2,...u,...v]:[1,...u]}if(t[4]!=null){let w=t[4].toUpperCase();if(is('(')){let g=[];for(Ti++;!is(')');){g.push(Q());is(',')&&Ti++}Ti++;return[7,w,g]}return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w]}if(t[5]=='('){let e=Q();Ti++;return e}throw 0}
const q4=()=>{let a=is('-')||is('+')?[4,A[Ti++][5],q4()]:q5();for(;is('%');Ti++)a=[5,a];return a},Q=Y(Y(Y(Y(Y(q4,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
let M=[],L;
function ev1(x){let st=[x];x.k=1;while(st.length){let u=st.at(-1);try{let v=Ev(u.a);u.v=v?.q?E1:v??0;u.k=2;st.pop()}catch(e){if(e.k==1){for(let y of st.slice(st.indexOf(e))){y.o=true;y.v=E7}while(st.at(-1)?.o)st.pop()}else{e.k=1;st.push(e)}}}}
function S(t){M=[];L=[];for(let m of t.matchAll(/([A-Z][1-9]\d{0,2})\t([^\n]*)/g)){let r=m[1],c=r.charCodeAt(0)-64,w=+r.slice(1),s=m[2],x={r};if(s[0]=='='){x.a=X(s.slice(1));L.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[w*32+c]=x}}
function $(o,a,b){if(o=='&'){let s=T(a),t;return J(s)?s:J(t=T(b))?t:s+t}if('<>='.includes(o[0])){if(J(a))return a;if(J(b))return b;if(a?.q||b?.q)return E1;let c=C(a,b);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(o)]}let x=N(a);if(J(x))return x;let y=N(b);if(J(y))return y;if(o!='^')return o=='+'?F(x+y):o=='-'?F(x-y):o=='*'?F(x*y):y==0?E2:F(x/y);let p=x**y;return x==0&&y==0?E6:x==0&&y<0?E2:isNaN(p)?E6:F(p)}
const cv=(c,r)=>{let x=M[r*32+c];if(x&&x.a&&x.v==null)throw x;return x?x.v:null};
function Ev(a){let w=[a];while(w.length){let n=w.pop(),k=n[0];if(typeof k=='number'){if(k<4)n.v=k==0?n[1]:k==1?cv(n[1],n[2]):k==2?{q:n.slice(1)}:E4;else{w.push([n,1]);if(k==6)w.push(n[3],n[2]);else if(k<6)w.push(n[k==4?2:1]);else w.push(...n[2])}}else{n=n[0];k=n[0];if(k<6){let v=n[k==4?2:1].v,x=N(v);n.v=k==5?(J(x)?x:x/100):n[1]=='+'?(v?.q?E1:v):J(x)?x:x==0?0:-x}else if(k==6)n.v=$(n[1],n[2].v,n[3].v);else n.v=Fn(n[1],n[2].map(z=>z.v))}}return a.v}
const cs=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const mt=(v,q,t)=>{let l=cs(q),f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||J(x)||typeof x!=typeof v)continue;let o=C(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k+1;f=k}else if(t)break}return f<0?E5:f+1};
function ap(m,a){if(a.length!=(m=='DATE'?3:1)&&!((m=='LEFT'||m=='RIGHT')&&a.length==2))return E1;if(m=='LEN'||m=='LEFT'||m=='RIGHT'){let t=T(a[0]);if(J(t))return t;if(m=='LEN')return t.length;let q=a.length>1?H(N(a[1])):1;if(J(q))return q;if(q<0)return E1;return m=='LEFT'?t.slice(0,q):q==0?'':t.slice(-q)}if(m=='DATE'){let p=a.map(z=>H(N(z))),e=p.find(J);if(e)return e;if(p[0]<1900||p[0]>9999)return E6;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?E6:s}let x=N(a[0]);if(J(x))return x;if((x=Math.floor(x))<61||x>2958465)return E6;let s=new Date((x-25569)*864e5).toJSON().slice(0,10).split('-');return+s[m=='YEAR'?0:m=='MONTH'?1:2]}
function Fn(m,a){
if(m=='SUM'||m=='AVERAGE'||m=='MIN'||m=='MAX'){let n=[];for(let v of a){if(v&&v.q)for(let x of cs(v.q)){if(J(x))return x;if(typeof x=='number')n.push(x)}else{let y=N(v);if(J(y))return y;n.push(y)}}if(m=='SUM'||m=='AVERAGE'){let t=0;for(let x of n)t+=x;return m=='SUM'?F(t):n.length?F(t/n.length):E2}return n.length?(m=='MIN'?Math.min(...n):Math.max(...n)):0}
if(m=='COUNT'){let t=0;for(let v of a){if(v&&v.q){for(let x of cs(v.q))if(typeof x=='number')t++}else if(typeof v!='object'&&(typeof v!='string'||!J(N(v))))t++}return t}
if(m=='CONCAT'){let t='';for(let v of a){let l=v?.q?cs(v.q):[v];for(let x of l){let y=T(x);if(J(y))return y;t+=y}}return t}
if(m=='IF'){if(a.length<2||a.length>3)return E1;let c=B(a[0]);if(J(c))return c;let r=c?a[1]:a.length==3?a[2]:!1;return r?.q?E1:r}
if(m=='VLOOKUP'){if(a.length<3||a.length>4)return E1;let q=a[1]?.q;q&&cs(q);let v=a[0];if(J(v))return v;if(v?.q)return E1;if(v==null)return E5;if(!q)return E1;let c=H(N(a[2]));if(J(c))return c;let p=a.length==4?B(a[3]):!0;if(J(p))return p;if(c<1)return E1;if(c>q[2]-q[0]+1)return E3;let k=mt(v,[q[0],q[1],q[0],q[3]],p?1:0);if(J(k))return k;return cv(q[0]+c-1,q[1]+k-1)}
if(m=='INDEX'){if(a.length<2||a.length>3)return E1;let q=a[0]?.q;q&&cs(q);if(!q)return E1;let r=H(N(a[1]));if(J(r))return r;let c=1;if(a.length==3){c=H(N(a[2]));if(J(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E3;return cv(q[0]+c-1,q[1]+r-1)}
if(m=='MATCH'){if(a.length<2||a.length>3)return E1;let q=a[1]?.q;q&&cs(q);let v=a[0];if(J(v))return v;if(v?.q)return E1;if(v==null)return E5;if(!q)return E1;let t=1;if(a.length==3){t=H(N(a[2]));if(J(t))return t;t=Math.sign(t)}if(q[3]!=q[1]&&q[2]!=q[0])return E5;return mt(v,q,t)}
if('LEN LEFT RIGHT YEAR MONTH DAY DATE'.split(' ').includes(m))return ap(m,a);
return E4}
for(let id of fs.readdirSync(I)){S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));for(let x of L)if(!x.k)ev1(x);let o='';for(let x of L){let v=x.v;o+=x.r+'\t'+(J(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?('"'+v+'"'):''+v)+'\n'}fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',o)}