const el={dataset:{},innerHTML:"",insertAdjacentHTML(){},setAttribute(){}};
global.document={querySelectorAll:()=>[el],getElementById:()=>el,addEventListener(){}};
global.localStorage={getItem:()=>null,setItem(){}};global.scrollTo=()=>{};global.matchMedia=()=>({matches:false});
const o=new Function(require("fs").readFileSync(process.argv[2],"utf8")+";return {state,render,C,QUESTIONS};")();
for(const v of ["cands","pos","issues","compare","polls"]){o.state.view=v;o.state.open=null;o.render();console.log(v,el.innerHTML.length,/undefined|NaN/.test(el.innerHTML)?"BAD":"")}
o.state.view="pos";o.state.pmode="matrix";o.render();console.log("matrix",el.innerHTML.length,/undefined|NaN/.test(el.innerHTML)?"BAD":"");
o.state.pmode="groups";for(const q of o.QUESTIONS){o.state.q=q.k;o.render();if(/undefined|NaN/.test(el.innerHTML))console.log("BAD q",q.k)}
o.state.view="cands";for(const c of o.C){o.state.open=c.id;o.render();if(/undefined|NaN/.test(el.innerHTML))console.log("BAD",c.id)}
o.state.a="riner";o.state.b="lepen";o.state.view="compare";o.state.open=null;o.render();console.log("cmp riner",/undefined|NaN/.test(el.innerHTML)?"BAD":"ok");
