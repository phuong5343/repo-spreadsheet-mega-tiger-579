import*as f from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
let C,M,G,T,P,Y;
const e=c=>({e:c}),K=["","#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"];
const n=v=>{if(typeof v=="number")return v;if(typeof v=="boolean")return+v;if(v==null)return 0;if(v&&v.e)return v;if(typeof v=="string"){let s=v.trim(),w=s.endsWith("%");if(w)s=s.slice(0,-1);let a=+s;if(s==""||a!=a)return e(2);return w?a/100:a}return e(2)};
const x=v=>{if(typeof v=="string")return v;if(v==null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";if(typeof v=="number")return""+(+v.toPrecision(15));if(v&&v.e)return v;return e(2)};
const o=v=>{if(typeof v=="boolean")return v;if(v&&v.e)throw v;if(typeof v=="string"){let s=v.toLowerCase();if(s=="true")return true;if(s=="false")return false}else if(v==null)return false;else if(typeof v=="number")return v!=0;throw e(2)};
const y=(a,b)=>{if(a&&a.e)return a;if(b&&b.e)return b;let A="nsb".indexOf((typeof a)[0]),B="nsb".indexOf((typeof b)[0]);if(A!=B)return A<B?-1:1;if(typeof a=="string"){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const k=s=>{s=s.replace(/\$/g,"").toUpperCase();return[s.charCodeAt(0)-65,parseInt(s.slice(1))]};
function E(m){let l=U();for(;;){let s=T.substr(P,2),o=s=="<="||s==">="||s=="<>"?s:T[P],p=o&&o.length>1?1:[1,1,1,2,3,3,4,4,5]["=<>&+-*/^".indexOf(o)]||0;if(!p||p<m)break;P+=o.length;let r=E(p+1);l=[o,l,r]}return l}
function U(){if(T[P]=="-"||T[P]=="+"){let c=T[P++];return["u",c,E(6)]}let a=N();while(T[P]=="%"){P++;a=["%",a]}return a}
function N(){let c=T[P],m=T.slice(P).match(/^"[^"]*"/);
if(m){P+=m[0].length;return["s",m[0].slice(1,-1)]}
if(T[P]=="$")P++;
c=T[P];
if(c=="("){P++;let a=E(0);if(T[P]!=")")throw 0;P++;return a}
if(c>="0"&&c<="9"||c=="."){m=T.slice(P).match(/^\d*\.?\d+/);if(!m)throw 0;P+=m[0].length;return Number(m[0])}
if(c>="A"&&c<="Z"||c>="a"&&c<="z"){let w=T.slice(P).match(/^[A-Za-z]+/)[0];P+=w.length;let j=w.toUpperCase();
if(T[P]=="("){P++;let a=[];if(T[P]==")"){P++;return["c",j,a]}for(;;){a.push(E(0));if(T[P]==")"){P++;break}if(T[P]!=",")throw 0;P++}return["c",j,a]}
if(T[P]=="$"||T[P]>="0"&&T[P]<="9"){if(T[P]=="$")P++;let d=T.slice(P).match(/^\d+/);if(d)P+=d[0].length;let r=j+d[0];if(T[P]==":"){P++;let b=T.slice(P).match(/^\$?[A-Za-z]\$?\d+/);if(!b)throw 0;P+=b[0].length;J.push(...kr(r,b[0]));return["R",r,b[0]]}J.push(r);return["r",r]}
if(j=="TRUE")return true;if(j=="FALSE")return false;return e(4)}
throw 0}
let J=[];
function v(i,r){let p=Y[i];if(r&&p[0]=="r")return{g:[u(p[1])],w:1};if(r&&p[0]=="R")return{g:kr(p[1],p[2]).map(u),w:Math.abs(k(p[2])[0]-k(p[1])[0])+1};let w=q(p);return Array.isArray(w)?e("#VALUE!"):w}
const tr=v=>{let a=n(v);if(a&&a.e)throw a;return a|0};
function q(a){if(typeof a!="object"||a.e)return a;let t=a[0];
if(t=="s")return a[1];if(t=="r")return u(a[1]);if(t=="R")return kr(a[1],a[2]).map(u);
if(t=="u"){let v=q(a[2]);if(a[1]=="+")return v;let w=n(v);return w&&w.e?w:-w}
if(t=="%"){let v=n(q(a[1]));return v&&v.e?v:v/100}
if(t=="c")return z(a);
let l=q(a[1]);if(l&&l.e)return l;return h(a[0],l,q(a[2]))}
function h(o,a,b){if(Array.isArray(a)||Array.isArray(b))return e(2);
if(o=="&"){let s=x(a),t=x(b);return s&&s.e?s:t&&t.e?t:s+t}
if(o=="="||o=="<>"||o=="<"||o==">"||o=="<="||o==">="){let k=y(a,b);return k&&k.e?k:{"=":k==0,"<>":k!=0,"<":k<0,">":k>0,"<=":k<=0,">=":k>=0}[o]}
let s=n(a),t=n(b);if(s&&s.e)return s;if(t&&t.e)return t;
if(o=="/"&&t==0)return e(1);
if(o=="^"){if(s==0&&t==0)return e(6);if(s==0&&t<0)return e(1);let r=Math.pow(s,t);return isFinite(r)?r:e(6)}
return o=="+"?s+t:o=="-"?s-t:o=="*"?s*t:s/t}
function z(a){let o=Y;Y=a[2];let r=m(a[1]);Y=o;return r}
function ns(k){let L=[];for(let i in Y){let a=v(i,1);if(a&&a.g)for(let t of a.g){if(t&&t.e){if(k)continue;return t}if(typeof t=="number")L.push(t)}else{let w=n(a);if(w&&w.e){if(k)continue;return w}L.push(w)}}return L}
function m(f){try{
if(f=="IF"){let c=o(v(0));return c?v(1):Y.length>2?v(2):false}
if(f=="SUM"||f=="AVERAGE"||f=="MIN"||f=="MAX"){let L=ns();if(L.e)return L;let s=L.reduce((a,b)=>a+b,0);return f=="SUM"?s:f=="AVERAGE"?L.length?s/L.length:e(1):L.length?Math[f=="MIN"?"min":"max"](...L):0}
if(f=="COUNT")return ns(1).length;
if(f=="CONCAT"){let s="";for(let i in Y){let a=v(i,1);if(a&&a.g)for(let t of a.g){let w=x(t);if(w&&w.e)return w;s+=w}else{let w=x(a);if(w&&w.e)return w;s+=w}}return s}
if(f=="LEFT"||f=="RIGHT"||f=="LEN"){let s=x(v(0));if(s&&s.e)return s;if(f=="LEN")return s.length;let w=Y.length>1?tr(v(1)):1;if(w<0)return e(2);return f=="LEFT"?s.slice(0,w):w?s.slice(-w):""}
if(f=="DATE"){let a=tr(v(0)),b=tr(v(1)),c=tr(v(2));if(a<1900||a>9999)return e(6);let r=Date.UTC(a,b-1,c)/864e5+25569;return r<61||r>2958465?e(6):r}
if(f=="YEAR"||f=="MONTH"||f=="DAY"){let s=tr(v(0));if(s<61||s>2958465)return e(6);let t=new Date((s-25569)*864e5);return f=="YEAR"?t.getUTCFullYear():f=="MONTH"?t.getUTCMonth()+1:t.getUTCDate()}

if(f=="VLOOKUP"||f=="MATCH"){let j=v(0);if(j&&j.e)return j;let T=v(1,1);if(!T||!T.g)return T&&T.e?T:e(2);
if(f=="MATCH"){let t=Y.length>2?tr(v(2)):1;let ix=l(j,T.g,Math.sign(t));return ix<0?e(5):ix+1}
let c=tr(v(2));let p=Y.length>3?o(v(3)):true;if(c<1)return e(2);if(c>T.w)return e(3);let ix=l(j,T.g.filter((_,i)=>!(i%T.w)),p?1:0);return ix<0?e(5):T.g[ix*T.w+c-1]}
if(f=="INDEX"){let T=v(0,1);if(!T||!T.g)return T&&T.e?T:e(2);let w=T.w,h=T.g.length/w,a=tr(v(1)),c=Y.length>2?tr(v(2)):1;if(a<1||c<1)return e(2);if(a>h||c>w)return e(3);return T.g[(a-1)*w+c-1]}
}catch(w){return w&&w.e?w:e(2)}return e(4)}
function l(v,L,t){let b=-1;for(let i in L){let c=L[i];if(c==null||(c&&c.e)||typeof c!=typeof v)continue;let k=y(c,v);if(t==0){if(k==0)return+i;continue}if(k>0)break;b=+i}return t==0?-1:b}
function kr(a,b){let A=k(a),B=k(b),r=[];for(let j=A[1];j<=B[1];j++)for(let i=A[0];i<=B[0];i++)r.push(String.fromCharCode(65+i)+j);return r}
function u(s){if(s in M)return M[s];let c=C[s];if(typeof c!="object")return c;let v;try{v=q(c)}catch(_){v=e(2)}if(Array.isArray(v))v=e(2);return M[s]=v}
function cyc(s,t,v){v=v||{};if(v[t])return false;v[t]=1;for(let d of G[t]||[]){if(d==s||cyc(s,d,v))return true}return false}
function fmt(v){return v==null?"0":typeof v=="number"?v+"":typeof v=="string"?'"'+v+'"':typeof v=="boolean"?v?"TRUE":"FALSE":K[v.e]}
for(let id of f.readdirSync(I)){let ls;try{ls=f.readFileSync(I+"/"+id+"/workbook.txt","utf8")}catch(_){continue}
C={};M={};G={};
let F=[];
ls.replace(/([A-Z]+\d+)\t([^\n]*)/g,(m,r,s)=>{if(s[0]=="="){F.push(r);J=[];try{T=s.slice(1);P=0;C[r]=E(0);G[r]=J}catch(_){C[r]=e(2);G[r]=[]}}else C[r]=s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?Number(s):s});
for(let r of F)if(cyc(r,r))C[r]=e(7);
f.mkdirSync(O+"/"+id,{recursive:true});f.writeFileSync(O+"/"+id+"/values.txt",F.map(r=>r+"\t"+fmt(u(r))+"\n").join(""))}
