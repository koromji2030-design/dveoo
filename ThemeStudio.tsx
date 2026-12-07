import { FormEvent, useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import { useLocale } from "@/lib/i18n";
import { Check, RotateCcw, SwatchBook } from "lucide-react";

type Mode = "light"|"dark"|"soft"|"warm"|"botanical"|"custom";
type Palette = {primary:string;accent:string;background:string;surface:string};
const defaults:Palette={primary:"#28594a",accent:"#bc9760",background:"#f7f7f1",surface:"#fffefa"};
const presets:Record<Exclude<Mode,"custom">,Palette>={
 botanical:defaults, light:{primary:"#315f50",accent:"#bb8d4a",background:"#f7f8f5",surface:"#ffffff"},
 dark:{primary:"#78b89a",accent:"#e0b776",background:"#17221e",surface:"#23312b"},
 soft:{primary:"#716f9b",accent:"#bd8eaa",background:"#f4f1f7",surface:"#fffaff"},
 warm:{primary:"#8c5539",accent:"#c78a48",background:"#f7f0e6",surface:"#fffaf1"}
};
const names:Record<string,[string,string]>={en:["Theme & Color Studio","Apply a site-wide preset or tailor the four core colors."],bn:["থিম ও রঙ স্টুডিও","সাইটজুড়ে প্রিসেট বাছুন অথবা মূল চারটি রঙ নিজে নির্ধারণ করুন।"]};
const labels:Record<string,[string,string]>={primary:["Primary color","প্রধান রং"],accent:["Accent / secondary","অ্যাকসেন্ট / গৌণ রং"],background:["Background","ব্যাকগ্রাউন্ড"],surface:["Card / surface","কার্ড / সারফেস"]};
export default function ThemeStudio(){
 const locale=useLocale(),bn=locale==="bn",settings=trpc.app.adminSettings.useQuery(),utils=trpc.useUtils();
 const save=trpc.app.saveAppearance.useMutation({onSuccess:()=>{utils.app.adminSettings.invalidate();utils.app.publicSettings.invalidate()}});
 const [mode,setMode]=useState<Mode>("botanical"),[colors,setColors]=useState<Palette>(defaults),[ready,setReady]=useState(false);
 useEffect(()=>{if(!settings.data||ready)return;setMode(settings.data.themeMode||"botanical");setColors({...defaults,...settings.data.themeColors});setReady(true)},[settings.data,ready]);
 const update=(key:keyof Palette,value:string)=>{setMode("custom");setColors(old=>({...old,[key]:value}))};
 const choose=(value:Mode)=>{setMode(value);if(value!=="custom")setColors(presets[value])};
 const submit=(e:FormEvent)=>{e.preventDefault();save.mutate({themeMode:mode,themeColors:colors})};
 const reset=()=>{setMode("botanical");setColors(defaults);save.mutate({themeMode:"botanical",themeColors:defaults})};
 return <section className="panel theme-studio" aria-labelledby="theme-studio-title"><div className="theme-studio-heading"><span className="theme-swatch-icon"><SwatchBook size={19}/></span><div><h2 id="theme-studio-title">{names[bn?"bn":"en"][0]}</h2><p>{names[bn?"bn":"en"][1]}</p></div></div>
  <form className="theme-studio-form" onSubmit={submit}>
   <label>{bn?"প্রিসেট থিম":"Preset theme"}<select value={mode} onChange={e=>choose(e.target.value as Mode)}><option value="light">Light</option><option value="dark">Dark</option><option value="soft">Soft</option><option value="warm">Warm</option><option value="botanical">Botanical</option><option value="custom">Custom</option></select></label>
   <div className="theme-color-grid">{(Object.keys(labels) as (keyof Palette)[]).map(key=><label className="theme-color-field" key={key}><span>{labels[key][bn?1:0]}</span><div><input type="color" aria-label={labels[key][0]} value={colors[key]} onChange={e=>update(key,e.target.value)}/><input className="hex-input" aria-label={`${labels[key][0]} HEX`} value={colors[key]} maxLength={7} pattern="^#[0-9a-fA-F]{6}$" onChange={e=>update(key,e.target.value)} onBlur={()=>{if(!/^#[0-9a-fA-F]{6}$/.test(colors[key]))setColors(old=>({...old,[key]:defaults[key]}))}}/></div></label>)}</div>
   <div className="theme-studio-actions"><button className="button primary" disabled={save.isPending}>{save.isPending?(bn?"সংরক্ষণ হচ্ছে…":"Saving…"):save.isSuccess?<><Check size={16}/>{bn?"সংরক্ষিত":"Saved"}</>:bn?"থিম সংরক্ষণ":"Save theme"}</button><button className="button outline" type="button" onClick={reset}><RotateCcw size={15}/>{bn?"ডিফল্টে ফিরুন":"Reset to default"}</button></div>{save.error&&<p className="error-text">{save.error.message}</p>}
  </form>
 </section>;
}
