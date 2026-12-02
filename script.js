const MEDAL={1:"#DAA520",2:"#D3D3D3",3:"#CD853F"};
let items=[];
try{items=JSON.parse(localStorage.getItem("ranking")||"[]")}catch(e){}
function save(){try{localStorage.setItem("ranking",JSON.stringify(items))}catch(e){}}

function calcRanking(arr){
  const s=[...arr].sort((a,b)=>b.score-a.score);
  s.forEach((x,i)=>{x.rank=(i>0&&x.score===s[i-1].score)?s[i-1].rank:i+1});
  return s;
}

function render(){
  const list=document.getElementById("list");
  list.innerHTML="";
  if(!items.length){
    list.innerHTML='<div class="empty">아직 입력된 점수가 없어요</div>';
    return;
  }
  const ranked=calcRanking(items);
  const top=Math.max(...ranked.map(x=>x.score));
  ranked.forEach(x=>{
    const el=document.createElement("div");
    el.className="item";
    const badge=document.createElement("div");
    badge.className="badge";
    badge.textContent=x.rank;
    if(MEDAL[x.rank]){badge.style.background=MEDAL[x.rank];badge.style.color="#fff"}
    const name=document.createElement("div");
    name.className="name";name.textContent=x.name;
    const pt=document.createElement("div");
    pt.className="pt";pt.textContent=x.score+"점";
    const del=document.createElement("button");
    del.className="del";del.textContent="×";del.setAttribute("aria-label","삭제");
    del.onclick=()=>{items=items.filter(i=>i.id!==x.id);save();render()};
    const track=document.createElement("div");
    track.className="track";
    const fill=document.createElement("div");
    fill.className="fill";
    const ratio=top>0?Math.max(x.score/top,0.02):0.02;
    fill.style.width=(ratio*100)+"%";
    fill.style.background=MEDAL[x.rank]||"var(--primary)";
    track.appendChild(fill);
    el.append(badge,name,pt,del,track);
    list.appendChild(el);
  });
}

document.getElementById("f").addEventListener("submit",e=>{
  e.preventDefault();
  const n=document.getElementById("name"),s=document.getElementById("score");
  const score=parseFloat(s.value);
  if(!n.value.trim()||isNaN(score))return;
  items.push({id:Date.now()+Math.random(),name:n.value.trim(),score});
  n.value="";s.value="";n.focus();
  save();render();
});

document.getElementById("reset").onclick=()=>{
  if(items.length&&confirm("모든 기록을 지울까요?")){items=[];save();render()}
};
render();
