"use client";
import { useState } from "react";

export default function Home() {
  const [text,setText]=useState("");
  const [url,setUrl]=useState("");

  const create=async()=>{
    const res=await fetch("/api/pastes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({content:text})});
    const data=await res.json();
    setUrl(data.url);
  }

  return <div style={{padding:"20px"}}>
    <h2>Mini Pastebin</h2>
    <textarea onChange={e=>setText(e.target.value)} rows={5} cols={40}/>
    <br/><br/>
    <button onClick={create}>Create Paste</button>
    {url && <p>Link: <a href={url} target="_blank">{url}</a></p>}
  </div>;
}
