(()=>{
if(new URLSearchParams(location.search).get('lang')!=='en')return;
document.documentElement.lang='en';
const dict={
'Entrada':'Entry','Cama':'Bed','Cocina':'Kitchen','Baño':'Bathroom','Escritorio':'Desk','Clóset':'Closet','General':'Overview',
'Modo juego':'Game mode','Maqueta y fotos':'Model and photos','Pantalla completa':'Full screen','Cómo recorrer el estudio':'How to explore the studio','Mirar':'Look around','Caminar':'Move','Teclado':'Keyboard','Ir a una zona':'Choose a room area',
'Arrastra para mirar':'Drag to look around','Clic en el piso para caminar':'Click the floor to move',
'Desliza para mirar y usa el círculo para caminar':'Swipe to look around. Use the joystick to move.',
'Arrastra la imagen en cualquier dirección.':'Drag the view in any direction.',
'Haz clic en el piso, gira la rueda del mouse o usa el círculo inferior izquierdo.':'Click the floor, scroll or use the lower left joystick.',
'W y S para avanzar y retroceder. A y D para moverte a los lados. Gira con ← y →.':'Move forward and back with W and S. Step sideways with A and D. Turn with ← and →.',
'Actívalo para mirar moviendo el mouse sin hacer clic. Pulsa Esc para recuperar el cursor.':'Turn this on to look around without clicking. Press Esc to release the pointer.',
'Elige su nombre o toca el mapa. Pulsa R para repetir la entrada.':'Select a label or tap the map. Press R to enter again.',
'Recreación 3D a escala aproximada. El ancho del colchón es de 1,40 m. La altura del techo y el paso junto a la cocina están por confirmar.':'Approximate 3D model. The mattress is 1.40 m wide. Ceiling height and the kitchen walkway are still to be measured.',
'Volver al recorrido':'Back to the tour','Preparando el recorrido…':'Loading the tour…','Elige otro punto del piso':'Choose another spot on the floor',
'Plano':'Floor plan','Maqueta':'Model','Maqueta 3D':'3D model','Vista general':'Overview','Fotografías del estudio':'Studio photos','Cama doble':'Double bed','Espacio de trabajo':'Workspace','Vista hacia la entrada':'Looking towards the door',
'El tapete verde marca el paso entre la base redonda de la cama y el mesón de la cocina.':'The green mat marks the walkway between the round bed base and the kitchen counter.',
'El lavaplatos está junto a la entrada. La nevera queda debajo de la estufa de dos puestos.':'The sink is by the door. The fridge sits below the two-burner stove.',
'El escritorio está frente a los pies de la cama. A su izquierda se ve el clóset, junto al acceso al baño.':'The desk faces the foot of the bed. The closet is to its left next to the bathroom.',
'El lavamanos y el sanitario preceden a la ducha con cortina blanca y grifería negra.':'The basin and toilet are on the way to the shower with its white curtain and black fittings.',
'El colchón de 1,40 m de ancho descansa sobre una base circular de madera.':'The 1.40 m wide mattress sits on a round wooden base.',
'Desde el escritorio se ven la puerta de acceso y la cocina, a la derecha de la cama en esta foto.':'From the desk you can see the door and the kitchen, to the right of the bed in this picture.',
'Elige una zona para ver su foto. Arrastra la maqueta para girarla.':'Choose a spot to see its photo. Drag the model to rotate it.',
'El croquis y las fotos sirven de referencia para la distribución.':'The sketch and photos show the approximate layout.',
'Vista fija. Para girar el modelo se necesita un navegador con WebGL 2.':'Static view. Rotating the model requires WebGL 2.',
'Distribución orientativa. La separación entre la base de la cama y la cocina está pendiente de medición.':'Approximate layout. The distance between the bed base and kitchen still needs to be measured.',
'Ancho confirmado del colchón · 1,40 m':'Confirmed mattress width · 1.40 m','Foto anterior':'Previous photo','Siguiente foto':'Next photo'};
function translate(node){
 if(node.nodeType===3){const str=node.data.trim();if(str.length>300)return;let en=dict[str]||(str.startsWith('Foto ')?str.replace('Foto ','Photo '):null);if(en)node.data=node.data.replace(str,en);return}
 if(node.nodeType!==1||['SCRIPT','STYLE','SVG','CANVAS'].includes(node.tagName))return;
 for(let a of ['aria-label','title','alt'])if(dict[node.getAttribute(a)])node.setAttribute(a,dict[node.getAttribute(a)]);
 for(const item of node.childNodes)translate(item)
}
translate(document.body);new MutationObserver(changes=>{for(const change of changes)for(const item of change.addedNodes)translate(item)}).observe(document.body,{childList:true,subtree:true})
})();
