// m is 1–12, or null when only the year is known. Days are not used: CVs show month and year.
export type MonthYear={y:number;m:number|null};
export type CvLink={on:boolean;url:string};
// dates is free text: the contact of a reference, or the dates of a sample entry.
export type CvEntry={id:string;title:string;subtitle:string;dates:string;location:string;bullets:string[];
 start?:MonthYear|null;end?:MonthYear|null;current?:boolean;expected?:MonthYear|null;grade?:string;live?:CvLink;repo?:CvLink;link?:CvLink;tech?:string[]};
export type CvSection='personal'|'summary'|'education'|'experience'|'skills'|'projects'|'languages'|'certificates'|'awards'|'interests'|'references'|'custom';
export type CvKind='resume'|'cv';
export type TemplateId='classic'|'header-band'|'dark-sidebar'|'soft-sidebar'|'timeline'|'accent-minimal'|'section-bars'|'framed'|'horizon'|'ledger'|'almanac'|'harbour'|'marker'|'mosaic'|'brief'|'duet'|'letterhead'|'slant'|'rail'|'bento'|'pebble'|'terrace'|'wave'|'summit'|'facet'|'dusk'|'shelf'|'orbit'|'stride';
export type AccentId='forest'|'mint'|'gold'|'rust'|'navy';
export type LanguageLevel='native'|'fluent'|'good'|'basic';
export type CvLanguage={id:string;name:string;level:LanguageLevel};
export type Cv={id:string;title:string;kind:CvKind;design:{template:TemplateId;accent:AccentId};photo:{on:boolean;updatedAt:number|null};
 name:string;headline:string;email:string;phone:string;location:string;website:string;portfolioOn:boolean;linkedin:string;github:string;summary:string;
 education:CvEntry[];experience:CvEntry[];projects:CvEntry[];certificates:CvEntry[];awards:CvEntry[];skills:string[];languages:CvLanguage[];interests:string[];
 references:{on:boolean;onRequest:boolean;entries:CvEntry[]};custom:{id:string;title:string;body:string}[];
 // order holds every section; extra = sections the user chose to show although the kind hides them.
 order:CvSection[];extra:CvSection[];revision:number;updatedAt:number};
const sections:CvSection[]=['personal','summary','education','experience','projects','certificates','awards','skills','languages','interests','references','custom'];
const KIND_SECTIONS:Record<CvKind,CvSection[]>={resume:['personal','summary','experience','projects','education','skills','languages','custom'],cv:['personal','summary','education','experience','projects','certificates','awards','skills','languages','interests','references','custom']};
export const sectionsFor=(kind:CvKind)=>KIND_SECTIONS[kind];
export const LEVELS:Record<LanguageLevel,string>={native:'Native',fluent:'Fluent',good:'Good',basic:'Basic'};
const TEMPLATE_IDS:TemplateId[]=['classic','header-band','dark-sidebar','soft-sidebar','timeline','accent-minimal','section-bars','framed','horizon','ledger','almanac','harbour','marker','mosaic','brief','duet','letterhead','slant','rail','bento','pebble','terrace','wave','summit','facet','dusk','shelf','orbit','stride'],ACCENT_IDS:AccentId[]=['forest','mint','gold','rust','navy'];
// Section order for a kind: the kind's suggested order, then the remaining sections.
const orderFor=(kind:CvKind)=>[...KIND_SECTIONS[kind],...sections.filter(s=>!KIND_SECTIONS[kind].includes(s))];
export function emptyCv(id:string,kind:CvKind='resume'):Cv{return {id,title:kind==='cv'?'Untitled CV':'Untitled resume',kind,design:{template:'classic',accent:'forest'},photo:{on:false,updatedAt:null},name:'',headline:'',email:'',phone:'',location:'',website:'',portfolioOn:false,linkedin:'',github:'',summary:'',education:[],experience:[],projects:[],certificates:[],awards:[],skills:[],languages:[],interests:[],references:{on:false,onRequest:true,entries:[]},custom:[],order:orderFor(kind),extra:[],revision:0,updatedAt:Date.now()};}
// Sections drawn in the document, in order.
// References are drawn only when the user turns them on (off by default).
export const visibleSections=(cv:Cv)=>cv.order.filter(s=>(KIND_SECTIONS[cv.kind].includes(s)||cv.extra.includes(s))&&(s!=='references'||cv.references.on));
function hasContent(cv:Cv,section:CvSection){switch(section){case 'personal':return !!(cv.name||cv.email);case 'summary':return !!cv.summary.trim();case 'skills':case 'interests':return cv[section].length>0;case 'languages':return cv.languages.length>0;case 'references':return cv.references.on&&cv.references.entries.length>0;case 'custom':return cv.custom.length>0;default:return cv[section].length>0;}}
// Sections with content that the current kind hides.
export const hiddenWithContent=(cv:Cv)=>cv.order.filter(s=>!visibleSections(cv).includes(s)&&hasContent(cv,s));
export function setKind(cv:Cv,kind:CvKind):Cv{return {...cv,kind};}
export function cvCompletion(cv:Cv){const checks=[!!cv.name.trim(),!!cv.email.trim(),!!cv.headline.trim(),!!cv.summary.trim(),cv.education.some(x=>!!x.title.trim()),cv.experience.some(x=>!!x.title.trim())||cv.projects.some(x=>!!x.title.trim()),cv.skills.length>0];return {percent:Math.round(checks.filter(Boolean).length/checks.length*100),ready:checks[0]&&checks[1]&&checks[4],missing:[!checks[0]&&'Name',!checks[1]&&'Email',!checks[4]&&'Education'].filter(Boolean) as string[]};}
// Ready to download badge.
export function statusOf(cv:Cv):{tone:'ready'|'better'|'missing';text:string;tab?:'personal'|'education'}{const c=cvCompletion(cv);if(!c.ready){const words=c.missing.map(m=>m==='Name'?'your name':m==='Email'?'your email':'education');return {tone:'missing',text:`Add ${words.length>1?words.slice(0,-1).join(', ')+' and '+words.at(-1):words[0]} to download`,tab:c.missing.includes('Education')&&c.missing.length===1?'education':'personal'};}if(!cv.summary.trim())return {tone:'better',text:'Ready — add a summary to make it stronger'};return {tone:'ready',text:'Ready — all sections complete'};}
const str=(v:unknown)=>typeof v==='string'?v:'';
const strings=(v:unknown)=>Array.isArray(v)?v.filter((s):s is string=>typeof s==='string'):[];
const list=<T>(v:unknown,read:(x:Record<string,unknown>)=>T|null)=>Array.isArray(v)?v.flatMap(x=>{const r=x&&typeof x==='object'?read(x as Record<string,unknown>):null;return r?[r]:[];}):[];
export const MONTH_NAMES=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const my=(v:unknown):MonthYear|null=>{if(!v||typeof v!=='object')return null;const o=v as Record<string,unknown>;return typeof o.y==='number'&&o.y>1900&&o.y<2200?{y:o.y,m:typeof o.m==='number'&&o.m>=1&&o.m<=12?o.m:null}:null;};
const link=(v:unknown):CvLink|undefined=>{if(!v||typeof v!=='object')return undefined;const o=v as Record<string,unknown>;return {on:o.on===true,url:str(o.url)};};
const fmtMonthYear=(v:MonthYear)=>v.m?`${MONTH_NAMES[v.m-1]} ${v.y}`:String(v.y);
const before=(a:MonthYear,b:MonthYear)=>a.y*13+(a.m??0)<b.y*13+(b.m??0);
// Text for an entry's dates. Education still in progress can show an expected end.
export function entryDates(e:CvEntry,section:CvSection){
 if(!e.start)return e.dates.trim();
 if(section==='certificates'||section==='awards'||section==='projects')return fmtMonthYear(e.start);
 const end=e.current?(section==='education'&&e.expected?`Expected ${fmtMonthYear(e.expected)}`:'Present'):e.end?fmtMonthYear(e.end):'';
 return end?`${fmtMonthYear(e.start)} – ${end}`:fmtMonthYear(e.start);
}
// An end date before the start date is a mistake the editor points out.
export const datesWrong=(e:CvEntry)=>!!e.start&&(!e.current&&!!e.end&&before(e.end,e.start)||!!e.current&&!!e.expected&&before(e.expected,e.start));
const entry=(x:Record<string,unknown>):CvEntry|null=>{if(typeof x.id!=='string')return null;
 const base:CvEntry={id:x.id,title:str(x.title),subtitle:str(x.subtitle),dates:str(x.dates),location:str(x.location),bullets:strings(x.bullets)};
 const start=my(x.start);
 if(start)Object.assign(base,{start,end:my(x.end),current:x.current===true,expected:my(x.expected)});
 if(typeof x.grade==='string')base.grade=x.grade;
 for(const k of ['live','repo','link'] as const){const l=link(x[k]);if(l)base[k]=l;}
 if(Array.isArray(x.tech))base.tech=strings(x.tech);
 return base;};
// Reads a saved CV: checks every field and fills defaults.
export function readCv(raw:unknown):Cv|null{
 if(!raw||typeof raw!=='object')return null;const x=raw as Record<string,unknown>;if(typeof x.id!=='string'||!Array.isArray(x.order))return null;
 const kind:CvKind=x.kind==='cv'?'cv':'resume',base=emptyCv(x.id,kind);
 const d=(x.design??{}) as Record<string,unknown>,p=(x.photo??{}) as Record<string,unknown>,r=(x.references??{}) as Record<string,unknown>;
 const template=TEMPLATE_IDS.includes(d.template as TemplateId)?d.template as TemplateId:'classic';
 const accent=ACCENT_IDS.includes(d.accent as AccentId)?d.accent as AccentId:'forest';
 const known=(x.order as unknown[]).filter((s):s is CvSection=>sections.includes(s as CvSection));const order=[...new Set(known)];for(const s of orderFor(kind))if(!order.includes(s))order.push(s);
 return {...base,title:str(x.title)||base.title,design:{template,accent},photo:{on:p.on===true,updatedAt:typeof p.updatedAt==='number'?p.updatedAt:null},
  name:str(x.name),headline:str(x.headline),email:str(x.email),phone:str(x.phone),location:str(x.location),website:str(x.website),portfolioOn:x.portfolioOn===true,linkedin:str(x.linkedin),github:str(x.github),summary:str(x.summary),
  education:list(x.education,entry),experience:list(x.experience,entry),projects:list(x.projects,entry),certificates:list(x.certificates,entry),awards:list(x.awards,entry),
  skills:strings(x.skills),interests:strings(x.interests),
  languages:list(x.languages,y=>typeof y.id==='string'&&typeof y.name==='string'?{id:y.id,name:y.name,level:(['native','fluent','good','basic'].includes(y.level as string)?y.level:'good') as LanguageLevel}:null),
  references:{on:r.on===true,onRequest:r.onRequest!==false,entries:list(r.entries,entry)},custom:list(x.custom,y=>typeof y.id==='string'?{id:y.id,title:str(y.title),body:str(y.body)}:null),
  order,extra:Array.isArray(x.extra)?(x.extra as unknown[]).filter((s):s is CvSection=>sections.includes(s as CvSection)):[],revision:typeof x.revision==='number'?x.revision:0,updatedAt:typeof x.updatedAt==='number'?x.updatedAt:Date.now()};
}
export function parseCvs(raw:string|null):Cv[]{try{const rows=JSON.parse(raw??'null') as unknown[];if(Array.isArray(rows))return rows.flatMap(x=>{const cv=readCv(x);return cv?[cv]:[];});}catch{}return [];}
