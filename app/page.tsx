"use client";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, Search, GraduationCap, Clock3, Target, FileText, Scale, Landmark, Users, ShieldCheck, Languages, ChevronRight, X, ExternalLink } from "lucide-react";
import priorityData from "./priority-topics.json";
const subjects = [
 {code:"CP01",name:"Law of Contracts",short:"Contracts",units:5,icon:FileText,topics:["Introduction to contract","Offer and acceptance","Consideration","Capacity and free consent","Void agreements and performance"]},
 {code:"CP02",name:"Law of Torts",short:"Torts",units:5,icon:Scale,topics:["Nature and essentials of tort","General defences","Negligence","Vicarious liability","Remedies and consumer protection"]},
 {code:"CP03",name:"Constitutional Law – I",short:"Constitution I",units:5,icon:Landmark,topics:["Constitutional framework","Citizenship","Fundamental Rights","Right to Equality","Right to Freedom"]},
 {code:"CP04",name:"Family Law – I",short:"Family I",units:5,icon:Users,topics:["Sources of Hindu law","Marriage","Matrimonial remedies","Adoption and maintenance","Guardianship"]},
 {code:"CP05",name:"Law of Crimes – I",short:"Crimes I",units:5,icon:ShieldCheck,topics:["Basic principles of criminal liability","General explanations","General exceptions","Abetment and conspiracy","Offences against the human body"]},
 {code:"OP01",name:"Legal Language",short:"Legal Language",units:4,icon:Languages,topics:["Legal terminology","Legal maxims","Interpretation and construction","Legal drafting","Procedural language"]},
];
const priorityOrder = ["A+", "A", "B", "C", "D"] as const;
const priorityMeta: Record<string, {label:string; description:string}> = {
 "A+": {label:"Top priority",description:"Start here — the highest-priority topics in your dashboard"},
 "A": {label:"High priority",description:"Study after completing the A+ topics"},
 "B": {label:"Medium priority",description:"Next layer of preparation"},
 "C": {label:"Lower priority",description:"Cover after the higher-priority topics"},
 "D": {label:"Lowest priority",description:"Final supplementary revision"},
};
const allPriorityTopics = priorityData.topics as {id:string;subject:string;priority:string;title:string;status:string;notes:string}[];
type TopicProgress = "Not started" | "Studying" | "Learned" | "Revised";
const progressOptions:TopicProgress[]=["Not started","Studying","Learned","Revised"];
const progressStorageKey="mission-llb-topic-progress-v1";
const subjectKeys:Record<string,string>={CP01:"contracts",CP02:"torts",CP03:"constitution",CP04:"family",CP05:"crimes",OP01:"language"};
const officialSyllabusUrl="https://glckozhikode.ac.in/3-year-ll-b/";
const semesterOnePapersUrl="https://scholar.uoc.ac.in/bitstreams/d8039016-8488-4bd1-bdb3-7e1411d679c8/download";
const topicBookLinks:Record<string,{title:string;url:string;note:string}>={
 contracts:{title:"Browse Anil K. Nair catalogue",url:"https://lawbookshop.net/aparna-publications.html",note:"No exact Anil K. Nair Contracts title verified; browse the author's catalogue."},
 torts:{title:"Browse Anil K. Nair catalogue",url:"https://lawbookshop.net/aparna-publications.html",note:"No exact Anil K. Nair Torts title verified; browse the author's catalogue."},
 constitution:{title:"Browse Anil K. Nair catalogue",url:"https://lawbookshop.net/aparna-publications.html",note:"No exact Anil K. Nair Constitutional Law title verified; browse the author's catalogue."},
 family:{title:"Anil K. Nair — Family Law I",url:"https://lawbookshop.net/family-law-i-books-anil-k-nair.html",note:"Latest edition; contents include Hindu, Christian and Muslim family law."},
 crimes:{title:"Anil K. Nair — Bharatiya Nyaya Sanhita, 2023",url:"https://lawbookshop.net/bharatiya-nyaya-sanhita-2023-bns-indian-penal-code-books-anil-k-nair.html",note:"2025 edition; use current BNS provisions and check your prescribed syllabus."},
 language:{title:"Anil K. Nair — Drafting, Pleading and Conveyancing",url:"https://lawbookshop.net/drafting-pleading-conveyancing-books-anil-k-nair.html",note:"Supplementary drafting reference; not a dedicated Legal Language textbook."}
};
const caseSearch:Record<string,string>={CP01:"Indian Contract Act offer acceptance consideration capacity free consent breach contract",CP02:"law of torts negligence vicarious liability strict liability absolute liability",CP03:"Indian Constitution fundamental rights Article 12 Article 14 Article 19 Article 21",CP04:"Hindu law Muslim law marriage divorce maintenance guardianship adoption",CP05:"Indian criminal law general principles mens rea actus reus general exceptions",OP01:"legal language legal drafting interpretation of statutes judicial decisions"};

export default function Home(){
 const [query,setQuery]=useState(""); const [active,setActive]=useState("All subjects"); const [selected,setSelected]=useState<string|null>(null);
 const [topicProgress,setTopicProgress]=useState<Record<string,TopicProgress>>({});
 const [progressReady,setProgressReady]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem(progressStorageKey);if(saved)setTopicProgress(JSON.parse(saved));}catch(e){console.warn("Could not load saved topic progress",e);}setProgressReady(true);},[]);
 useEffect(()=>{if(progressReady){try{localStorage.setItem(progressStorageKey,JSON.stringify(topicProgress));}catch(e){console.warn("Could not save topic progress",e);}}},[topicProgress,progressReady]);
 const updateTopicProgress=(id:string,value:TopicProgress)=>setTopicProgress(previous=>({...previous,[id]:value}));
 const filtered=useMemo(()=>subjects.filter(s=>(s.name+" "+s.code+" "+s.topics.join(" ")).toLowerCase().includes(query.toLowerCase())&&(active==="All subjects"||s.code===active)),[query,active]);
 const current=subjects.find(s=>s.code===selected);
 const subjectKey=current?subjectKeys[current.code]:"";
 const currentTopics=current?allPriorityTopics.filter(t=>t.subject===subjectKey):[];
 const topicCount=currentTopics.length;
 const revisedCount=currentTopics.filter(t=>topicProgress[t.id]==="Revised").length;
 const startedCount=currentTopics.filter(t=>topicProgress[t.id]&&topicProgress[t.id]!=="Not started").length;
 const progressPercent=topicCount?Math.round((revisedCount/topicCount)*100):0;
 const indianKanoonUrl=current?"https://indiankanoon.org/search/?formInput="+encodeURIComponent(caseSearch[current.code]):"https://indiankanoon.org/";
 return <main><aside className="sidebar"><div className="brand"><div className="brandmark">M</div><div><b>MISSION LLB</b><span>STUDY • PRACTICE • EXCEL</span></div></div><div className="side-label">WORKSPACE</div><button className="nav active"><BookOpen size={17}/> Overview</button><button className="nav" onClick={()=>setActive("All subjects")}><GraduationCap size={17}/> All subjects</button><div className="side-label">FIRST SEMESTER</div>{subjects.map(s=><button key={s.code} className="nav" onClick={()=>setSelected(s.code)}><s.icon size={16}/>{s.short}<span className="nav-code">{s.code}</span></button>)}<div className="sidebar-bottom"><div className="mini-card"><Target size={18}/><b>Your semester goal</b><p>Build strong foundations. Revise consistently. Practice answer writing.</p></div><span className="muted tiny">CALICUT UNIVERSITY • 3-YEAR LL.B.</span></div></aside>
 <section className="main"><header><div className="mobile-brand">MISSION LLB</div><div className="crumb">Workspace <span>/</span> First Semester</div><div className="header-right"><span className="term">2026–27 • SEMESTER 1</span><div className="avatar">N</div></div></header>
 <div className="content"><div className="welcome"><div><div className="eyebrow">YOUR LAW SCHOOL COMPANION</div><h1>Learn the law.<br/><em>Think like a lawyer.</em></h1><p>A focused space for your first-semester LL.B. journey — notes, cases, previous questions and exam practice in one place.</p></div><div className="welcome-art"><div className="art-ring"></div><Scale size={76} strokeWidth={1}/><span>LEX • IUSTITIA • VERITAS</span></div></div>
 <div className="stats"><div className="stat"><div className="stat-icon"><BookOpen size={18}/></div><div><strong>06</strong><span>Core subjects</span></div></div><div className="stat"><div className="stat-icon"><FileText size={18}/></div><div><strong>01</strong><span>Study workspace</span></div></div><div className="stat"><div className="stat-icon"><Clock3 size={18}/></div><div><strong>15–30</strong><span>Min daily revision</span></div></div></div>
 <div className="section-head"><div><div className="eyebrow">THE CURRICULUM</div><h2>First semester subjects</h2><p>Choose a paper to explore its modules and learning resources.</p></div><span className="count">06 PAPERS</span></div>
 <div className="toolbar"><div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search subjects or topics…"/></div><div className="filters"><button className={active==="All subjects"?"filter chosen":"filter"} onClick={()=>setActive("All subjects")}>All subjects</button></div></div>
 <div className="subject-grid">{filtered.map((s,i)=><button className="subject-card" key={s.code} onClick={()=>setSelected(s.code)}><div className="card-top"><div className="subject-icon"><s.icon size={21}/></div><span>{s.code}</span></div><h3>{s.name}</h3><p>{s.topics.slice(0,2).join(" · ")}</p><div className="card-foot"><span>{s.units} learning units <span className="dot">•</span> Notes & practice</span><ChevronRight size={17}/></div></button>)}</div>
 <div className="bottom-note"><div className="note-icon"><GraduationCap size={20}/></div><div><b>Study with purpose</b><p>Each subject will grow into a complete study area with syllabus-aligned notes, landmark cases, PYQs, model answers and revision tests.</p></div></div>
 <footer>MISSION LLB <span>INDEPENDENT STUDY WORKSPACE</span><span>Built for focused learning.</span></footer></div></section>
 {current&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><section className="subject-modal priority-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X size={19}/></button><div className="eyebrow">{current.code} • FIRST SEMESTER</div><h2>{current.name}</h2><p className="modal-intro">Your priority-wise topic outline is arranged from A+ to D. Use the resource links below to open the published syllabus, the University of Calicut question-paper archive and relevant judgments.</p><div className="priority-summary"><span><b>{topicCount}</b> topics</span><span>{revisedCount} revised · {startedCount} started</span></div><div className="topic-progress-overview"><div className="topic-progress-label"><b>Subject progress</b><span>{progressPercent}% revised</span></div><div className="topic-progress-track"><span style={{width:progressPercent+"%"}}/></div><small>Choose a status beside each topic. Your progress is saved automatically in this browser.</small></div>{priorityOrder.map(priority=>{const items=allPriorityTopics.filter(t=>t.subject===subjectKey&&t.priority===priority);return items.length>0?<section className="priority-group" key={priority}><div className="priority-heading"><span className={"priority-badge priority-"+priority.replace("+","plus")}>{priority}</span><div><b>{priorityMeta[priority].label}</b><small>{priorityMeta[priority].description}</small></div><em>{items.length}</em></div><ol className="tracked-topic-list">{items.map(t=><li key={t.id}><span className="tracked-topic-title">{t.title}<a className="topic-book-link" href={topicBookLinks[subjectKey].url} target="_blank" rel="noreferrer" aria-label={"Open Anil K. Nair book reference for "+t.title}>{topicBookLinks[subjectKey].title} ↗</a></span><select aria-label={"Progress for "+t.title} value={topicProgress[t.id]||"Not started"} onChange={e=>updateTopicProgress(t.id,e.target.value as TopicProgress)}>{progressOptions.map(option=><option key={option} value={option}>{option}</option>)}</select></li>)}</ol></section>:null})}<div className="resource-grid"><a href={officialSyllabusUrl} target="_blank" rel="noreferrer"><FileText size={18}/><b>Study materials</b><span>Published course outline & suggested readings <ExternalLink size={12}/></span></a><a href={semesterOnePapersUrl} target="_blank" rel="noreferrer"><BookOpen size={18}/><b>Previous questions</b><span>University archive · Semester 1 PDF (2020–22) <ExternalLink size={12}/></span></a><a href={indianKanoonUrl} target="_blank" rel="noreferrer"><Scale size={18}/><b>Case law library</b><span>Search relevant judgments on Indian Kanoon <ExternalLink size={12}/></span></a></div><p className="disclaimer">Sources: Government Law College, Kozhikode syllabus page and CHMK Library, University of Calicut question-paper archive. The archive is labelled 2020–2022 and may follow an earlier scheme; match papers against your current college syllabus. Model answers and predicted questions are not official university material.</p></section></div>}
 </main>
}
