import { useEffect, useRef, useState } from "react";

type Mode = "solid" | "gradient";
type Direction = "horizontal" | "vertical" | "diagonal" | "reverse";
const directions: {value:Direction;label:string}[] = [{value:"horizontal",label:"왼쪽 → 오른쪽"},{value:"vertical",label:"위 → 아래"},{value:"diagonal",label:"왼쪽 위 → 오른쪽 아래"},{value:"reverse",label:"왼쪽 아래 → 오른쪽 위"}];
const validHex=(value:string)=>/^#[0-9a-fA-F]{6}$/.test(value.trim());
const rgb=(hex:string)=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));

function ColorInput({label,value,onChange}:{label:string;value:string;onChange:(value:string)=>void}){
 const [draft,setDraft]=useState(value);
 useEffect(()=>setDraft(value),[value]);
 return <label className="png-color-input"><span>{label}</span><span className="png-color-controls"><input aria-label={label+" 색상 선택"} type="color" value={value} onChange={e=>onChange(e.target.value)}/><input aria-label={label+" HEX 코드"} className="tool-input" value={draft} onChange={e=>{setDraft(e.target.value);if(validHex(e.target.value))onChange(e.target.value.trim());}} onBlur={()=>{if(!validHex(draft))setDraft(value);}} placeholder="#RRGGBB" spellCheck={false}/></span>{!validHex(draft)&&<small>6자리 HEX 코드를 입력해 주세요.</small>}</label>;
}

export default function PngColorTool(){
 const [source,setSource]=useState<HTMLImageElement|null>(null);
 const [name,setName]=useState("image");
 const [mode,setMode]=useState<Mode>("solid");
 const [first,setFirst]=useState("#ff6688");
 const [last,setLast]=useState("#6688ff");
 const [direction,setDirection]=useState<Direction>("horizontal");
 const [error,setError]=useState("");
 const original=useRef<HTMLCanvasElement>(null);
 const output=useRef<HTMLCanvasElement>(null);
 const request=useRef(0);
 const fileInput=useRef<HTMLInputElement>(null);
 const load=(file?:File)=>{
  if(!file)return;
  if(file.type!=="image/png"&&!file.name.toLowerCase().endsWith(".png")){setError("PNG 파일만 업로드할 수 있습니다.");return;}
  const id=++request.current;
  const url=URL.createObjectURL(file);
  const img=new Image();
  img.onload=()=>{URL.revokeObjectURL(url);if(id!==request.current)return;if(!img.naturalWidth||!img.naturalHeight){setError("이미지를 읽을 수 없습니다.");return;}setName(file.name.replace(/\.png$/i,"")||"image");setSource(img);setError("");};
  img.onerror=()=>{URL.revokeObjectURL(url);if(id===request.current)setError("PNG 파일을 읽을 수 없습니다.");};
  img.src=url;
 };
 useEffect(()=>{
  const canvas=output.current;
  const before=original.current;
  if(!source||!canvas||!before)return;
  const w=source.naturalWidth,h=source.naturalHeight;
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  try{
   canvas.width=w;canvas.height=h;
   before.width=w;before.height=h;
   before.getContext("2d")?.drawImage(source,0,0);
   ctx.drawImage(source,0,0);
   const image=ctx.getImageData(0,0,w,h);
   const data=image.data,a=rgb(first),b=rgb(last);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=(y*w+x)*4;
    if(data[i+3]===0)continue;
    const tx=w>1?x/(w-1):0,ty=h>1?y/(h-1):0;
    const t=mode==="solid"?0:direction==="horizontal"?tx:direction==="vertical"?ty:direction==="diagonal"?(tx+ty)/2:(tx+1-ty)/2;
    for(let c=0;c<3;c++)data[i+c]=Math.round(a[c]+(b[c]-a[c])*t);
   }
   ctx.putImageData(image,0,0);
  }catch{setError("이미지 처리에 실패했습니다.");}
 },[source,mode,first,last,direction]);
 const download=()=>{
  if(!source||!output.current)return;
  output.current.toBlob(blob=>{if(!blob){setError("PNG 저장에 실패했습니다.");return;}const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name+"-recolor.png";a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);},"image/png");
 };
 return <div className="tool-page png-tool">
  <section className="tool-panel png-settings">
   <div className="panel-heading"><b>PNG 파일 업로드</b></div>
   <button className="png-upload" onClick={()=>fileInput.current?.click()}><span>＋</span><b>{source?"다른 PNG 파일 선택":"PNG 파일을 선택해 주세요"}</b><small>투명 배경과 원본 크기를 유지합니다.</small></button>
   <input ref={fileInput} hidden type="file" accept="image/png,.png" onChange={e=>{load(e.target.files?.[0]);e.target.value="";}}/>
   {source&&<p className="muted-note">{name}.png · {source.naturalWidth} × {source.naturalHeight}px</p>}
   {error&&<p role="alert" className="png-error">{error}</p>}
   <div className="panel-heading"><b>채우기 방식</b></div>
   <div className="button-group"><button className={mode==="solid"?"tool-button primary":"tool-button"} aria-pressed={mode==="solid"} onClick={()=>setMode("solid")}>단색</button><button className={mode==="gradient"?"tool-button primary":"tool-button"} aria-pressed={mode==="gradient"} onClick={()=>setMode("gradient")}>그라데이션</button></div>
   <ColorInput label={mode==="solid"?"채우기 색상":"시작 색상"} value={first} onChange={setFirst}/>
   {mode==="gradient"&&<><ColorInput label="끝 색상" value={last} onChange={setLast}/><label className="png-direction">그라데이션 방향<select value={direction} onChange={e=>setDirection(e.target.value as Direction)}>{directions.map(d=><option key={d.value} value={d.value}>{d.label}</option>)}</select></label><div className="png-gradient" style={{background:"linear-gradient("+({horizontal:"90deg",vertical:"180deg",diagonal:"135deg",reverse:"45deg"}[direction])+", "+first+", "+last+")"}}/></>}
   <button className="tool-button primary png-download" disabled={!source} onClick={download}>PNG 저장하기</button>
  </section>
  <section className="tool-panel png-preview">
   <div className="panel-heading"><b>미리보기</b><span>색상 변경 즉시 반영</span></div>
   <div className="png-preview-grid">
    <div><b>원본</b><div className="png-image-stage"><canvas ref={original} style={{display:source?"block":"none"}}/>{!source&&<span>원본 이미지</span>}</div></div>
    <div><b>변경 결과</b><div className="png-image-stage"><canvas ref={output} style={{display:source?"block":"none"}}/>{!source&&<span>변경된 이미지</span>}</div></div>
   </div>
   <p className="muted-note">불투명한 픽셀의 색상을 교체하며, 원본의 투명도는 유지합니다.</p>
  </section>
 </div>;
}
