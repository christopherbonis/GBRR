(function(){
if(!window.L||!window.CATALOGUE)return;
const $=id=>document.getElementById(id),A=window.CATALOGUE;
// Approximate town-centre coordinates [lat, lng]
const TOWNS={Brookline:[42.3318,-71.1212],Wellesley:[42.2968,-71.2925],Weston:[42.3668,-71.3029],Newton:[42.3370,-71.2092],Middleborough:[41.8932,-70.9111],Sherborn:[42.2384,-71.3695],Waltham:[42.3765,-71.2356],Arlington:[42.4154,-71.1565],Natick:[42.2834,-71.3495],Needham:[42.2809,-71.2377]};
const ESRI='https://server.arcgisonline.com/ArcGIS/rest/services/';
const STY={
 street:[{u:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',o:{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}}],
 dark:[{u:ESRI+'Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',o:{maxNativeZoom:16,maxZoom:19,attribution:'Tiles &copy; Esri, HERE, Garmin, OpenStreetMap contributors'}},{u:ESRI+'Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',o:{maxNativeZoom:16,maxZoom:19}}],
 sat:[{u:ESRI+'World_Imagery/MapServer/tile/{z}/{y}/{x}',o:{maxZoom:19,attribution:'Imagery &copy; Esri, Maxar, Earthstar Geographics'}},{u:ESRI+'Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',o:{maxNativeZoom:16,maxZoom:19}}]};
const byTown={};
A.forEach((a,i)=>{const t=(a.f||'').split(',')[0].replace(/\s*\(.*$/,'').trim();if(!TOWNS[t]){console.warn('No map coordinates for town:',t);return}(byTown[t]=byTown[t]||[]).push(a)});
let map=null,layer=null,pins=[];
function popup(t,list){
 const d=document.createElement('div');d.innerHTML='<div class="mt"></div>';d.firstChild.textContent=t+', Massachusetts';
 list.forEach(a=>{const r=document.createElement('div');r.className='mi';
  const src=(a.photos&&a.photos[0]&&a.photos[0].src)||(a.flat&&a.flat[0]&&a.flat[0].src);
  if(src){const im=new Image();im.src=src;im.alt='';r.appendChild(im)}
  const s=document.createElement('span');s.textContent=a.n;const sm=document.createElement('small');sm.textContent=(a.f.split('·')[1]||'').trim();s.appendChild(sm);r.appendChild(s);
  r.onclick=()=>openFromMap(a);d.appendChild(r)});
 return d}
function build(){
 map=L.map('map',{zoomControl:false,minZoom:7,maxBounds:[[40.9,-74.0],[43.2,-69.4]],maxBoundsViscosity:.8,attributionControl:true});
 L.control.zoom({position:'bottomright'}).addTo(map);setStyle('street');
 const all=[];
 Object.keys(byTown).forEach(t=>{const list=byTown[t],c=TOWNS[t];all.push(c);
  const ic=L.divIcon({className:'',html:'<div class="rp"><i></i><b>'+list.length+'</b></div>',iconSize:[34,44],iconAnchor:[17,40],popupAnchor:[0,-38]});
  L.marker(c,{icon:ic,title:t+' ('+list.length+')',riseOnHover:true}).addTo(map).bindPopup(()=>popup(t,list),{closeButton:true,maxWidth:300,autoPanPaddingTopLeft:[30,100],autoPanPaddingBottomRight:[30,60]})});
 map._all=all}
function setStyle(k){if(layer)layer.forEach(l=>map.removeLayer(l));layer=STY[k].map(s=>L.tileLayer(s.u,s.o).addTo(map));document.querySelectorAll('#mapSty button').forEach(b=>b.classList.toggle('on',b.dataset.s===k))}
function fit(){map.invalidateSize();map.fitBounds(map._all,{padding:[90,90],maxZoom:11})}
function showMap(force){if(!force&&(window.GBRR.busy||window.GBRR.mode!=='main'))return;if(!map)build();$('mapV').classList.add('on');$('mapBtn').classList.add('off');setTimeout(fit,30)}
function hideMap(){$('mapV').classList.remove('on');$('mapBtn').classList.remove('off');if(map)map.closePopup()}
function openFromMap(a){
 if(window.GBRR.busy)return;
 hideMap();
 setTimeout(()=>{window.GBRR.back=()=>showMap(true);window.GBRR.open(a)},350)}
$('mapBtn').onclick=()=>showMap();$('mapBack').onclick=hideMap;
document.querySelectorAll('#mapSty button').forEach(b=>b.onclick=()=>setStyle(b.dataset.s));
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('mapV').classList.contains('on'))hideMap()});
// hide the Map button while inspecting a relic
new MutationObserver(()=>{const on=$('panel').classList.contains('on')||$('mapV').classList.contains('on');$('mapBtn').classList.toggle('off',on)}).observe($('panel'),{attributes:true,attributeFilter:['class']});
})();
