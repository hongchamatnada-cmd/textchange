import { useMemo, useState } from "react";
import { pairedSymbols, styles, subscriptDigits, superscriptDigits, symbols, type TextStyle } from "../data/englishData";

function convertText(value: string, style: TextStyle, styleIndex: number) {
  return Array.from(value).map(ch => {
    const code = ch.codePointAt(0)!;
    if (ch >= "A" && ch <= "Z") {
      if (style.letters?.[ch]) return style.letters[ch];
      const lower = ch.toLowerCase();
      if (style.letters?.[lower]) return style.letters[lower];
      if (style.upper !== undefined) return String.fromCodePoint(style.upper + code - 65);
    }
    if (ch >= "a" && ch <= "z") {
      if (style.letters?.[ch]) return style.letters[ch];
      if (style.lower !== undefined) return String.fromCodePoint(style.lower + code - 97);
    }
    if (ch >= "0" && ch <= "9") {
      if (styleIndex === 7) return superscriptDigits[ch];
      if (styleIndex === 8) return subscriptDigits[ch];
      if (style.name === "원") return ch === "0" ? "⓿" : String.fromCodePoint(0x2776 + Number(ch) - 1);
      if (style.name === "테두리 원문자") return ch === "0" ? "⓪" : String.fromCodePoint(0x2460 + Number(ch) - 1);
      if (style.digits !== undefined) return String.fromCodePoint(style.digits + Number(ch));
    }
    return ch;
  }).join("");
}
function withSymbol(value: string, symbol: string) {
  if (!symbol || !value) return value;
  if (pairedSymbols.has(symbol)) {
    const chars = Array.from(symbol);
    return chars[0] + value + chars[1];
  }
  return symbol + value;
}
async function copyText(value: string) {
  try { await navigator.clipboard.writeText(value); }
  catch {
    const el = document.createElement("textarea");
    el.value = value; document.body.append(el); el.select(); document.execCommand("copy"); el.remove();
  }
}
export default function EnglishTool() {
  const [source, setSource] = useState("");
  const [styleIndex, setStyleIndex] = useState(0);
  const [symbol, setSymbol] = useState("none");
  const [output, setOutput] = useState("");
  const [toast, setToast] = useState("");
  const activeStyle = styles[styleIndex];
  const preview = useMemo(() => styles.map((style, i) => withSymbol(source ? convertText(source, style, i) : "미리보기", symbol === "none" ? "" : symbol)), [source, symbol]);
  const notifyCopy = async (value: string) => { await copyText(value); setToast("복사했습니다."); window.setTimeout(() => setToast(""), 1300); };
  const convert = () => { if (source.trim()) setOutput(withSymbol(convertText(source, activeStyle, styleIndex), symbol === "none" ? "" : symbol)); };
  return <div className="tool-page english-tool">
    <section className="tool-panel symbol-panel">
      <div className="panel-heading"><b>특수문자 삽입</b><span>기호를 선택하면 변환 결과에 적용됩니다.</span></div>
      <div className="symbol-options">
        {symbols.map((item, i) => <button key={i} type="button" className={symbol === item ? "symbol-option active" : "symbol-option"} onClick={() => setSymbol(item)}>{item === "none" ? "없음" : item}</button>)}
      </div>
    </section>
    <div className="english-workspace">
      <div className="english-left">
        <section className="tool-panel input-panel">
          <div className="panel-heading"><b>텍스트 입력</b><span>{Array.from(source).length} characters</span></div>
          <textarea value={source} onChange={e => setSource(e.target.value)} placeholder="변환할 영문 텍스트를 입력해 주세요." />
          <div className="button-row">
            <div className="button-group"><button className="tool-button" onClick={() => setSource(v => v.toUpperCase())}>대문자</button><button className="tool-button" onClick={() => setSource(v => v.toLowerCase())}>소문자</button></div>
            <button className="tool-button" onClick={() => { setSource(""); }}>지우기</button>
          </div>
        </section>
        <section className="tool-panel effects-panel">
          <div className="panel-heading"><b>텍스트 효과 선택</b><span>선택: {activeStyle.name}</span></div>
          <div className="effect-list">
            {styles.map((style, i) => <button key={style.name} className={styleIndex === i ? "effect-option active" : "effect-option"} onClick={() => { setStyleIndex(i); if (source.trim()) setOutput(withSymbol(convertText(source, style, i), symbol === "none" ? "" : symbol)); }}>
              <b>{String(i + 1).padStart(2, "0")} · {style.name}</b><span>{preview[i]}</span>
            </button>)}
          </div>
        </section>
      </div>
      <section className="tool-panel output-panel">
        <div className="panel-heading"><b>결과 미리보기</b><span>효과 블록을 누르면 결과가 바로 표시됩니다.</span></div>
        <textarea className="output-textarea" value={output} onChange={e => setOutput(e.target.value)} placeholder="변환 결과가 여기에 표시됩니다. 직접 수정하실 수도 있습니다." />
        <div className="output-actions"><button className="tool-button primary" onClick={convert}>변환</button><button className="tool-button" onClick={() => notifyCopy(output)} disabled={!output}>결과 복사</button></div>
      </section>
    </div>
    {toast && <div className="tool-toast">{toast}</div>}
  </div>;
}
