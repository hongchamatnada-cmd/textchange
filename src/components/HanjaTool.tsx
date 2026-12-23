import { useMemo, useState } from "react";
async function copyText(value: string) {
  try { await navigator.clipboard.writeText(value); }
  catch { const el=document.createElement("textarea"); el.value=value; document.body.append(el); el.select(); document.execCommand("copy"); el.remove(); }
}
export default function HanjaTool() {
  const [source,setSource]=useState("");
  const [toast,setToast]=useState("");
  const result=useMemo(()=>{
    if(!source) return "";
    try { return new TextDecoder("shift_jis",{fatal:false}).decode(new TextEncoder().encode(source)); }
    catch { return "이 브라우저에서는 해당 인코딩을 지원하지 않습니다."; }
  },[source]);
  const copy=async()=>{await copyText(result);setToast("결과를 복사했습니다.");window.setTimeout(()=>setToast(""),1400);};
  return <div className="tool-page hanja-tool">
    <section className="tool-panel input-panel">
      <div className="panel-heading"><b>원문 입력</b><span>{Array.from(source).length}자</span></div>
      <textarea value={source} onChange={e=>setSource(e.target.value)} placeholder="모지바케로 변환할 텍스트를 입력해 주세요." />
      <div className="button-row"><span className="muted-note">UTF-8 텍스트를 Shift_JIS로 잘못 해석했을 때의 문자 깨짐을 재현합니다.</span><button className="tool-button" onClick={()=>setSource("")}>지우기</button></div>
    </section>
    <section className="tool-panel hanja-result">
      <div className="panel-heading"><b>UTF-8 → Shift_JIS</b><span>일본어 인코딩 오류</span></div>
      {source ? <button className="mojibake-output" onClick={copy} title="클릭하여 결과 복사">{result}</button> : <div className="empty-state">텍스트를 입력하면 모지바케 결과가 표시됩니다.</div>}
      <div className="output-actions"><button className="tool-button primary" disabled={!result} onClick={copy}>결과 복사</button></div>
    </section>
    {toast && <div className="tool-toast">{toast}</div>}
  </div>;
}
