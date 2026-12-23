import { useEffect, useMemo, useState } from "react";
import { THEMES, glyph, hex, koreanBlock, koreanCategory, koreanName, koreanScript, matches, type UnicodeRecord } from "../data/specialData";

const PAGE_SIZE=240;
const EXTRA: UnicodeRecord[] = [[12938,"CIRCLED IDEOGRAPH MOON","So","Enclosed CJK Letters and Months","Han"],[12939,"CIRCLED IDEOGRAPH FIRE","So","Enclosed CJK Letters and Months","Han"],[12940,"CIRCLED IDEOGRAPH WATER","So","Enclosed CJK Letters and Months","Han"],[12941,"CIRCLED IDEOGRAPH WOOD","So","Enclosed CJK Letters and Months","Han"],[12942,"CIRCLED IDEOGRAPH METAL","So","Enclosed CJK Letters and Months","Han"],[12943,"CIRCLED IDEOGRAPH EARTH","So","Enclosed CJK Letters and Months","Han"],[12944,"CIRCLED IDEOGRAPH SUN","So","Enclosed CJK Letters and Months","Han"],[12945,"CIRCLED IDEOGRAPH STOCK","So","Enclosed CJK Letters and Months","Han"],[12946,"CIRCLED IDEOGRAPH HAVE","So","Enclosed CJK Letters and Months","Han"],[12947,"CIRCLED IDEOGRAPH SOCIETY","So","Enclosed CJK Letters and Months","Han"],[12948,"CIRCLED IDEOGRAPH NAME","So","Enclosed CJK Letters and Months","Han"],[12949,"CIRCLED IDEOGRAPH SPECIAL","So","Enclosed CJK Letters and Months","Han"],[12950,"CIRCLED IDEOGRAPH FINANCIAL","So","Enclosed CJK Letters and Months","Han"],[12951,"CIRCLED IDEOGRAPH CONGRATULATION","So","Enclosed CJK Letters and Months","Han"],[12952,"CIRCLED IDEOGRAPH LABOR","So","Enclosed CJK Letters and Months","Han"],[12953,"CIRCLED IDEOGRAPH SECRET","So","Enclosed CJK Letters and Months","Han"],[12954,"CIRCLED IDEOGRAPH MALE","So","Enclosed CJK Letters and Months","Han"],[12955,"CIRCLED IDEOGRAPH FEMALE","So","Enclosed CJK Letters and Months","Han"],[12956,"CIRCLED IDEOGRAPH SUITABLE","So","Enclosed CJK Letters and Months","Han"],[12957,"CIRCLED IDEOGRAPH EXCELLENT","So","Enclosed CJK Letters and Months","Han"],[12958,"CIRCLED IDEOGRAPH PRINT","So","Enclosed CJK Letters and Months","Han"],[12959,"CIRCLED IDEOGRAPH ATTENTION","So","Enclosed CJK Letters and Months","Han"],[12960,"CIRCLED IDEOGRAPH ITEM","So","Enclosed CJK Letters and Months","Han"],[12961,"CIRCLED IDEOGRAPH REST","So","Enclosed CJK Letters and Months","Han"]];
async function copyText(value:string){try{await navigator.clipboard.writeText(value);}catch{const el=document.createElement("textarea");el.value=value;document.body.append(el);el.select();document.execCommand("copy");el.remove();}}
export default function SpecialTool(){
 const [records,setRecords]=useState<UnicodeRecord[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState(false);
 const [query,setQuery]=useState(""),[block,setBlock]=useState(""),[script,setScript]=useState(""),[category,setCategory]=useState(""),[shown,setShown]=useState(PAGE_SIZE);
 const [selected,setSelected]=useState<UnicodeRecord|null>(null),[toast,setToast]=useState("");
 useEffect(()=>{let alive=true;(async()=>{try{const parts=await Promise.all(Array.from({length:12},(_,i)=>fetch(import.meta.env.BASE_URL+"unicode-data-"+String(i+1).padStart(2,"0")+".json").then(r=>{if(!r.ok)throw new Error("data");return r.json() as Promise<UnicodeRecord[]>;})));if(alive)setRecords([...parts.flat(),...EXTRA]);}catch{if(alive)setError(true);}finally{if(alive)setLoading(false);}})();return()=>{alive=false;};},[]);
 const blocks=useMemo(()=>Array.from(new Set(records.map(r=>r[3]))).sort(),[records]);
 const scripts=useMemo(()=>Array.from(new Set(records.map(r=>r[4]))).sort(),[records]);
 const filtered=useMemo(()=>records.filter(r=>(!block||r[3]===block)&&(!script||r[4]===script)&&(!category||THEMES.some(t=>t[1]===category&&t[2](r)))&&matches(r,query.trim())),[records,block,script,category,query]);
 const visible=filtered.slice(0,shown);
 const notify=async(value:string)=>{await copyText(value);setToast("문자를 복사했습니다.");window.setTimeout(()=>setToast(""),1400);};
 const choose=async(r:UnicodeRecord)=>{setSelected(r);await notify(String.fromCodePoint(r[0]));};
 const reset=()=>{setQuery("");setBlock("");setScript("");setCategory("");setSelected(null);setShown(PAGE_SIZE);};
 return <div className="tool-page special-tool">
  <div className="special-top">
   <section className="tool-panel special-filters">
    <div className="panel-heading"><b>문자 검색</b><span>{loading?"데이터 불러오는 중":error?"데이터 오류":filtered.length.toLocaleString("ko-KR")+"개 문자"}</span></div>
    <input className="tool-input search-input" value={query} onChange={e=>{setQuery(e.target.value);setShown(PAGE_SIZE);}} placeholder="문자, 이름, 코드 포인트 검색" />
    <div className="filter-row"><label>문자 영역<select value={block} onChange={e=>{setBlock(e.target.value);setShown(PAGE_SIZE);}}><option value="">모든 문자 영역</option>{blocks.map(v=><option key={v} value={v}>{koreanBlock(v)}</option>)}</select></label><label>문자 체계<select value={script} onChange={e=>{setScript(e.target.value);setShown(PAGE_SIZE);}}><option value="">모든 문자 체계</option>{scripts.map(v=><option key={v} value={v}>{koreanScript(v)}</option>)}</select></label><button className="tool-button" onClick={reset}>초기화</button></div>
   </section>
   <section className="tool-panel detail-panel">
    <div className="panel-heading"><b>선택한 문자</b><span>문자를 누르면 자동 복사됩니다.</span></div>
    {selected?<><div className="detail-glyph">{glyph(selected)}</div><b>{koreanName(selected[1])}</b><p>{hex(selected[0])} · {koreanCategory(selected[2])}</p><small>{koreanBlock(selected[3])} · {koreanScript(selected[4])}</small></>:<div className="detail-empty">문자를 선택해 주세요.</div>}
   </section>
  </div>
  <section className="tool-panel category-panel"><div className="panel-heading"><b>테마별 분류</b><span>한 가지 테마를 선택해 문자를 모아볼 수 있습니다.</span></div><div className="category-list">{THEMES.map(([icon,label])=><button key={label} className={category===label?"category-btn active":"category-btn"} onClick={()=>{setCategory(category===label?"":label);setShown(PAGE_SIZE);}}><span>{icon}</span>{label}</button>)}</div></section>
  <section className="tool-panel unicode-panel"><div className="panel-heading"><b>유니코드 문자</b><span>{records.length?"Unicode 18.0.0":""}</span></div>
   {loading?<div className="empty-state">유니코드 데이터를 불러오고 있습니다.</div>:error?<div className="empty-state">문자 데이터 파일을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.</div>:filtered.length===0?<div className="empty-state">검색 결과가 없습니다.</div>:<><div className="unicode-grid">{visible.map((r,i)=><button key={r[0]+"-"+i} className="unicode-char" title={koreanName(r[1])+" · "+hex(r[0])} onClick={()=>choose(r)}><span className="unicode-glyph">{glyph(r)}</span><span className="unicode-code">{hex(r[0])}</span><span className="unicode-name">{koreanName(r[1])}</span></button>)}</div>{shown<filtered.length&&<div className="load-more"><button className="tool-button" onClick={()=>setShown(v=>v+PAGE_SIZE)}>더 보기 ({Math.min(PAGE_SIZE,filtered.length-shown)}개)</button></div>}</>}
  </section>
  {toast&&<div className="tool-toast">{toast}</div>}
 </div>;
}
