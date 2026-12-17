/* Original, illustrative desktop arm. Link and joint geometry is projected
   from a vertical mechanism plane onto an orthographic drawing. */
function drawArm(canvas, phase=0, scale=1){
 const c=canvas.getContext("2d"), pi=Math.PI, tau=2*pi, rad=pi/180, cos=Math.cos,sin=Math.sin;
 const ink="#194dc1",blue="#2059eb",thin="#6991ee",soft="#a7c1ff",wash="#eef4ff",white="#fcfdff",dark="#1646ae",tint="#dbe7ff",mid="#b9d0ff";
 const k=Math.min(2.25,Math.max(1.2,canvas.clientWidth/640*devicePixelRatio*scale));
 if(canvas.width!==Math.round(640*k)){canvas.width=Math.round(640*k);canvas.height=Math.round(480*k)}
 c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,640,480);c.lineJoin="round";c.lineCap="round";
 function path(pts,fill=null,stroke=ink,width=1.3,closed=true){
   c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(closed)c.closePath();
   if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function line(a,b,color=ink,width=1){path([a,b],null,color,width,false)}
 function circ(p,x,y,fill,stroke=ink,width=1.1,start=0,end=tau){
   c.beginPath();c.ellipse(...p,x,y,0,start,end);
   if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
 }
 function ring(x,y,r,f,st,w){circ([x,y],r,r,f,st,w)}
 function cross(x,y,r,color=thin){line([x-r,y],[x+r,y],color,.85);line([x,y-r],[x,y+r],color,.85)}
 function polar(x,y,r,a){return [x+r*cos(a),y+r*sin(a)]}
 function hex(x,y,r,f=white,col=ink,width=1){path(Array.from({length:6},(_,i)=>polar(x,y,r,(i+.5)*pi/3)),f,col,width)}
 function screw(x,y,r){ring(x,y,r,white,ink,.92);hex(x,y,r*.58,dark,ink,.5)}
 function grd(a,b,d,e,stops){let g=c.createLinearGradient(a,b,d,e);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
 const yaw=(29+5*sin(phase-0.2))*rad, elev=21*rad, co=cos(yaw),si=sin(yaw),f=sin(elev),h=cos(elev);
 const O=[203,405], p=(x,z,y=0)=>[O[0]+co*x+si*y,O[1]+(si*x-co*y)*f-z*h];
 // Inclination of the upper arm, forearm and gripper to horizontal
 const a=(115+4*sin(phase))*rad,b=(4+5*sin(phase+.42))*rad,d=(-54+7*sin(phase-.65))*rad;
 const S=[0,105], joint=([x,z],ang,r)=>[x+r*cos(ang),z+r*sin(ang)];
 const E=joint(S,a,219), W=joint(E,b,342), G=joint(W,d,98);
 const proj=([x,z],depth=0)=>p(x,z,depth);
 const norm=(v)=>[v[0],v[1]];
 // Construction geometry
 c.setLineDash([5,5]);
 circ(O,157,157*f,null,soft,1);circ(O,133,133*f,null,thin,.9);
 line(p(-194,0),p(336,0),soft,1);line(p(0,0,-166),p(0,0,300),soft,1);
 line(p(0,-28),p(0,395),thin,.9);
 let s=proj(S),e=proj(E),w=proj(W),g=proj(G);
 const vW=p(W[0],0);
 line([w[0],w[1]-65],[w[0],vW[1]+6],soft,.95);
 line([e[0],e[1]-65],[e[0],404],soft,.9);
 line([e[0]-73,e[1]],[e[0]+207,e[1]],soft,.9);
 line([w[0]-35,w[1]],[535,w[1]],soft,1);
 circ(e,78,78,null,soft,.95);circ(s,78,78,null,soft,1);
 circ(w,78,78,null,soft,.95);circ(w,166,166,null,thin,1.1,-.45,1.36);
 circ(s,213,213,null,soft,1.05,-2.57,-1.38);
 c.setLineDash([]);
 for(let i=-14;i<=39;i++){
   const an=i*.0349;line(polar(...w,164,an),polar(...w,i%5===0?173:168,an),i%5===0?thin:soft,.85)
 }
 cross(w[0],vW[1],5);cross(535,w[1],4);
 // machine base
 function drum(z,r,high,rt=r,fill=wash,st=ink){
   const [x,y]=p(0,z),t=y-high*h;
   c.beginPath();c.ellipse(x,y,r,r*f,0,0,pi);c.lineTo(x-rt,t);
   c.ellipse(x,t,rt,rt*f,0,pi,0,true);c.closePath();
   c.fillStyle=grd(x-r,0,x+r,0,[mid,tint,white,wash,tint,mid]);c.fill();c.strokeStyle=st;c.lineWidth=1.45;c.stroke();
   circ([x,t],rt,rt*f,fill,st,1.4);
 }
 function baseDisc(z,r,fill=null,color=ink,lw=1){circ(p(0,z),r,r*f,fill,color,lw)}
 drum(0,111,9);baseDisc(9,105);baseDisc(9,93,null,thin,.85);
 for(let i=0;i<12;i++){
  const x=O[0]+99*cos(i*pi/6+.24),y=p(0,9)[1]+99*f*sin(i*pi/6+.24);
  circ([x,y],5.8,2.8,tint,ink,.85);circ([x,y],3.4,1.65,ink,ink,.75)
 }
 drum(9,83,10,82);drum(19,81,21,72);drum(40,73,4);
 for(let i=0;i<36;i++){
    let an=.1+i*.083;line([O[0]+80*cos(an),p(0,21)[1]+80*f*sin(an)],[O[0]+73*cos(an),p(0,38)[1]+73*f*sin(an)],i%4===0?ink:thin,i%4===0?1.3:.65)
 }
 baseDisc(44,68);drum(44,63,8,63,white);drum(52,65,10,65);baseDisc(62,58);
 function plane(point,depth,ang,fn){
   let [x,y]=proj(point,depth);c.save();c.transform(co,si*f,0,-h,x,y);c.rotate(ang);fn();c.restore()
 }
 // Extrude a closed profile across the plane of each servo bracket
 function extrusion(point,ang,poly,front,back,col=white){
   const corners=dep=>poly.map(([u,v])=>p(point[0]+u*cos(ang)-v*sin(ang),point[1]+u*sin(ang)+v*cos(ang),dep));
   const near=corners(front),far=corners(back);
   path(far,tint,ink,1.45);
   near.forEach((pt,i)=>{
    const j=(i+1)%near.length,dx=near[j][0]-pt[0],dy=near[j][1]-pt[1];
    const light=dy>0?mid:dx>0?tint:wash;
    path([pt,far[i],far[j],near[j]],light,ink,1.2)
   });path(near,col,ink,1.55)
 }
 function shaft(q,r,front,back){
    const [x1,y1]=proj(q,front),[x2,y2]=proj(q,back);
    plane(q,back,0,()=>ring(0,0,r,wash,ink,1.6));
    const up=polar(0,0,r,1.07),dn=[-up[0],-up[1]];
    const a=(n,pt)=>p(q[0]+pt[0],q[1]+pt[1],n);
    path([a(front,up),a(back,up),a(back,dn),a(front,dn)],tint,null);
    for(let ang=-2.36;ang<1.02;ang+=.125){
      const xy=polar(0,0,r,ang);line(a(front,xy),a(back,xy),thin,.6)
    }
    for(const v of [up,dn])line(a(front,v),a(back,v),ink,1.4);
    plane(q,front,0,()=>ring(0,0,r,white,ink,1.5))
 }
 function hub(q,depth,r,angle,n=8){
    shaft(q,r,depth,depth+11);
    plane(q,depth,angle,()=>{
      ring(0,0,r*.91,wash);ring(0,0,r*.84,tint,blue,.75);
      ring(0,0,r*.6,white);ring(0,0,r*.5,wash,thin,.9);
      for(let i=0;i<n;i++)screw(...polar(0,0,r*.732,i*tau/n),r*.067);
      ring(0,0,r*.32,tint);ring(0,0,r*.22,white,ink,1.2);
      hex(0,0,r*.142,blue,ink,.6);
      for(let i=0;i<36;i++)line(polar(0,0,.91*r,i*tau/36),polar(0,0,.96*r,i*tau/36),thin,.6)
    });
 }
 function link(q,angle,len,r0,r1,front,back){
   const v=[[0,r0],[r0*.86,r0*.89],[r0*1.46,r0*.78],[len-r1*1.3,r1*.88],[len,r1]];
   const poly=[...v,...v.slice().reverse().map(([x,y])=>[x,-y])];
   extrusion(q,angle,poly,front,back,white);
   plane(q,front,angle,()=>{
     const a=r0*1.29,b=len-r1*1.45,lo=r0*.53,hi=r1*.58;
     let shape=[[a+10,lo],[b-8,hi],[b,hi-7],[b,-hi+7],[b-8,-hi],[a+10,-lo],[a,-lo+8],[a,lo-8]];
     path(shape,wash,ink,1.15);line([a+8,-lo+4],[b-6,-hi+4],thin,.85);
     for(let side of [-1,1]){
       line([a-11,side*(lo+6)],[b+12,side*(hi+4)],thin,.85);
       for(let f of [.08,.92])screw(a+(b-a)*f,side*((1-f)*lo+f*hi-6),2.65);
     }
     for(let i=0;i<6;i++){
       const x=a+24+i*6;path([[x,-6],[x+4,6],[x+6,6],[x+2,-6]],blue,ink,.65);
     }
     const j=b-27;
     line([j-8,3],[j+5,3],thin,1);line([j-12,-2],[j+5,-2],thin,1);
   })
 }
 function housing(q,ang,x1,x2,h1,h2,front,back){
  extrusion(q,ang,[[x1+4,h1],[x2-4,h2],[x2,h2-5],[x2,-h2+5],[x2-4,-h2],[x1+4,-h1],[x1,-h1+5],[x1,h1-5]],front,back,wash)
 }
 // Wire harness routed behind the two load-bearing links
 function cable(A,B,C,D,th=7){
   for(const [col,width] of [[ink,th],[tint,th-2.6],[thin,.75]]){
    c.beginPath();c.moveTo(...A);c.bezierCurveTo(...B,...C,...D);c.strokeStyle=col;c.lineWidth=width;c.stroke()
   }
 }
 cable(p(-33,68,22),p(-140,135,6),p(E[0]-114,E[1]+52,5),p(E[0]+24,E[1]+24,10));
 cable(p(E[0],E[1]+24,15),p(E[0]+25,E[1]+82,20),p(W[0]-49,W[1]+38,20),p(W[0],W[1],21),6);
 cable(p(W[0]-64,W[1]+16,20),p(W[0]+30,W[1]+42,25),p(G[0]+20,G[1]+45,25),p(G[0]+5,G[1]+14,9),4.7);
 const cheek=[[-51,-41],[-51,-30],[-38,11],[-27,28],[22,28],[42,-14],[52,-41]];
 extrusion(S,0,cheek,19,37);shaft(S,39,-23,26);shaft(E,35,-15,23);
 link(S,a,219,42,37,-22,19);
 extrusion(S,0,cheek,-37,-23);
 plane(S,-37,0,()=>{line([-48,-34],[48,-34],ink,1);screw(-39,-28,3.3);screw(39,-28,3.3)});
 hub(S,-44,37,a);hub(E,-23,39,a);
 // Forearm and wrist are independently oriented
 shaft(W,29,-12,14);
 link(E,b,342,35,25,-33,7);hub(E,-42,38,b);
 housing(E,b,189,255,26,24,-35,11);
 plane(E,-35,b,()=>{for(let j of [195,247]){screw(j,17,2.8);screw(j,-17,2.8)}
   path([[200,-7],[243,-7],[243,8],[200,8]],tint);
   for(let i=0;i<9;i++)line([205+i*4,-4],[205+i*4,5],ink,1.1)
 });
 link(W,d,98,25,15,-13,14);hub(W,-39,29,d);
 housing(W,d,46,79,20,19,-19,17);housing(W,d,79,91,21,21,-20,18);
 housing(G,d,-5,32,14,16,-15,16);
 housing(G,d,26,50,35,35,-13,13);
 plane(G,-13,d,()=>{for(let n of [-1,1]){screw(34,28*n,2.7);screw(43,28*n,2.7);line([29,18*n],[48,18*n],thin,1.1)}});
 const gap=19+5*cos(phase*2);
 for(let n of [-1,1]){
    const points=[[46,gap+9],[73,gap+9],[95,gap-5],[114,gap-5],[114,gap-12],[91,gap-12],[71,gap+1],[46,gap+1]].map(([x,y])=>[x,n*y]);
    extrusion(G,d,points,-8,8);
    plane(G,-8,d,()=>{screw(56,n*(gap+5),2.45);screw(68,n*(gap+5),2.45);for(let j=0;j<5;j++)line([94+4*j,n*(gap-6)],[94+4*j,n*(gap-11)],thin,.8)})
 }
 // Tool center and world frame
 const tip=proj(joint(G,d,119));
 c.setLineDash([3,4]);line([tip[0],tip[1]+6],[tip[0],400],thin,.9);
 line([tip[0]-68,tip[1]],[tip[0]+46,tip[1]],thin,.95);c.setLineDash([]);
 ring(...tip,3.4,blue,white,.8);cross(tip[0],400,5);
 function label(t,x,y){c.fillStyle=ink;c.font='14px Mono,monospace';c.fillText(t,x,y)}
 const X=406,Y=384;
 for(let [dx,dy,name] of [[43,10,'X'],[-29,19,'Y'],[0,-44,'Z']]){
    line([X,Y],[X+dx,Y+dy],blue,1.25);
    let an=Math.atan2(dy,dx);path([[X+dx,Y+dy],polar(X+dx,Y+dy,7,an+2.85),polar(X+dx,Y+dy,7,an-2.85)],blue,null);
    label(name,X+dx*1.3-4,Y+dy*1.3+5);
 }
 ring(X,Y,3,white,blue,1.4);
}

