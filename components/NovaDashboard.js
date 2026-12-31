'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LuArrowUpRight, LuClapperboard, LuClock3, LuFilm, LuImagePlus, LuWandSparkles, LuZap } from 'react-icons/lu';

const recent = [
  { title: 'Neon city sequence', type: 'Text to video', time: 'Just now', tone: 'nova-art-city' },
  { title: 'Product reveal concept', type: 'Image to video', time: 'Yesterday', tone: 'nova-art-product' },
  { title: 'Dreamlike landscape', type: 'Text to video', time: '2 days ago', tone: 'nova-art-landscape' },
];

export default function NovaDashboard() {
  const [prompt, setPrompt] = useState('');
  return (
    <main className="nova-dashboard">
      <div className="nova-dashboard-inner">
        <section className="nova-welcome">
          <div>
            <div className="nova-eyebrow"><span /> YOUR AI CREATIVE SPACE</div>
            <h1>Make something<br /><em>extraordinary.</em></h1>
            <p>Turn your ideas into cinematic videos with AI.</p>
            <div className="nova-welcome-actions">
              <Link className="nova-button nova-button-primary" href="/studio/video"><LuClapperboard size={17} /> Open Video Studio <LuArrowUpRight size={16} /></Link>
              <Link className="nova-button nova-button-secondary" href="/studio/image"><LuImagePlus size={17} /> Create an image</Link>
            </div>
          </div>
          <div className="nova-hero-art" aria-label="Abstract cinematic purple and blue light artwork">
            <div className="nova-orbit nova-orbit-one" /><div className="nova-orbit nova-orbit-two" />
            <div className="nova-hero-core"><LuWandSparkles size={46} strokeWidth={1.2} /></div>
            <span className="nova-art-label">IDEAS INTO MOTION</span>
          </div>
        </section>

        <section className="nova-section nova-create-section">
          <div className="nova-section-heading"><div><span className="nova-kicker">START CREATING</span><h2>What will you make today?</h2></div><span className="nova-section-note">Choose a workflow</span></div>
          <div className="nova-create-grid">
            <Link href="/studio/video" className="nova-create-card nova-create-video"><span className="nova-card-icon"><LuFilm size={22} /></span><span className="nova-card-arrow"><LuArrowUpRight /></span><h3>Text to Video</h3><p>Describe a scene. Bring it to life.</p><span className="nova-card-foot">VIDEO GENERATION <span>↗</span></span></Link>
            <Link href="/studio/video" className="nova-create-card nova-create-image" onClick={() => { if (typeof window !== "undefined") sessionStorage.setItem("nova_video_mode", "image"); }}><span className="nova-card-icon"><LuImagePlus size={22} /></span><span className="nova-card-arrow"><LuArrowUpRight /></span><h3>Image to Video</h3><p>Animate a still image into a moving scene.</p><span className="nova-card-foot">IMAGE ANIMATION <span>↗</span></span></Link>
            <Link href="/studio/image" className="nova-create-card nova-create-visual"><span className="nova-card-icon"><LuWandSparkles size={22} /></span><span className="nova-card-arrow"><LuArrowUpRight /></span><h3>AI Images</h3><p>Create visuals, concepts and artwork.</p><span className="nova-card-foot">IMAGE GENERATION <span>↗</span></span></Link>
          </div>
        </section>

        <section className="nova-section nova-prompt-section">
          <div className="nova-section-heading"><div><span className="nova-kicker">QUICK PROMPT</span><h2>Start with an idea</h2></div><span className="nova-section-note"><LuZap size={14} /> Prompt assistant</span></div>
          <div className="nova-prompt-box">
            <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="A cinematic wide shot of a futuristic city at blue hour, glowing signs, gentle camera movement..." aria-label="Describe the video you want to create" />
            <div className="nova-prompt-bottom"><span>Describe the scene, mood, camera and motion.</span><Link href="/studio/video" className="nova-button nova-button-primary" onClick={() => { if (typeof window !== 'undefined') sessionStorage.setItem('nova_prompt_draft', prompt); }}>Continue to Video Studio <LuArrowUpRight size={15} /></Link></div>
          </div>
        </section>

        <section className="nova-section nova-recent-section">
          <div className="nova-section-heading"><div><span className="nova-kicker">YOUR WORKSPACE</span><h2>Recent creations</h2></div><Link href="/studio/video" className="nova-text-link">Open studio <LuArrowUpRight size={15} /></Link></div>
          <div className="nova-recent-grid">{recent.map((item) => <article className="nova-recent-card" key={item.title}><div className={`nova-recent-art ${item.tone}`}><span><LuFilm size={21} /></span><small>PREVIEW</small></div><div className="nova-recent-info"><div><h3>{item.title}</h3><p>{item.type}</p></div><span><LuClock3 size={13} /> {item.time}</span></div></article>)}</div>
        </section>

        <footer className="nova-dashboard-footer"><span><b>NOVA MOTION AI</b> · Imagine it. Generate it.</span><Link href="/studio/video">Go to Video Studio <LuArrowUpRight size={14} /></Link></footer>
      </div>
    </main>
  );
}
