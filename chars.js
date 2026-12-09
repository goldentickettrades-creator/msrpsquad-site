/* MSRP Squad: original fan-style SVG renditions (hand-drawn in code, not official art). */
(function(){
"use strict";
var K="#1b1730"; // outline ink
function eye(cx,cy,r,pr,fill){return '<g class="eye"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff" stroke="'+K+'" stroke-width="2"/><circle class="pp" cx="'+cx+'" cy="'+cy+'" r="'+pr+'" fill="'+(fill||K)+'"/></g>';}
var C={};
/* ---------------- Pokémon-style ---------------- */
C.pikachu='<svg viewBox="0 0 200 200" aria-hidden="true"><g stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
'<path class="tail" d="M146 150 L168 128 L156 124 L182 84 L166 80 L192 36 L206 70 L190 74 L204 112 L184 116 L172 160Z" fill="#FFD83B"/><path d="M146 150 L160 140 L170 156 L158 166Z" fill="#8a5a2b"/>'+
'<ellipse cx="100" cy="142" rx="46" ry="48" fill="#FFD83B"/><ellipse cx="100" cy="152" rx="26" ry="30" fill="#FFE97A" stroke="none"/>'+
'<ellipse cx="62" cy="178" rx="18" ry="9" fill="#FFD83B"/><ellipse cx="138" cy="178" rx="18" ry="9" fill="#FFD83B"/>'+
'<ellipse cx="58" cy="136" rx="9" ry="14" transform="rotate(20 58 136)" fill="#FFD83B"/><ellipse cx="142" cy="136" rx="9" ry="14" transform="rotate(-20 142 136)" fill="#FFD83B"/>'+
'<path class="ear" d="M58 66 L26 8 L82 38Z" fill="#FFD83B"/><path d="M26 8 L35 26 L48 20 L40 8Z" fill="'+K+'"/>'+
'<path class="ear" d="M142 66 L174 8 L118 38Z" fill="#FFD83B"/><path d="M174 8 L165 26 L152 20 L160 8Z" fill="'+K+'"/>'+
'<ellipse cx="100" cy="92" rx="60" ry="48" fill="#FFD83B"/></g>'+
'<circle cx="58" cy="108" r="12" fill="#E8423A" stroke="'+K+'" stroke-width="2"/><circle cx="142" cy="108" r="12" fill="#E8423A" stroke="'+K+'" stroke-width="2"/>'+
'<g class="eye"><circle cx="76" cy="88" r="9" fill="'+K+'"/><circle class="pp" cx="76" cy="88" r="9" fill="'+K+'"/><circle cx="73" cy="85" r="3" fill="#fff"/></g>'+
'<g class="eye"><circle cx="124" cy="88" r="9" fill="'+K+'"/><circle class="pp" cx="124" cy="88" r="9" fill="'+K+'"/><circle cx="121" cy="85" r="3" fill="#fff"/></g>'+
'<path d="M97 100 L103 100 L100 104Z" fill="'+K+'"/><path d="M84 108 Q92 118 100 108 Q108 118 116 108" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/></svg>';
C.charmander='<svg viewBox="0 0 140 170" aria-hidden="true"><g stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
'<path d="M104 140 Q136 140 128 112 Q124 100 134 94" fill="none" stroke="#F5883B" stroke-width="12"/><path d="M104 140 Q136 140 128 112 Q124 100 134 94" fill="none" stroke="'+K+'" stroke-width="3" opacity=".0"/>'+
'<g class="flame"><path d="M134 96 Q116 78 130 58 Q132 70 142 66 Q150 82 134 96Z" fill="#FFB52E"/><path d="M134 94 Q126 84 134 74 Q142 84 134 94Z" fill="#FFE27A" stroke="none"/></g>'+
'<ellipse cx="70" cy="128" rx="32" ry="34" fill="#F5883B"/><ellipse cx="70" cy="136" rx="19" ry="24" fill="#F7D79B" stroke="none"/>'+
'<ellipse cx="50" cy="160" rx="14" ry="7" fill="#F5883B"/><ellipse cx="90" cy="160" rx="14" ry="7" fill="#F5883B"/>'+
'<ellipse cx="38" cy="124" rx="7" ry="11" fill="#F5883B"/><ellipse cx="102" cy="124" rx="7" ry="11" fill="#F5883B"/>'+
'<ellipse cx="70" cy="70" rx="42" ry="38" fill="#F5883B"/></g>'+eye(54,70,10,5)+eye(86,70,10,5)+
'<path d="M60 88 Q70 96 80 88" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/></svg>';
C.squirtle='<svg viewBox="0 0 140 170" aria-hidden="true"><g stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
'<path d="M100 146 Q134 150 128 122 Q122 108 108 118" fill="none" stroke="#7EC8E3" stroke-width="11"/>'+
'<ellipse cx="70" cy="128" rx="34" ry="34" fill="#C8873F"/><ellipse cx="70" cy="132" rx="24" ry="26" fill="#F4D58D"/><path d="M70 106 V158 M52 118 H88 M50 138 H90" stroke="#C8873F" stroke-width="2.4" fill="none"/>'+
'<ellipse cx="48" cy="161" rx="14" ry="7" fill="#7EC8E3"/><ellipse cx="92" cy="161" rx="14" ry="7" fill="#7EC8E3"/>'+
'<ellipse cx="36" cy="122" rx="7" ry="11" fill="#7EC8E3"/><ellipse cx="104" cy="122" rx="7" ry="11" fill="#7EC8E3"/>'+
'<ellipse cx="70" cy="70" rx="42" ry="38" fill="#7EC8E3"/></g>'+eye(54,68,10,5,"#7a3b1c")+eye(86,68,10,5,"#7a3b1c")+
'<path d="M56 88 Q70 100 84 88" fill="#fff" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/></svg>';
C.bulbasaur='<svg viewBox="0 0 140 170" aria-hidden="true"><g stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
'<ellipse cx="70" cy="132" rx="38" ry="30" fill="#5FBFA6"/><circle cx="52" cy="128" r="6" fill="#3d9a85" stroke="none"/><circle cx="88" cy="140" r="5" fill="#3d9a85" stroke="none"/>'+
'<path d="M44 108 Q70 62 96 108Z" fill="#3E9E5A"/><path d="M70 62 Q62 40 70 30 Q78 40 70 62Z" fill="#6CCB74"/>'+
'<ellipse cx="40" cy="160" rx="14" ry="7" fill="#5FBFA6"/><ellipse cx="100" cy="160" rx="14" ry="7" fill="#5FBFA6"/>'+
'<path d="M36 74 L24 54 L50 62Z" fill="#5FBFA6"/><path d="M104 74 L116 54 L90 62Z" fill="#5FBFA6"/>'+
'<ellipse cx="70" cy="84" rx="44" ry="34" fill="#5FBFA6"/></g>'+
'<path d="M42 74 L56 70 L54 84 L44 84Z" fill="#b3302f" opacity="0"/>'+eye(52,82,10,5,"#C0392B")+eye(88,82,10,5,"#C0392B")+
'<path d="M62 98 Q70 104 78 98" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/></svg>';
C.eevee='<svg viewBox="0 0 140 170" aria-hidden="true"><g stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
'<path d="M100 138 Q140 130 130 100 Q126 126 100 126Z" fill="#fff4d8"/><path d="M100 140 Q134 150 128 112 Q126 134 98 130Z" fill="#B97A3F"/>'+
'<ellipse cx="70" cy="132" rx="32" ry="30" fill="#B97A3F"/><ellipse cx="46" cy="160" rx="13" ry="7" fill="#B97A3F"/><ellipse cx="94" cy="160" rx="13" ry="7" fill="#B97A3F"/>'+
'<path d="M40 70 L26 14 L66 44Z" fill="#B97A3F"/><path d="M100 70 L114 14 L74 44Z" fill="#B97A3F"/>'+
'<ellipse cx="70" cy="78" rx="44" ry="36" fill="#B97A3F"/>'+
'<path d="M42 104 L54 116 L62 104 L70 120 L78 104 L86 116 L98 104 Q70 128 42 104Z" fill="#fff4d8"/></g>'+eye(54,76,9,5)+eye(86,76,9,5)+
'<ellipse cx="70" cy="88" rx="4" ry="3" fill="'+K+'"/><path d="M62 94 Q70 102 78 94" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/></svg>';
C.psyduck='<svg viewBox="0 0 140 170" aria-hidden="true"><g stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
'<path d="M70 20 Q60 6 66 2 M76 22 Q80 6 88 6" fill="none"/>'+
'<ellipse cx="70" cy="128" rx="34" ry="34" fill="#F5D342"/><ellipse cx="70" cy="136" rx="20" ry="22" fill="#fbe99a" stroke="none"/>'+
'<ellipse cx="46" cy="162" rx="16" ry="7" fill="#e9b93a"/><ellipse cx="94" cy="162" rx="16" ry="7" fill="#e9b93a"/>'+
'<ellipse cx="34" cy="124" rx="7" ry="13" fill="#F5D342"/><ellipse cx="106" cy="124" rx="7" ry="13" fill="#F5D342"/>'+
'<ellipse cx="70" cy="72" rx="42" ry="40" fill="#F5D342"/><ellipse cx="70" cy="92" rx="26" ry="14" fill="#fbe99a"/></g>'+
eye(56,66,9,3)+eye(84,66,9,3)+'<ellipse cx="62" cy="92" rx="2.4" ry="2" fill="'+K+'"/><ellipse cx="78" cy="92" rx="2.4" ry="2" fill="'+K+'"/></svg>';
/* ---------------- Straw Hat crew-style ---------------- */
var SK="#F7CFA7";
function head(cy){return '<circle cx="32" cy="'+(cy+2)+'" r="7" fill="'+SK+'" stroke="'+K+'" stroke-width="2.5"/><circle cx="108" cy="'+(cy+2)+'" r="7" fill="'+SK+'" stroke="'+K+'" stroke-width="2.5"/><circle cx="70" cy="'+cy+'" r="38" fill="'+SK+'" stroke="'+K+'" stroke-width="3"/>';}
var S='stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
C.luffy='<svg viewBox="0 0 140 170" aria-hidden="true" class="luffy-svg"><g '+S+'>'+
'<rect x="48" y="106" width="44" height="40" rx="12" fill="#E5383B"/><rect x="62" y="106" width="16" height="36" fill="'+SK+'"/>'+
'<rect x="48" y="140" width="44" height="22" rx="6" fill="#3A5BA0"/><rect x="50" y="160" width="14" height="8" rx="4" fill="'+SK+'"/><rect x="76" y="160" width="14" height="8" rx="4" fill="'+SK+'"/>'+
'<rect x="30" y="112" width="18" height="12" rx="6" fill="'+SK+'"/><g class="armg"><rect class="armr" x="92" y="112" width="18" height="12" rx="6" fill="'+SK+'"/><circle class="fist" cx="110" cy="118" r="9" fill="'+SK+'"/></g></g>'+
'<g '+S+'>'+head(72)+'<path d="M32 66 Q34 36 70 36 Q106 36 108 66 Q98 52 70 52 Q42 52 32 66Z" fill="'+K+'"/></g>'+
eye(56,74,6.5,3.4)+eye(84,74,6.5,3.4)+
'<path d="M50 82 l6 3 M52 86 l5 1" stroke="#a23b3b" stroke-width="2" fill="none" stroke-linecap="round"/>'+
'<path d="M52 90 Q70 110 88 90Z" fill="#7a1f1f" stroke="'+K+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M55 91 Q70 99 85 91 L84 94 Q70 102 56 94Z" fill="#fff"/>'+
'<g '+S+'><ellipse cx="70" cy="46" rx="56" ry="12" fill="#F4C542"/><path d="M38 46 Q40 12 70 12 Q100 12 102 46Z" fill="#F4C542"/><path d="M39 38 Q70 32 101 38 L102 46 Q70 40 38 46Z" fill="#D62828"/></g></svg>';
C.zoro='<svg viewBox="0 0 140 170" aria-hidden="true"><g '+S+'>'+
'<path d="M96 120 L124 156" stroke="#f4f4f4" stroke-width="6"/><path d="M98 116 L130 150" stroke="#2a2a3a" stroke-width="6"/><path d="M92 124 L116 160" stroke="#2a2a3a" stroke-width="6"/><circle cx="96" cy="120" r="3" fill="#F4C542"/>'+
'<rect x="46" y="106" width="48" height="38" rx="10" fill="#fff"/><path d="M62 106 L70 122 L78 106Z" fill="'+SK+'"/><rect x="44" y="130" width="52" height="14" rx="4" fill="#3FA34D"/>'+
'<rect x="48" y="142" width="44" height="22" rx="6" fill="#2b2f3a"/>'+
'<rect x="28" y="112" width="18" height="12" rx="6" fill="'+SK+'"/><rect x="30" y="111" width="7" height="14" fill="#1d1d28"/><rect x="94" y="112" width="18" height="12" rx="6" fill="'+SK+'"/></g>'+
'<g '+S+'>'+head(72)+'<path d="M31 70 L33 40 L44 48 L52 28 L62 42 L72 26 L82 42 L94 30 L97 48 L108 42 L109 70 Q98 54 70 54 Q42 54 31 70Z" fill="#3FA34D"/></g>'+
'<circle cx="26" cy="80" r="2.6" fill="#F4C542"/><circle cx="26" cy="86" r="2.6" fill="#F4C542"/><circle cx="26" cy="92" r="2.6" fill="#F4C542"/>'+
'<path d="M44 62 L62 68 M96 62 L78 68" stroke="'+K+'" stroke-width="3.5" stroke-linecap="round"/>'+
'<g class="eye"><ellipse cx="56" cy="76" rx="7" ry="5" fill="#fff" stroke="'+K+'" stroke-width="2"/><circle class="pp" cx="56" cy="76" r="3.2" fill="'+K+'"/></g><g class="eye"><ellipse cx="84" cy="76" rx="7" ry="5" fill="#fff" stroke="'+K+'" stroke-width="2"/><circle class="pp" cx="84" cy="76" r="3.2" fill="'+K+'"/></g>'+
'<path d="M54 56 L58 84" stroke="#b03a3a" stroke-width="3" stroke-linecap="round"/><path d="M60 94 Q72 100 82 92" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/></svg>';
C.nami='<svg viewBox="0 0 140 170" aria-hidden="true"><g '+S+'>'+
'<rect x="50" y="106" width="40" height="30" rx="10" fill="#4DB6E3"/><rect x="52" y="134" width="36" height="26" rx="6" fill="#3a5f9a"/><rect x="52" y="158" width="12" height="9" rx="4" fill="'+SK+'"/><rect x="76" y="158" width="12" height="9" rx="4" fill="'+SK+'"/>'+
'<rect x="32" y="112" width="18" height="11" rx="5" fill="'+SK+'"/><rect x="90" y="112" width="18" height="11" rx="5" fill="'+SK+'"/>'+
'<path d="M24 70 Q20 22 70 22 Q120 22 116 70 Q122 110 104 116 L96 80 L44 80 L36 116 Q18 110 24 70Z" fill="#F28C28"/>'+
head(72)+'<path d="M32 66 Q40 34 70 34 Q100 34 108 66 Q92 50 76 54 Q58 40 32 66Z" fill="#F28C28"/></g>'+
eye(56,76,7.5,4,"#6b3b1a")+eye(84,76,7.5,4,"#6b3b1a")+
'<path d="M48 70 l-4 -3 M92 70 l4 -3" stroke="'+K+'" stroke-width="2.5" stroke-linecap="round"/><path d="M60 92 Q70 102 80 92" fill="#fff" stroke="'+K+'" stroke-width="2.5" stroke-linecap="round"/>'+
'<circle cx="46" cy="88" r="5" fill="#f19a8a" opacity=".5"/><circle cx="94" cy="88" r="5" fill="#f19a8a" opacity=".5"/></svg>';
C.usopp='<svg viewBox="0 0 140 170" aria-hidden="true"><g '+S+'>'+
'<rect x="48" y="106" width="44" height="40" rx="10" fill="#F4C542"/><rect x="52" y="116" width="36" height="46" rx="6" fill="#8a5a2b"/><rect x="50" y="160" width="14" height="8" rx="4" fill="#E8B98A"/><rect x="76" y="160" width="14" height="8" rx="4" fill="#E8B98A"/>'+
'<rect x="30" y="112" width="18" height="12" rx="6" fill="#E8B98A"/><rect x="92" y="112" width="18" height="12" rx="6" fill="#E8B98A"/>'+
'<circle cx="32" cy="74" r="7" fill="#E8B98A"/><circle cx="108" cy="74" r="7" fill="#E8B98A"/><circle cx="70" cy="72" r="38" fill="#E8B98A"/>'+
'<g fill="'+K+'"><circle cx="40" cy="44" r="13"/><circle cx="56" cy="34" r="14"/><circle cx="74" cy="32" r="14"/><circle cx="92" cy="36" r="14"/><circle cx="102" cy="52" r="12"/><circle cx="36" cy="58" r="11"/></g>'+
'<path d="M34 54 Q70 44 106 54" fill="none" stroke="#c8892c" stroke-width="7"/>'+
'<circle cx="56" cy="44" r="10" fill="#F4C542"/><circle cx="84" cy="44" r="10" fill="#F4C542"/><circle cx="56" cy="44" r="5" fill="#a9d8ee" stroke-width="2"/><circle cx="84" cy="44" r="5" fill="#a9d8ee" stroke-width="2"/>'+
'<ellipse cx="70" cy="92" rx="7" ry="17" fill="#E8B98A"/></g>'+
eye(55,70,6.5,3.4)+eye(85,70,6.5,3.4)+'<path d="M52 62 L62 64 M88 62 L78 64" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/>'+
'<path d="M54 104 Q70 112 86 104" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/></svg>';
C.sanji='<svg viewBox="0 0 140 170" aria-hidden="true"><g '+S+'>'+
'<rect x="46" y="106" width="48" height="44" rx="10" fill="#22222e"/><path d="M60 106 L70 132 L80 106Z" fill="#fff"/><path d="M68 112 L72 112 L72 140 L68 140Z" fill="#22222e" stroke="none"/>'+
'<rect x="50" y="146" width="16" height="20" rx="4" fill="#22222e"/><rect x="74" y="146" width="16" height="20" rx="4" fill="#22222e"/>'+
'<rect x="28" y="112" width="18" height="12" rx="6" fill="#22222e"/><rect x="94" y="112" width="18" height="12" rx="6" fill="#22222e"/><circle cx="30" cy="118" r="5" fill="'+SK+'"/><circle cx="110" cy="118" r="5" fill="'+SK+'"/>'+
head(72)+'<path d="M30 70 Q30 32 70 32 Q110 32 110 66 Q104 52 94 56 Q96 70 86 66 Q82 58 68 62 Q50 60 44 82 Q38 90 30 70Z" fill="#F7D44C"/><path d="M62 62 Q54 72 52 84 Q64 80 72 64Z" fill="#F7D44C"/></g>'+
eye(86,76,7,3.6)+'<path d="M78 62 Q86 54 94 60 Q90 64 86 60" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/>'+
'<path d="M62 96 Q72 100 80 94" fill="none" stroke="'+K+'" stroke-width="3" stroke-linecap="round"/><path d="M70 100 L72 108" stroke="#d9b84a" stroke-width="4" stroke-linecap="round"/></svg>';
C.chopper='<svg viewBox="0 0 140 170" aria-hidden="true"><g '+S+'>'+
'<path d="M44 40 Q28 36 24 18 M34 36 Q20 28 22 36 M96 40 Q112 36 116 18 M106 36 Q120 28 118 36" fill="none" stroke="#C69A5B" stroke-width="7"/>'+
'<ellipse cx="70" cy="132" rx="30" ry="30" fill="#A0693B"/><ellipse cx="70" cy="138" rx="18" ry="20" fill="#e3c08f" stroke="none"/>'+
'<ellipse cx="50" cy="162" rx="12" ry="6" fill="#6b4423"/><ellipse cx="90" cy="162" rx="12" ry="6" fill="#6b4423"/>'+
'<ellipse cx="36" cy="126" rx="7" ry="11" fill="#A0693B"/><ellipse cx="104" cy="126" rx="7" ry="11" fill="#A0693B"/>'+
'<ellipse cx="70" cy="80" rx="40" ry="34" fill="#A0693B"/><ellipse cx="70" cy="90" rx="30" ry="22" fill="#e3c08f" stroke="none"/>'+
'<path d="M30 56 Q32 14 70 14 Q108 14 110 56 Q70 44 30 56Z" fill="#F78FB3"/><ellipse cx="70" cy="54" rx="44" ry="8" fill="#F78FB3"/>'+
'<path d="M62 24 L78 40 M78 24 L62 40" stroke="#fff" stroke-width="5"/></g>'+
'<g class="eye"><circle class="pp" cx="54" cy="76" r="8" fill="'+K+'"/></g><g class="eye"><circle class="pp" cx="86" cy="76" r="8" fill="'+K+'"/></g>'+
'<circle cx="51" cy="72" r="2.6" fill="#fff"/><circle cx="83" cy="72" r="2.6" fill="#fff"/>'+
'<ellipse cx="70" cy="90" rx="7" ry="6" fill="#3A8FD6" stroke="'+K+'" stroke-width="2.5"/><path d="M60 100 Q70 108 80 100" fill="#fff" stroke="'+K+'" stroke-width="2.5" stroke-linecap="round"/></svg>';
window.MSRP_CHARS=C;
})();
