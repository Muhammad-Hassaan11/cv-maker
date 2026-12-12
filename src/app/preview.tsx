import {useState} from 'react';
import {Platform,ScrollView,View} from 'react-native';
import {router,useLocalSearchParams} from 'expo-router';
import {randomUUID} from 'expo-crypto';
import {Button,Dialog,Notice,Screen,Touch,Txt} from '@/components/ui';
import {Icon} from '@/components/icon';
import {useTheme} from '@/theme/use-theme';
import {CvHeader,StatusBadge,useCvDraft} from '@/cv/components';
import {CvDocument} from '@/cv/document';
import {sharePdf} from '@/cv/export';
import {statusOf} from '@/cv/model';
import {copyPhoto,deletePhoto,saveCvs} from '@/cv/storage';
import {fileName,renderCv,templateInfo} from '@/cv/templates';

// Ready to download: the exact document, its status, and Download / Share / Edit.
export default function CvPreview(){
 const {id}=useLocalSearchParams<{id:string}>(),{colors}=useTheme();
 const draft=useCvDraft(id),cv=draft.cv;
 const [width,setWidth]=useState(0),[zoom,setZoom]=useState(false),[ready,setReady]=useState<{pages:number;html:string}|null>(null),[busy,setBusy]=useState(''),[error,setError]=useState(''),[menu,setMenu]=useState(false),[remove,setRemove]=useState(false);
 if(!cv)return <Screen><CvHeader title="Ready to download"/>{draft.error?<Notice error>{draft.error}</Notice>:<Notice>Loading…</Notice>}</Screen>;
 const status=statusOf(cv),word=cv.kind==='cv'?'CV':'resume',web=Platform.OS==='web';
 async function exportPdf(kind:'download'|'share'){if(!ready||!cv)return;setBusy(kind);setError('');try{await sharePdf(ready.html,fileName(cv),`Share your ${word}`);}catch(e){setError(e instanceof Error?e.message:'The PDF could not be made.');}finally{setBusy('');}}
 // Saves and returns to the list of CVs, where a new one can be started.
 async function finish(){if(!cv)return;setBusy('save');setError('');await draft.flush();setBusy('');router.dismissTo({pathname:'/',params:{saved:cv.name.trim()||cv.title}});}
 async function duplicate(){if(!cv)return;setMenu(false);const copy={...cv,id:randomUUID(),title:`${cv.title} (copy)`,revision:0,updatedAt:Date.now()};try{await saveCvs([...draft.others().filter(x=>x.id!==cv.id),cv,copy]);await copyPhoto(cv.id,copy.id);router.replace({pathname:'/preview',params:{id:copy.id}});}catch{setError(`Could not duplicate this ${word}.`);}}
 async function discard(){if(!cv)return;try{await saveCvs(draft.others().filter(x=>x.id!==cv.id));await deletePhoto(cv.id);router.dismissTo('/');}catch{setError(`Could not delete this ${word}.`);}}
 const pages=ready?.pages??0;
 return <Screen footer={<View style={{gap:10}}>
   <StatusBadge tone={status.tone} text={status.text} onPress={status.tab?()=>router.push({pathname:'/builder',params:{id:cv.id,tab:status.tab}}):undefined}/>
   {cv.kind==='resume'&&pages>2&&<Txt variant="small" style={{textAlign:'center'}}>Resumes are usually 1–2 pages. You have {pages}.</Txt>}
   {web&&<Txt variant="small" style={{textAlign:'center'}}>The browser print window opens. Choose “Save as PDF”.</Txt>}
   {/* Download first and full width, then Share and Edit side by side. */}
   <Button title="Download PDF" busy={busy==='download'} disabled={status.tone==='missing'||!ready||!!busy} onPress={()=>void exportPdf('download')} icon={<Icon name="download" size={18} color={colors.onAccent}/>}/>
   <View style={{flexDirection:'row',gap:8}}>
    {!web&&<View style={{flex:1}}><Button title="Share" secondary busy={busy==='share'} disabled={status.tone==='missing'||!ready||!!busy} onPress={()=>void exportPdf('share')}/></View>}
    <View style={{flex:1}}><Button title="Edit" secondary onPress={()=>router.push({pathname:'/builder',params:{id:cv.id}})}/></View>
   </View>
   <Button title="Save and finish" secondary busy={busy==='save'} disabled={!!busy} onPress={()=>void finish()}/>
   {!!error&&<Notice error>{error}</Notice>}
  </View>}>
  <CvHeader title="Ready to download" right="More" onRight={()=>setMenu(true)}/>
  <View onLayout={e=>setWidth(e.nativeEvent.layout.width)} style={{gap:8,alignItems:'center'}}>
   {width>0&&<Touch label={zoom?'Zoom out':'Zoom in'} onPress={()=>setZoom(z=>!z)} style={{alignSelf:'flex-end',flexDirection:'row',alignItems:'center',gap:6,paddingHorizontal:10,borderWidth:1,borderColor:colors.border}}><Txt style={{fontSize:13}}>{zoom?'− Zoom out':'+ Zoom in'}</Txt></Touch>}
   {/* Zoom in shows the page 1.8× wider than the screen; scroll sideways to read it. */}
   {width>0&&<ScrollView key={zoom?'zoomed':'fit'} horizontal scrollEnabled={zoom} showsHorizontalScrollIndicator={zoom} style={{alignSelf:'stretch'}} contentContainerStyle={{flexGrow:1,justifyContent:'center'}}><CvDocument html={renderCv(cv,{photo:draft.photo}).html} width={zoom?Math.round(width*1.8):width} gap={14} onReady={setReady} label={`Your ${word} in the ${templateInfo(cv.design.template).name} template${pages?`, ${pages} page${pages>1?'s':''}`:''}`}/></ScrollView>}
   {!ready&&<Txt variant="small">Laying out your pages…</Txt>}
  </View>
  <Dialog visible={menu} title={cv.title} onClose={()=>setMenu(false)} actions={<View style={{gap:8}}>
   <Button title="Change look" secondary onPress={()=>{setMenu(false);router.push({pathname:'/style',params:{id:cv.id,return:'1'}});}}/>
   <Button title="Duplicate" secondary onPress={()=>void duplicate()}/>
   <Button title="Delete" danger onPress={()=>{setMenu(false);setRemove(true);}}/>
   <Button title="Close" secondary onPress={()=>setMenu(false)}/></View>}>{templateInfo(cv.design.template).name} · Version {cv.revision}</Dialog>
  <Dialog visible={remove} title={`Delete this ${word}?`} onClose={()=>setRemove(false)} actions={<View style={{gap:8}}><Button title="Delete" danger onPress={()=>void discard()}/><Button title="Cancel" secondary onPress={()=>setRemove(false)}/></View>}>This cannot be undone.</Dialog>
 </Screen>;
}
