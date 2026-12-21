const LS=new THREE.PointLight(0xffe2b8,0,70,1.5);scene.add(LS);
const LMC={};function getLM(id){const a=LMC[id]||(LMC[id]=[]);let o=a.find(x=>x.userData.free);if(!o){o=LM[id]();o.userData.lit=id=='basil'||id=='bolshoi'||id==='pushkin'||id==='mayak'||id==='station'||id==='turandot';a.push(o);o.traverse(m=>{if(m.isMesh)m.castShadow=id==='matry'&&m.parent===o})}o.userData.placeId=id;o.userData.free=false;return o}
/* Маршрут (художественно сжатый, порядок районов соответствует реальной географии центра). lm: [номер сегмента в районе, модель, x (знак = сторона), необязательный масштаб] */
