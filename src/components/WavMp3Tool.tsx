import { useEffect, useRef, useState } from "react";

type Encoder = {encodeBuffer(left:Int16Array,right?:Int16Array):Uint8Array;flush():Uint8Array};
type EncoderModule = {Mp3Encoder:new(channels:number,rate:number,bitrate:number)=>Encoder;default?:{Mp3Encoder:new(channels:number,rate:number,bitrate:number)=>Encoder}};
const encoderUrl="https://esm.sh/@breezystack/lamejs@1.2.7";
const pcm=(source:Float32Array,start:number,end:number)=>{const result=new Int16Array(end-start);for(let i=start;i<end;i++){const v=Math.max(-1,Math.min(1,source[i]));result[i-start]=v<0?v*32768:v*32767;}return result;};
const pause=()=>new Promise<void>(resolve=>setTimeout(resolve,0));
export default function WavMp3Tool(){
 const [file,setFile]=useState<File|null>(null);
 const [bitrate,setBitrate]=useState(192);
 const [status,setStatus]=useState("");
 const [error,setError]=useState("");
 const [progress,setProgress]=useState(0);
 const [busy,setBusy]=useState(false);
 const [result,setResult]=useState<{url:string;name:string;size:number}|null>(null);
 const [duration,setDuration]=useState(0);
 const input=useRef<HTMLInputElement>(null);
 const urlRef=useRef("");
 const runId=useRef(0);
 const revoke=()=>{if(urlRef.current){URL.revokeObjectURL(urlRef.current);urlRef.current="";}setResult(null);};
 useEffect(()=>()=>{runId.current++;if(urlRef.current)URL.revokeObjectURL(urlRef.current);},[]);
 const choose=(next?:File)=>{
  if(!next)return;
  if(!/\.wav$/i.test(next.name)&&!["audio/wav","audio/wave","audio/x-wav","audio/vnd.wave"].includes(next.type)){setError("WAV 파일만 선택해 주세요.");return;}
  runId.current++;setBusy(false);revoke();setFile(next);setError("");setStatus("");setProgress(0);setDuration(0);
 };
 const convert=async()=>{
  if(!file||busy)return;
  const id=++runId.current;revoke();setBusy(true);setError("");setProgress(0);setStatus("오디오를 읽고 있습니다…");
  let context:AudioContext|undefined;
  try{
   const AudioCtx=window.AudioContext||(window as typeof window & {webkitAudioContext:typeof AudioContext}).webkitAudioContext;
   if(!AudioCtx)throw new Error("이 브라우저는 오디오 디코딩을 지원하지 않습니다.");
   const bytes=await file.arrayBuffer();
   context=new AudioCtx();
   const audio=await context.decodeAudioData(bytes);
   await context.close();context=undefined;
   if(id!==runId.current)return;
   if(!audio.length)throw new Error("빈 오디오 파일입니다.");
   setDuration(audio.duration);setStatus("MP3 인코더를 불러오고 있습니다…");
   const mod=await import(/* @vite-ignore */ encoderUrl) as EncoderModule;
   const Encoder=mod.Mp3Encoder||mod.default?.Mp3Encoder;
   if(!Encoder)throw new Error("MP3 인코더를 불러오지 못했습니다.");
   const channels=audio.numberOfChannels===1?1:2;
   const left=audio.getChannelData(0),right=channels===2?audio.getChannelData(1):undefined;
   const encoder=new Encoder(channels,audio.sampleRate,bitrate);
   const chunks:ArrayBuffer[]=[];
   setStatus("MP3로 변환하고 있습니다…");
   const block=1152*32;
   for(let i=0;i<audio.length;i+=block){
    if(id!==runId.current)return;
    const end=Math.min(i+block,audio.length);
    const encoded=encoder.encodeBuffer(pcm(left,i,end),right?pcm(right,i,end):undefined);
    if(encoded.length)chunks.push(Uint8Array.from(encoded).buffer as ArrayBuffer);
    setProgress(Math.round(end/audio.length*100));
    await pause();
   }
   const tail=encoder.flush();if(tail.length)chunks.push(Uint8Array.from(tail).buffer as ArrayBuffer);
   if(id!==runId.current)return;
   const blob=new Blob(chunks,{type:"audio/mpeg"});const url=URL.createObjectURL(blob);urlRef.current=url;
   setResult({url,name:file.name.replace(/\.wav$/i,"")+".mp3",size:blob.size});setStatus("변환이 완료되었습니다.");
  }catch(e){if(id===runId.current){setError(e instanceof Error?e.message:"변환에 실패했습니다. 다른 WAV 파일로 다시 시도해 주세요.");setStatus("");}}
  finally{if(context)void context.close().catch(()=>{});if(id===runId.current)setBusy(false);}
 };
 const size=(n:number)=>n>=1048576?(n/1048576).toFixed(2)+" MB":(n/1024).toFixed(1)+" KB";
 const time=(n:number)=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0");
 return <div className="tool-page">
  <section className="tool-panel" style={{maxWidth:760}}>
   <div className="panel-heading"><b>WAV 파일 업로드</b></div>
   <button className="png-upload" onClick={()=>input.current?.click()}><span>＋</span><b>{file?file.name:"WAV 파일을 선택해 주세요"}</b><small>파일은 브라우저에서 처리하며 서버에 업로드하지 않습니다.</small></button>
   <input ref={input} hidden type="file" accept=".wav,audio/wav,audio/x-wav" onChange={e=>{choose(e.target.files?.[0]);e.target.value="";}}/>
   {file&&<p className="muted-note">{size(file.size)}{duration?" · "+time(duration):""}</p>}
   <div className="panel-heading"><b>MP3 음질</b></div>
   <div className="button-group">{[128,192,320].map(rate=><button key={rate} className={bitrate===rate?"tool-button primary":"tool-button"} aria-pressed={bitrate===rate} disabled={busy} onClick={()=>setBitrate(rate)}>{rate} kbps</button>)}</div>
   <p className="muted-note">{bitrate===128?"파일 용량 절약":bitrate===192?"일반 감상용 균형 설정":"높은 비트레이트 (원본 음질을 복구하지는 않습니다)"}</p>
   <button className="tool-button primary" disabled={!file||busy} onClick={()=>void convert()}>{busy?"변환 중…":"MP3로 변환하기"}</button>
   {(busy||status)&&<div style={{marginTop:16}} aria-live="polite"><div style={{display:"flex",justifyContent:"space-between"}}><span>{status}</span><span>{progress}%</span></div><progress value={progress} max={100} style={{width:"100%",marginTop:8}}/></div>}
   {error&&<p role="alert" className="png-error">{error}</p>}
   {result&&<div style={{marginTop:20,display:"grid",gap:12}}><div className="panel-heading"><b>변환 결과</b><span>{result.name} · {size(result.size)}</span></div><audio controls src={result.url} style={{width:"100%"}}/><a className="tool-button primary" href={result.url} download={result.name} style={{textAlign:"center"}}>MP3 다운로드</a></div>}
   <p className="muted-note" style={{marginTop:20}}>변환 시 MP3 인코더를 인터넷에서 불러옵니다. 긴 파일은 브라우저 메모리를 많이 사용할 수 있으며, 기존 메타데이터는 유지되지 않습니다.</p>
  </section>
 </div>;
}
