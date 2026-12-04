import {templateLayout} from '../shared/template-layout.js';
const DB='nir60-photo-library';
let dbPromise;
function db(){
  if(!dbPromise) dbPromise=new Promise((resolve,reject)=>{
    const req=indexedDB.open(DB,1);
    req.onupgradeneeded=()=>req.result.createObjectStore('photos',{keyPath:'key'});
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
  }).catch(e=>{dbPromise=undefined;throw e});
  return dbPromise;
}
async function transaction(mode,fn){
  const database=await db();return new Promise((resolve,reject)=>{
    const tx=database.transaction('photos',mode),req=fn(tx.objectStore('photos'));
    tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
  });
}
export async function photoKey(data){const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(data));return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')}
export async function makePhoto(photo){
  if(typeof photo.name!=='string'||typeof photo.data!=='string'||!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(photo.data)||photo.data.length>1_600_100)throw Error('קובץ תמונה לא תקין.');
  return {key:await photoKey(photo.data),name:photo.name,data:photo.data,layout:templateLayout(photo.layout??{slots:1}),configured:photo.configured===true};
}
export const listPhotos=()=>transaction('readonly',s=>s.getAll());
export const savePhoto=photo=>transaction('readwrite',s=>s.put(photo));
export const deletePhoto=key=>transaction('readwrite',s=>s.delete(key));
