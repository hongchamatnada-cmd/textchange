import { useEffect, useState } from "react";
import EnglishTool from "./components/EnglishTool";
import HanjaTool from "./components/HanjaTool";
import SpecialTool from "./components/SpecialTool";
import ColorTool from "./components/ColorTool";
import PngColorTool from "./components/PngColorTool";
import WavMp3Tool from "./components/WavMp3Tool";

type Page = "home" | "english" | "hanja" | "special" | "color" | "png" | "wav";
const pages: {id:Page;label:string;description:string;icon:string}[] = [
 {id:"home",label:"홈",description:"도구 모음",icon:"⌂"},
 {id:"english",label:"영문 변환",description:"영문과 숫자를 장식 문자로 변환합니다.",icon:"Aa"},
 {id:"hanja",label:"한자 깨짐",description:"Shift_JIS 모지바케를 재현합니다.",icon:"文"},
 {id:"special",label:"유니코드 사전",description:"테마별 특수문자와 유니코드를 탐색합니다.",icon:"✳"},
 {id:"color",label:"색상 코드",description:"색상표와 채팅 이름 색상을 설정합니다.",icon:"◉"},
 {id:"png",label:"PNG 색상 변경",description:"투명 PNG를 단색 또는 그라데이션으로 채웁니다.",icon:"▧"},
 {id:"wav",label:"WAV → MP3",description:"WAV 오디오를 MP3로 변환하고 다운로드합니다.",icon:"♫"}
];
export default function App(){
 const [page,setPage]=useState<Page>(()=>{const value=location.hash.slice(1) as Page;return pages.some(p=>p.id===value)?value:"home";});
 const [dark,setDark]=useState(false);
 const selected=pages.find(p=>p.id===page)!;
 useEffect(()=>{const onHash=()=>{const value=location.hash.slice(1) as Page;if(pages.some(p=>p.id===value))setPage(value);};window.addEventListener("hashchange",onHash);return()=>window.removeEventListener("hashchange",onHash);},[]);
 const navigate=(next:Page)=>{setPage(next);if(location.hash!=="#"+next)location.hash=next;};
 return <div className={dark?"app dark":"app"}>
  <aside className="sidebar">
   <a className="brand" href="#home" onClick={e=>{e.preventDefault();navigate("home");}}><span className="brand-mark">C</span><span><b>COCOFOLIA</b><small>꾸미기 올인원</small></span></a>
   <div className="nav-caption">TOOLS</div>
   <nav className="side-nav">{pages.map(item=><button key={item.id} className={page===item.id?"nav-item active":"nav-item"} onClick={()=>navigate(item.id)}><span className="nav-icon">{item.icon}</span><span>{item.label}</span></button>)}</nav>
   <div className="sidebar-bottom"><button className="theme-button" onClick={()=>setDark(v=>!v)}><span>{dark?"☼":"☾"}</span>{dark?"라이트 모드":"다크 모드"}</button><p>코코포리아 꾸미기 올인원<br/>개인용 텍스트 도구 모음</p></div>
  </aside>
  <main className="main-area">
   <header className="topbar"><div><span className="breadcrumb">도구 모음</span><span className="crumb-sep">/</span><b>{selected.label}</b></div><span className="topbar-note">COCOFOLIA CUSTOMIZER</span></header>
   {page==="home"?<section className="home-content"><div className="hero"><span className="eyebrow">TEXT & STYLE TOOLKIT</span><h1>코코포리아를<br/><em>더 간편하게 꾸며보세요.</em></h1><p>텍스트 변환부터 특수문자, 색상 조합까지.<br/>필요한 도구를 한곳에서 간편하게 사용하실 수 있습니다.</p></div><div className="tool-grid">{pages.filter(p=>p.id!=="home").map(item=><button className="tool-card" key={item.id} onClick={()=>navigate(item.id)}><span className="tool-card-icon">{item.icon}</span><span className="tool-card-title">{item.label}<span>↗</span></span><span className="tool-card-desc">{item.description}</span></button>)}</div><footer className="home-footer">코코포리아 꾸미기 올인원 <span>·</span> 개인용 웹 도구</footer></section>:<section className="tool-content"><div className="tool-heading"><div><span className="eyebrow">WORKSPACE</span><h1>{selected.label}</h1><p>{selected.description}</p></div></div><div className="native-tool-content">{page==="english"?<EnglishTool/>:page==="hanja"?<HanjaTool/>:page==="special"?<SpecialTool/>:page==="color"?<ColorTool/>:page==="png"?<PngColorTool/>:<WavMp3Tool/>}</div></section>}
  </main>
 </div>;
}
