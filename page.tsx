"use client"
import {useEffect,useState,useRef} from 'react'
type Wish={id:string,name:string,body:string,photo:number,hearts:number}
export default function Page(){
const [rows,set]=useState<Wish[]>([]),[busy,B]=useState(false),[msg,M]=useState(''),[err,E]=useState(''),[liked,L]=useState<string[]>([]),d=useRef<HTMLDialogElement>(null)
async function refresh(){try{const r=await fetch('/api/wall');if(!r.ok)throw Error();set(await r.json());M('')}catch{M('Chưa tải được lời ước. Đang kết nối lại…')}}
useEffect(()=>{L(JSON.parse(localStorage.likes27||'[]'));refresh();const t=setInterval(refresh,7000);return()=>clearInterval(t)},[])
async function post(data:FormData){const r=await fetch('/api/wall',{method:'POST',headers:{'x-wall':'2027'},body:data});if(!r.ok)throw Error();await refresh()}
return <><header role="img" aria-label="Xanh Việt Nam • Year End Party 2026 • Chân Trời Mới"/>
<main><section><small>✦　 XANH VIỆT NAM　 /　 2027　 ✦</small>
<h1>Gửi ước mơ tới <i>chân trời mới</i></h1>
<p>Năm 2027, bạn mong điều gì cho mình và những người bạn đồng hành?</p>
<button onClick={()=>{E('');d.current?.showModal()}}>✧　Viết lời ước</button></section>
<nav><b>Trời sao điều ước</b><span>{rows.length} lời ước</span></nav>
{msg}
<div className="grid">{rows.map(w=><article key={w.id}>{!!w.photo&&<img alt={'Ảnh từ '+w.name} src={'/api/wall?photo='+w.id} loading="lazy"/>}<p>{w.body}</p><footer>{w.name}<button disabled={liked.includes(w.id)} onClick={async()=>{const data=new FormData();data.set('like',w.id);try{await post(data);const a=[...liked,w.id];L(a);localStorage.likes27=JSON.stringify(a)}catch{M('Chưa gửi được tim. Thử lại nhé!')}}}>{liked.includes(w.id)?'♥':'♡'} {w.hearts}</button></footer></article>)}</div>
{!rows.length&&!msg&&<aside>✧　Hãy thắp sáng ngôi sao đầu tiên bằng lời ước của bạn!</aside>}
</main>
<dialog ref={d}><form onSubmit={async e=>{e.preventDefault();const f=e.currentTarget,data=new FormData(f);B(true);E('');try{
const file=data.get('image')
if(file instanceof File&&file.size){
const im=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1200/Math.max(im.width,im.height));c.width=im.width*s;c.height=im.height*s;c.getContext('2d')!.drawImage(im,0,0,c.width,c.height);im.close()
data.set('image',await new Promise<Blob>((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(),'image/jpeg',.78)),'wish.jpg')}
await post(data);f.reset();d.current?.close();document.querySelector('nav')?.scrollIntoView({behavior:'smooth'})
}catch{E('Chưa gửi được. Kiểm tra kết nối hoặc thử ảnh JPG nhỏ hơn nhé.')}finally{B(false)}}}>
<button type="button" disabled={busy} className="close" onClick={()=>d.current?.close()}>×</button><h2>Lời ước năm 2027</h2>
<label>Tên của bạn<input name="name" maxLength={45} placeholder="Để trống nếu muốn ẩn danh"/></label>
<label>Lời nhắn<textarea name="body" required maxLength={500} rows={5} placeholder="Năm 2027, mình mong…"/></label>
<label>Thêm ảnh (nếu có)<input type="file" name="image" accept="image/jpeg,image/png,image/webp"/></label>
<p>{err||'Tên, lời nhắn và ảnh sẽ hiển thị công khai ngay khi gửi. Chỉ chia sẻ ảnh bạn được phép đăng nhé.'}</p>
<button disabled={busy}>{busy?'Đang gửi…':'Gửi lời ước ✦'}</button></form></dialog></>}
