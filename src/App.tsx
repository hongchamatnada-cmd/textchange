import { useEffect, useState } from "react";

type Page = "home" | "english" | "hanja" | "special" | "color";
const pages: { id: Page; label: string; description: string; file?: string; icon: string }[] = [
  { id: "home", label: "홈", description: "도구 모음", icon: "⌂" },
  { id: "english", label: "영문 변환", description: "글꼴 효과와 기호 조합", file: "english.html", icon: "Aa" },
  { id: "hanja", label: "한자 깨짐", description: "모지바케 텍스트 변환", file: "hanja.html", icon: "文" },
  { id: "special", label: "유니코드 사전", description: "특수문자 탐색 및 복사", file: "special.html", icon: "✳" },
  { id: "color", label: "색상 코드", description: "색상표와 채팅 미리보기", file: "color.html", icon: "◉" }
];

export default function App() {
  const [page, setPage] = useState<Page>(() => {
    const value = location.hash.replace("#", "") as Page;
    return pages.some(item => item.id === value) ? value : "home";
  });
  const [dark, setDark] = useState(false);
  const selected = pages.find(item => item.id === page)!;

  useEffect(() => {
    const onHash = () => {
      const value = location.hash.replace("#", "") as Page;
      if (pages.some(item => item.id === value)) setPage(value);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (next: Page) => {
    setPage(next);
    location.hash = next;
  };

  const frameUrl = selected.file ? `${import.meta.env.BASE_URL}${selected.file}` : undefined;

  return <div className={dark ? "app dark" : "app"}>
    <aside className="sidebar">
      <a className="brand" href="#home" onClick={() => navigate("home")}>
        <span className="brand-mark">C</span>
        <span><b>COCOFOLIA</b><small>꾸미기 올인원</small></span>
      </a>
      <div className="nav-caption">TOOLS</div>
      <nav className="side-nav">
        {pages.map(item => <button key={item.id} className={page === item.id ? "nav-item active" : "nav-item"} onClick={() => navigate(item.id)}>
          <span className="nav-icon">{item.icon}</span><span>{item.label}</span>
        </button>)}
      </nav>
      <div className="sidebar-bottom">
        <button className="theme-button" onClick={() => setDark(value => !value)}><span>{dark ? "☼" : "☾"}</span>{dark ? "라이트 모드" : "다크 모드"}</button>
        <p>코코포리아 꾸미기 올인원<br/>개인용 텍스트 도구 모음</p>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar">
        <div><span className="breadcrumb">도구 모음</span><span className="crumb-sep">/</span><b>{selected.label}</b></div>
        <span className="topbar-note">COCOFOLIA CUSTOMIZER</span>
      </header>
      {page === "home" ? <section className="home-content">
        <div className="hero">
          <span className="eyebrow">TEXT & STYLE TOOLKIT</span>
          <h1>코코포리아를<br/><em>더 자유롭게 꾸며보세요.</em></h1>
          <p>텍스트 변환부터 특수문자, 색상 조합까지.<br/>필요한 도구를 한곳에서 간편하게 사용하실 수 있습니다.</p>
        </div>
        <div className="tool-grid">
          {pages.filter(item => item.file).map(item => <button className="tool-card" key={item.id} onClick={() => navigate(item.id)}>
            <span className="tool-card-icon">{item.icon}</span><span className="tool-card-title">{item.label}<span>↗</span></span><span className="tool-card-desc">{item.description}</span>
          </button>)}
        </div>
        <footer className="home-footer">코코포리아 꾸미기 올인원 <span>·</span> 개인용 웹 도구</footer>
      </section> : <section className="tool-content">
        <div className="tool-heading"><div><span className="eyebrow">WORKSPACE</span><h1>{selected.label}</h1><p>{selected.description}</p></div></div>
        <div className="legacy-frame-wrap">
          <iframe key={frameUrl} title={selected.label} src={frameUrl} onLoad={event => {
            try {
              const doc = event.currentTarget.contentDocument;
              if (!doc) return;
              const style = doc.createElement("style");
              style.textContent = "header,.nav{display:none!important}.wrap{width:min(100% - 24px,1200px)!important}main{padding-top:20px!important}";
              doc.head.appendChild(style);
            } catch { /* Keep the original page intact if browser access is restricted. */ }
          }} />
        </div>
      </section>}
    </main>
  </div>;
}