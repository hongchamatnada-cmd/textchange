import { useMemo, useState } from "react";
import { COLOR_DATA } from "../data/colorData";
type Chat={id:number;name:string;color:string};
function validHex(value:string){return /^#[0-9a-fA-F]{6}$/.test(value.trim());}
function contrastColor(hex:string){const v=hex.replace("#","");const rgb=[0,2,4].map(i=>parseInt(v.slice(i,i+2),16));const lum=(0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2])/255;return lum>0.5?"#000000":"#ffffff";}
function colorOrder(hex:string){const v=hex.slice(1),r=parseInt(v.slice(0,2),16)/255,g=parseInt(v.slice(2,4),16)/255,b=parseInt(v.slice(4,6),16)/255,max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;let h=-1;if(d){if(max===r)h=60*(((g-b)/d)%6);else if(max===g)h=60*((b-r)/d+2);else h=60*((r-g)/d+4);if(h<0)h+=360;}return {h,l};}
async function copyText(value:string){try{await navigator.clipboard.writeText(value);}catch{const el=document.createElement("textarea");el.value=value;document.body.append(el);el.select();document.execCommand("copy");el.remove();}}
export default function ColorTool(){
 const categories=["전체",...Object.keys(COLOR_DATA)];
 const [category,setCategory]=useState("원색"),[query,setQuery]=useState(""),[sort,setSort]=useState("rainbow");
 const [background,setBackground]=useState("#ffffff"),[chats,setChats]=useState<Chat[]>([{id:1,name:"noname",color:"#ffffff"},{id:2,name:"noname",color:"#ffffff"}]);
 const [active,setActive]=useState(1),[customHex,setCustomHex]=useState("#ffffff"),[hint,setHint]=useState(""),[toast,setToast]=useState("");
 const rows=useMemo(()=>{const source=category==="전체"?Object.entries(COLOR_DATA).flatMap(([group,items])=>items.map(([name,hex])=>({name,hex,group}))):(COLOR_DATA[category]||[]).map(([name,hex])=>({name,hex,group:category}));const list=source.filter(x=>x.name.toLowerCase().includes(query.trim().toLowerCase())||x.hex.toLowerCase().includes(query.trim().toLowerCase()));if(sort==="rainbow")list.sort((a,b)=>{const ca=colorOrder(a.hex),cb=colorOrder(b.hex);const gray=(h:number,l:number)=>h<0||l<0.12||l>0.88||((Math.min(l,1-l)*2)<0.08);const ga=gray(ca.h,ca.l),gb=gray(cb.h,cb.l);if(ga!==gb)return ga?1:-1;if(ga)return ca.l-cb.l;return ca.h-cb.h||ca.l-cb.l;});if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name,"ja"));if(sort==="hex")list.sort((a,b)=>a.hex.localeCompare(b.hex));return list;},[category,query,sort]);
 const updateChat=(id:number,patch:Partial<Chat>)=>setChats(old=>old.map(c=>c.id===id?{...c,...patch}:c));
 const apply=(value:string)=>{if(!validHex(value)){setHint("올바른 HEX 코드 형식이 아닙니다. 예: #FF8800");return;}updateChat(active,{color:value.toLowerCase()});setHint(value.toUpperCase()+" 색상을 적용했습니다.");};
 const notify=async(value:string)=>{await copyText(value);setToast("HEX 코드를 복사했습니다.");window.setTimeout(()=>setToast(""),1300);};
 return <div className="tool-page color-tool">
  <div className="color-layout">
   <section className="tool-panel palette-panel">
    <div className="panel-heading"><b>색상표</b><span>{rows.length.toLocaleString("ko-KR")}개</span></div>
    <input className="tool-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="색상명 또는 HEX 검색" />
    <div className="color-categories">{categories.map(c=><button key={c} className={category===c?"category-btn active":"category-btn"} onClick={()=>setCategory(c==="전체"?"전체":c)}>{c}</button>)}</div>
    <label className="sort-label">정렬<select value={sort} onChange={e=>setSort(e.target.value)}><option value="rainbow">무지개색 순서</option><option value="name">색상명 순서</option><option value="hex">HEX 코드 순서</option></select></label>
    <div className="swatch-grid">{rows.map((x,i)=><button key={x.group+"-"+x.name+"-"+i} className="swatch" title={x.name+" "+x.hex} onClick={()=>apply(x.hex)}><span className="swatch-sample" style={{background:x.hex}}/><span className="swatch-name">{x.name}</span><span className="swatch-hex">{x.hex}</span></button>)}</div>
   </section>
   <div className="color-side">
    <section className="tool-panel chat-editor-panel">
     <div className="panel-heading"><b>채팅 이름 설정</b><span>이름마다 색상을 지정할 수 있습니다.</span></div>
     <div className="chat-editor-list">{chats.map((chat,i)=><div key={chat.id} className={active===chat.id?"chat-editor active":"chat-editor"} onClick={()=>setActive(chat.id)}><input aria-label={"채팅 "+(i+1)+" 이름"} value={chat.name} onChange={e=>updateChat(chat.id,{name:e.target.value})} /><input aria-label="이름 색상" type="color" value={chat.color} onChange={e=>updateChat(chat.id,{color:e.target.value})}/><button className="tool-button small" disabled={chats.length===1} onClick={e=>{e.stopPropagation();setChats(old=>old.filter(c=>c.id!==chat.id));if(active===chat.id)setActive(chats.find(c=>c.id!==chat.id)?.id??1);}}>삭제</button></div>)}</div>
     <div className="button-row"><button className="tool-button" onClick={()=>{const id=Math.max(...chats.map(c=>c.id))+1;setChats(old=>[...old,{id,name:"noname",color:"#ffffff"}]);setActive(id);}}>+ 채팅 추가</button></div>
     <div className="custom-hex"><label>HEX 코드 직접 입력<input className="tool-input" value={customHex} onChange={e=>setCustomHex(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")apply(customHex);}} placeholder="#FF8800"/></label><button className="tool-button primary" onClick={()=>apply(customHex)}>적용</button></div>
     {hint&&<p className="hint-text">{hint}</p>}
    </section>
    <section className="tool-panel preview-panel">
     <div className="panel-heading"><b>채팅 미리보기</b><span>이름 색상과 배경을 확인해 보세요.</span></div>
     <label className="background-picker">미리보기 배경색<select value={background} onChange={e=>setBackground(e.target.value)}><option value="#ffffff">#FFFFFF · 화이트</option><option value="#424242">#424242</option><option value="#2a2a2a">#2A2A2A · 코코포리아 룸</option></select></label>
     <div className="chat-preview" style={{background}}>{chats.map((chat,i)=><div className="preview-chat" key={chat.id}>{i>0&&<div className="preview-divider"/>}<div className="preview-row"><span className="preview-avatar"/><div className="preview-lines"><div className="preview-name"><b style={{color:chat.color}}>{chat.name||"noname"}</b><span> · 미리보기</span></div><div className="preview-message-line"><span style={{color:contrastColor(background)}}>채팅 내용입니다.</span><button onClick={()=>notify(chat.color)}>코드 복사하기</button></div></div></div></div>)}</div>
    </section>
   </div>
  </div>
  {toast&&<div className="tool-toast">{toast}</div>}
 </div>;
}
