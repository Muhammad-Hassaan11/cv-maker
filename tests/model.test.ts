import {test} from 'node:test';
import {strict as assert} from 'node:assert';
import {cvCompletion,datesWrong,emptyCv,entryDates,hiddenWithContent,parseCvs,readCv,sectionsFor,setKind,statusOf,visibleSections} from '../src/cv/model.ts';
test('CV completion is based on saved fields and missing requirements',()=>{const cv=emptyCv('one');assert.equal(cvCompletion(cv).percent,0);assert.deepEqual(cvCompletion(cv).missing,['Name','Email','Education']);cv.name='Sana Example';cv.email='sana@example.com';cv.education=[{id:'e',title:'BS Computer Science',subtitle:'University',dates:'2021–2025',location:'',bullets:[]}];assert.equal(cvCompletion(cv).ready,true);assert.equal(cvCompletion(cv).percent,43);});
test('resume and CV show their own sections, and switching never loses data',()=>{
 const r=emptyCv('r');assert.equal(r.kind,'resume');assert.deepEqual(r.design,{template:'classic',accent:'forest'});assert.equal(r.photo.on,false);
 assert.deepEqual(visibleSections(r),sectionsFor('resume'));
 assert.ok(!sectionsFor('resume').includes('certificates'));assert.ok(sectionsFor('cv').includes('references'));
 let cv=setKind(r,'cv');cv={...cv,certificates:[{id:'x',title:'AWS',subtitle:'',dates:'',location:'',bullets:[]}]};
 const back=setKind(cv,'resume');assert.equal(back.certificates.length,1);assert.deepEqual(hiddenWithContent(back),['certificates']);
 assert.ok(visibleSections({...back,extra:['certificates']}).includes('certificates'));
 assert.deepEqual(hiddenWithContent(setKind(back,'cv')),[]);
});
test('ready badge has three states',()=>{
 const cv=emptyCv('b');assert.deepEqual(statusOf(cv),{tone:'missing',text:'Add your name, your email and education to download',tab:'personal'});
 cv.name='Ayesha';cv.email='a@b.c';assert.deepEqual(statusOf(cv),{tone:'missing',text:'Add education to download',tab:'education'});
 cv.education=[{id:'e',title:'BS CS',subtitle:'',dates:'',location:'',bullets:[]}];assert.equal(statusOf(cv).tone,'better');
 cv.summary='Hello';assert.deepEqual(statusOf(cv),{tone:'ready',text:'Ready — all sections complete'});
});
test('dates read as month and year, with expected graduation and a check for end before start',()=>{
 const e={id:'e',title:'BS',subtitle:'',dates:'',location:'',bullets:[],start:{y:2022,m:9}};
 assert.equal(entryDates({...e,current:true},'education'),'Sep 2022 – Present');
 assert.equal(entryDates({...e,current:true,expected:{y:2026,m:6}},'education'),'Sep 2022 – Expected Jun 2026');
 assert.equal(entryDates({...e,current:true,expected:{y:2026,m:6}},'experience'),'Sep 2022 – Present');
 assert.equal(entryDates({...e,end:{y:2024,m:null}},'experience'),'Sep 2022 – 2024');
 assert.equal(entryDates(e,'certificates'),'Sep 2022');
 assert.equal(datesWrong({...e,end:{y:2021,m:1}}),true);assert.equal(datesWrong({...e,end:{y:2022,m:10}}),false);
 assert.equal(datesWrong({...e,current:true,expected:{y:2021,m:1}}),true);
});
test('references stay off until the user turns them on',()=>{
 const cv=emptyCv('r','cv');assert.ok(!visibleSections(cv).includes('references'));
 assert.ok(visibleSections({...cv,references:{...cv.references,on:true}}).includes('references'));
});
test('a saved CV is read back unchanged, and damaged data falls back to defaults',()=>{
 const cv=setKind({...emptyCv('a'),name:'Sana Example',photo:{on:true,updatedAt:5},design:{template:'horizon',accent:'navy'},education:[{id:'e',title:'BS',subtitle:'City University',dates:'',location:'',bullets:['Top of class'],start:{y:2022,m:9},end:null,current:true,expected:{y:2026,m:6},grade:'3.6'}]},'cv');
 assert.deepEqual(parseCvs(JSON.stringify([cv])),[cv]);
 assert.deepEqual(parseCvs(JSON.stringify([cv,{nope:1},null])).length,1);
 assert.deepEqual(parseCvs('not json'),[]);assert.deepEqual(parseCvs(null),[]);
 const bad=readCv({id:'b',order:['summary','nope'],design:{template:'nope',accent:'nope'},skills:'x',junk:true})!;
 assert.deepEqual(bad.design,{template:'classic',accent:'forest'});assert.deepEqual(bad.skills,[]);assert.equal(bad.order[0],'summary');assert.equal(bad.order.length,12);assert.equal('junk' in bad,false);
});
