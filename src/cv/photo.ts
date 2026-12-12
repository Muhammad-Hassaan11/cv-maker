import {Platform} from 'react-native';
import * as Picker from 'expo-image-picker';
import {ImageManipulator,SaveFormat} from 'expo-image-manipulator';
// CV photos: square, 480 × 480, JPEG, kept as a data URI on the device only.
const SIZE=480,MAX_BYTES=120*1024;
async function toDataUri(uri:string){
 for(const quality of [0.82,0.65,0.5]){const context=ImageManipulator.manipulate(uri);context.resize({width:SIZE,height:SIZE});const image=await context.renderAsync();const out=await image.saveAsync({format:SaveFormat.JPEG,compress:quality,base64:true});
  if(out.base64&&out.base64.length*3/4<=MAX_BYTES)return `data:image/jpeg;base64,${out.base64}`;}
 throw new Error('This photo is too large. Choose a smaller one.');
}
export async function pickCvPhoto(camera:boolean){
 if(camera&&!(await Picker.requestCameraPermissionsAsync()).granted)throw new Error('Allow camera access in Settings, or choose a photo.');
 const result=await (camera?Picker.launchCameraAsync:Picker.launchImageLibraryAsync)({mediaTypes:['images'],quality:1,allowsEditing:true,aspect:[1,1]});
 if(result.canceled)return null;
 const asset=result.assets[0],side=Math.min(asset.width,asset.height);
 // The web picker ignores the crop, so cut the centre square before resizing.
 if(Platform.OS==='web'&&asset.width!==asset.height){const context=ImageManipulator.manipulate(asset.uri);context.crop({originX:(asset.width-side)/2,originY:(asset.height-side)/2,width:side,height:side});const cropped=await (await context.renderAsync()).saveAsync({format:SaveFormat.JPEG,compress:0.95});return toDataUri(cropped.uri);}
 return toDataUri(asset.uri);
}
