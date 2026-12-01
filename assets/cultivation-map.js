window.initCultivationArchitectureMap=function(root){
  var roots=root?[root]:document.querySelectorAll('.x9t:not([data-ok])');
  Array.prototype.forEach.call(roots,function(R){
    if(!R||R.dataset.ok)return;
    R.dataset.ok=1;
    var Q=function(k){return R.querySelector('[data-r="'+k+'"]')},vp=Q('vp'),cv=Q('cv'),ctx=cv.getContext('2d'),tag=Q('tag'),W=640,H=420,dpr=Math.min(window.devicePixelRatio||1,2);
    function rsz(){var b=vp.getBoundingClientRect();W=b.width||640;H=b.height||420;cv.width=W*dpr;cv.height=H*dpr}
    rsz();if(window.ResizeObserver)new ResizeObserver(rsz).observe(vp);

    var P={top:[253,254,255,.28],pat:[236,243,252,.32],side:[222,233,246,.45],sub:[196,212,230,.38],wall:[244,248,254,.48],win:[118,140,168,.7],lit:[255,238,190,.86],pil:[255,255,255,.6],eave:[112,134,160,.6],roof:[154,177,204,.56],rdg:[255,255,255,.94],wt:[176,212,242,.3],rk:[178,196,218,.5],pine:[204,220,238,.46]};
    var F=[],L=[],RIP=[],LMS={};
    function f4(p,m,g,ds,w){F.push({p:p,m:m,g:g||0,ds:!!ds,w:!!w})}
    function ln(a,b,w,c){L.push({a:a,b:b,w:w||1.4,c:c||'#FFF'})}
    function box(x,y,z,w,h,d,ms,mt,g,sg){
      var s=sg||22,nx=Math.max(1,Math.ceil(w/s)),nz=Math.max(1,Math.ceil(d/s)),x0=x-w/2,z0=z-d/2,y1=y+h,dx=w/nx,dz=d/nz,i,j,a,b,c,e;
      for(i=0;i<nx;i++){a=x0+i*dx;b=a+dx;f4([[a,y,z0+d],[b,y,z0+d],[b,y1,z0+d],[a,y1,z0+d]],ms,g);f4([[b,y,z0],[a,y,z0],[a,y1,z0],[b,y1,z0]],ms,g)}
      for(j=0;j<nz;j++){c=z0+j*dz;e=c+dz;f4([[x0+w,y,e],[x0+w,y,c],[x0+w,y1,c],[x0+w,y1,e]],ms,g);f4([[x0,y,c],[x0,y,e],[x0,y1,e],[x0,y1,c]],ms,g)}
      if(mt)for(i=0;i<nx;i++){a=x0+i*dx;b=a+dx;for(j=0;j<nz;j++){c=z0+j*dz;e=c+dz;f4([[a,y1,e],[b,y1,e],[b,y1,c],[a,y1,c]],mt,g)}}
    }
    function rail(x0,z0,x1,z1,y,n,g){
      ln([x0,y+3.6,z0],[x1,y+3.6,z1],1.5);
      for(var i=0;i<=n;i++)box(x0+(x1-x0)*i/n,y,z0+(z1-z0)*i/n,1.5,4.2,1.5,'pil','pil',g,12);
    }
    function rockPine(x,y,z,s,pn,g){
      [[0,0,0,14,4,10],[-3,4,1,10,5,8],[4,4,-1,8,3.5,7],[-1,9,0,7,4.5,6]].forEach(function(b){box(x+b[0]*s,y+b[1]*s,z+b[2]*s,b[3]*s,b[4]*s,b[5]*s,'rk','top',g,14)});
      if(pn){box(x+3*s,y+7.5*s,z,1.4*s,8*s,1.4*s,'eave','eave',g,10);box(x+5*s,y+13*s,z,10*s,2*s,8*s,'pine','top',g,12);box(x+1*s,y+15*s,z+1*s,8*s,1.8*s,7*s,'pine','top',g,12)}
    }
    function stair(x,zf,zb,yb,yt,w,n){
      var dz=(zf-zb)/n,dy=(yt-yb)/n,i;
      for(i=0;i<n;i++){var zm=zf-(i+.5)*dz;box(x,yb-3,zm,w,3+(i+1)*dy,dz+.2,'side','top',0,18);box(x,yb+(i+1)*dy,zm,7,.35,dz,'pat','pat',0,12)}
      ln([x-w/2-.8,yb+3.8,zf],[x-w/2-.8,yt+3.8,zb],1.8);ln([x+w/2+.8,yb+3.8,zf],[x+w/2+.8,yt+3.8,zb],1.8);
    }
    function hall(x,y,z,w,h,d,bx,bz,g){
      box(x,y,z,w,h,d,'wall','wall',g,18);var x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,i,px,pz;
      for(i=0;i<=bx;i++){px=x0+w/bx*i;box(px,y,z1+.4,1.6,h,1.6,'pil','pil',g,14);box(px,y,z0-.4,1.6,h,1.6,'pil','pil',g,14);if(i<bx){var a=px+w/bx*.2,b=px+w/bx*.8;f4([[a,y+1.2,z1+.22],[b,y+1.2,z1+.22],[b,y+h-1.8,z1+.22],[a,y+h-1.8,z1+.22]],'win',g,0,1);f4([[b,y+1.2,z0-.22],[a,y+1.2,z0-.22],[a,y+h-1.8,z0-.22],[b,y+h-1.8,z0-.22]],'win',g,0,1)}}
      for(i=0;i<bz;i++){pz=z0+d/bz*i;var c=pz+d/bz*.24,e=pz+d/bz*.76;f4([[x1+.22,y+1.6,e],[x1+.22,y+1.6,c],[x1+.22,y+h-1.8,c],[x1+.22,y+h-1.8,e]],'win',g,0,1);f4([[x0-.22,y+1.6,c],[x0-.22,y+1.6,e],[x0-.22,y+h-1.8,e],[x0-.22,y+h-1.8,c]],'win',g,0,1)}
    }
    function roof(x,y,z,w,d,h,rw,up,sp,g){
      box(x,y-1.6,z,w*.82,1.6,d*.82,'eave',0,g,20);
      var ns=Math.max(4,Math.round(w/10)),nt=Math.max(3,Math.round(d/10)),u,i,u0,u1,s0,s1;
      function pF(sz,s,u){return[x+s*(w/2*(1-u)+rw/2*u),y+h*Math.pow(u,1.35)+(1-u)*Math.pow(Math.abs(s),2.3)*up,z+sz*d/2*(1-u)]}
      function pS(sx,t,u){return[x+sx*(w/2*(1-u)+rw/2*u),y+h*Math.pow(u,1.35)+(1-u)*Math.pow(Math.abs(t),2.3)*up,z+t*d/2*(1-u)]}
      for(u=0;u<3;u++){u0=u/3;u1=(u+1)/3;
        for(i=0;i<ns;i++){s0=-1+2*i/ns;s1=-1+2*(i+1)/ns;f4([pF(1,s0,u0),pF(1,s1,u0),pF(1,s1,u1),pF(1,s0,u1)],'roof',g,1);f4([pF(-1,s1,u0),pF(-1,s0,u0),pF(-1,s0,u1),pF(-1,s1,u1)],'roof',g,1)}
        for(i=0;i<nt;i++){s0=-1+2*i/nt;s1=-1+2*(i+1)/nt;u===2?(f4([pS(1,s1,u0),pS(1,s0,u0),pS(1,0,1)],'roof',g,1),f4([pS(-1,s0,u0),pS(-1,s1,u0),pS(-1,0,1)],'roof',g,1)):(f4([pS(1,s1,u0),pS(1,s0,u0),pS(1,s0,u1),pS(1,s1,u1)],'roof',g,1),f4([pS(-1,s0,u0),pS(-1,s1,u0),pS(-1,s1,u1),pS(-1,s0,u1)],'roof',g,1))}
      }
      var rL=[x-rw/2,y+h+.4,z],rR=[x+rw/2,y+h+.4,z];
      if(rw>1)box(x,y+h-.3,z,rw+2,1.5,1.5,'rdg','rdg',g,16);
      ln(rL,pF(1,-1,0),1.4);ln(rL,pF(-1,-1,0),1.4);ln(rR,pF(1,1,0),1.4);ln(rR,pF(-1,1,0),1.4);
      if(sp)box(x,y+h,z,1.8,sp,1.8,'rdg','rdg',g,10);
    }
    function fall(x,z,yt,yb,w){f4([[x-w/2,yb,z+2],[x+w/2,yb,z+2],[x+w/2,yt,z],[x-w/2,yt,z]],'wt',0,1);RIP.push([x,yt,z,yb,w/2])}

    /* 错落留白的「一轴五阙·四重天阶」高定仙宫构图（舍弃臃肿满铺，极具东方疏密意境） */
    // 第一重：迎仙玉津台 (Y:0~10) + 右伸瑶光荷池台
    box(0,0,92,86,10,48,'side','top'); box(0,-5,92,68,5,36,'sub',0); stair(0,134,116,0,10,28,6);
    box(72,2,78,66,8,56,'side','top','pavilion'); box(72,-3,78,50,5,42,'sub',0);
    box(72,10,78,56,.6,46,'wt','wt','pavilion'); box(34,8,82,16,2.5,10,'side','top'); // 连池平桥
    rail(-41,115,-16,115,10,2); rail(16,115,41,115,10,2); rail(45,105,103,105,10,4);

    // 第二重：中庭天街与左翼藏经台 (Y:0~28, 阶高+18)
    box(0,4,16,112,24,62,'side','top'); box(0,-2,16,90,6,48,'sub',0); stair(0,68,47,10,28,28,8);
    box(-86,10,12,56,18,52,'side','top','library'); box(-86,4,12,42,6,38,'sub',0);
    rail(-54,46,-16,46,28,3); rail(16,46,54,46,28,3); rail(-112,37,-58,37,28,3);

    // 第三重：上院灵泉曲渠与右翼观星剑坛 (Y:12~48, 阶高+20)
    box(0,14,-56,156,34,64,'side','top'); box(0,7,-56,128,7,50,'sub',0); stair(0,-8,-24,28,48,30,8);
    rail(-76,-25,-17,-25,48,4); rail(17,-25,76,-25,48,4); rail(-76,-87,-76,-25,48,4); rail(76,-87,76,-25,48,4);

    // 第四重：绝顶凌霄须弥宝坛 (Y:48~64, 阶高+16)
    box(0,48,-66,96,16,46,'side','top','hall'); stair(0,-32,-43,48,64,26,6);
    rail(-46,-44,-15,-44,64,2,'hall'); rail(15,-44,46,-44,64,2,'hall');

    /* 三叠活水灵脉与松石清景 */
    box(48,48,-52,20,.6,36,'wt','wt'); rockPine(52,48,-68,.85,1); fall(48,-24,48.5,28.5,11);
    box(48,28,16,14,.6,62,'wt','wt'); box(48,28.4,14,18,1.6,9,'side','top'); fall(48,47,28.5,10.5,12);
    box(52,10,62,28,.6,24,'wt','wt'); rockPine(92,10.5,58,.95,1,'pavilion'); rockPine(-38,28,34,.8,1);
    fall(76,106,10.5,-20,14);

    /* 五大精雕主阙（疏密得当、轮廓极清） */
    // 1. 迎仙牌坊 (Y=10)
    [-18,-7,7,18].forEach(function(x,k){box(x,10,108,2.3,(k===1||k===2)?26:19,2.3,'pil','pil','gate',12)});
    box(0,27,108,14,2.8,2,'wall','top','gate'); roof(0,31,108,23,11,6,9,3.2,4,'gate');
    roof(-12.5,26,108,15,9.5,4.8,5,2.4,0,'gate'); roof(12.5,26,108,15,9.5,4.8,5,2.4,0,'gate');
    LMS.gate={x:0,y:44,z:108,nm:'迎仙山门',pos:'第一重阶 · 云津起点',sub:'四柱三间冲天白玉坊',ttl:'太虚迎仙白玉牌坊',dsc:'凌空立于第一重白玉仙津，背后四重天阶层层递升，三叠飞瀑自高天倾泻而下。'};

    // 2. 瑶光水榭 (Y=10, 右翼悬空荷池)
    box(70,10.5,80,20,2.5,20,'side','top','pavilion',14);
    [[-8,-8],[8,-8],[8,8],[-8,8]].forEach(function(p){box(70+p[0],13,80+p[1],1.5,11.5,1.5,'pil','pil','pavilion',12)});
    roof(70,24.5,80,29,29,7,4,3.2,0,'pavilion'); roof(70,31.5,80,19,19,7,0,3,5,'pavilion');
    LMS.pavilion={x:70,y:44,z:80,nm:'瑶光水榭',pos:'第一重阶 · 悬瀑镜池',sub:'松石清池重檐凉亭',ttl:'瑶光濯灵松石水榭',dsc:'承接中庭跌落的第二叠银瀑，池畔奇石古松掩映，池水自南崖化作百丈悬瀑垂入无垠虚空。'};

    // 3. 素月藏经阁 (Y=28, 第二重左翼三层飞阁)
    hall(-86,28,12,28,12,28,3,3,'library'); roof(-86,40,12,42,42,8.5,8,3.4,0,'library');
    hall(-86,47.5,12,21,10.5,21,2,2,'library'); roof(-86,58,12,33,33,8,5,3.2,0,'library');
    hall(-86,65,12,14,9.5,14,1,1,'library'); roof(-86,74.5,12,24,24,8,0,3,8,'library');
    LMS.library={x:-86,y:90,z:12,nm:'素月藏经',pos:'第二重阶 · 中庭左翼',sub:'三层重檐琉璃书阁',ttl:'素月三层飞檐藏经楼',dsc:'独立于第二重左翼露台的三层高阁，十二道霜银飞檐翘角清冽如霜，封存太虚万卷道藏。'};

    // 4. 太清问剑坛 (Y=48, 第三重左辅悬剑台)
    box(-56,48,-56,28,3.5,28,'side','top','sword',16);
    [[-11,-11],[11,-11],[11,11],[-11,11]].forEach(function(p){box(-56+p[0],51.5,-56+p[1],2.8,12,2.8,'pil','pil','sword',12);roof(-56+p[0],63.5,-56+p[1],8.5,8.5,3.5,0,1.6,2,'sword')});
    LMS.sword={x:-56,y:86,z:-56,nm:'太清剑坛',pos:'第三重阶 · 天宫左辅',sub:'四方玉阙寒霜剑眼',ttl:'太清悬空问剑仙坛',dsc:'四座飞檐玉阙环列，中央一柄寒霜母剑凌空吐纳剑芒，与主殿盘旋的护宗剑气遥相共鸣。'};

    // 5. 凌霄太虚宝殿 (Y=64, 第四重绝顶至尊)
    hall(0,64,-67,54,14.5,30,5,3,'hall'); roof(0,78.5,-67,74,46,11,34,4.2,0,'hall');
    hall(0,88,-67,38,11.5,20,3,2,'hall'); roof(0,99.5,-67,56,34,10.5,22,3.8,7,'hall');
    LMS.hall={x:0,y:118,z:-67,nm:'凌霄宝殿',pos:'第四重绝顶 · 仙门至尊',sub:'五开间重檐庑殿天宫',ttl:'凌霄太虚白玉正殿',dsc:'雄踞四重白玉天阶之巅，仙鹤绕檐、飞剑巡天，殿侧灵泉源头流贯全宗三叠飞瀑，气象万千。'};

    /* 全透明高空俯视渲染器（含灵鹤掠影与巡天剑光） */
    var DY=-.54,DP=.66,DZ=1.05,yaw=DY,pitch=DP,zoom=DZ,tY=DY,tP=DP,tZ=DZ,px=4,py=34,pz=16,tX=4,tPy=34,tPz=16,
        cur=0,hov=0,drg=0,sx=0,sy=0,mv=0,tm=0,hits=[],ptrs=new Map(),pinch=0,LX=-.45,LY=.78,LZ=.43;

    function prj(x,y,z,Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy){
      var dx=x-px,dy=y+fy-py,dz=z-pz,vx=dx*Rx+dz*Rz,vy=dx*Ux+dy*Uy+dz*Uz,vz=2400+dx*Fx+dy*Fy+dz*Fz,
          sc=(Math.min(W,H)/265)*zoom*(2400/Math.max(800,vz));
      return[W*.5+vx*sc,H*.54-vy*sc,vz,sc];
    }
    function loop(){
      tm+=.016;yaw+=(tY-yaw)*.12;pitch+=(tP-pitch)*.12;zoom+=(tZ-zoom)*.12;px+=(tX-px)*.12;py+=(tPy-py)*.12;pz+=(tPz-pz)*.12;
      var fy=Math.sin(tm*1.2)*1.5,cy=Math.cos(yaw),sy2=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),
          Rx=cy,Rz=-sy2,Ux=-sy2*sp,Uy=cp,Uz=-cy*sp,Fx=-sy2*cp,Fy=-sp,Fz=-cy*cp,i;

      ctx.save();ctx.scale(dpr,dpr);ctx.clearRect(0,0,W,H);

      // 透明底空灵周天银丝轨
      [162,184].forEach(function(r,k){
        ctx.beginPath();
        for(i=0;i<=64;i++){var a=i/64*6.283+(k?tm*.035:-tm*.02),p=prj(Math.cos(a)*r,14,12+Math.sin(a)*r,Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])}
        ctx.strokeStyle=k?'rgba(142,166,194,.24)':'rgba(130,155,185,.38)';ctx.lineWidth=.95;ctx.setLineDash(k?[4,5]:[]);ctx.stroke();
      });ctx.setLineDash([]);

      // 托底柔和流云（直接浮在透明背景上）
      [[0,-6,16,95],[-82,2,12,55],[72,-4,78,62],[0,6,-58,88]].forEach(function(c,k){
        var p=prj(c[0]+Math.sin(tm+k)*4,c[1],c[2],Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy),r=c[3]*p[3];
        var g=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],r);
        g.addColorStop(0,'rgba(248,252,255,.78)');g.addColorStop(.55,'rgba(224,236,250,.32)');g.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(p[0],p[1],r*1.28,r*.62,0,0,6.283);ctx.fill();
      });

      var itm=[];
      function pushF(pa,mn,gid,ds,w){
        var pr=[],zs=0,n=pa.length,k;
        for(k=0;k<n;k++){var q=prj(pa[k][0],pa[k][1],pa[k][2],Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy);pr.push(q);zs+=q[2]}
        var ar=(pr[1][0]-pr[0][0])*(pr[2][1]-pr[0][1])-(pr[1][1]-pr[0][1])*(pr[2][0]-pr[0][0]);
        if(!ds&&ar>=0)return;
        var ax=pa[1][0]-pa[0][0],ay=pa[1][1]-pa[0][1],az=pa[1][2]-pa[0][2],bx=pa[2][0]-pa[0][0],by=pa[2][1]-pa[0][1],bz=pa[2][2]-pa[0][2],
            nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,nl=Math.hypot(nx,ny,nz)||1;
        if(ds&&ar>0){nx=-nx;ny=-ny;nz=-nz}
        var m=(w&&gid===cur)?P.lit:P[mn],lt=(w&&gid===cur)?1.02:(.74+.3*Math.max(-.35,(nx*LX+ny*LY+nz*LZ)/nl));
        if(gid&&(gid===cur||gid===hov))lt+=.05;
        itm.push({t:0,p:pr,z:zs/n,m:m,lt:lt,g:gid});
      }
      for(i=0;i<F.length;i++)pushF(F[i].p,F[i].m,F[i].g,F[i].ds,F[i].w);
      for(i=0;i<L.length;i++){var l=L[i],pa=prj(l.a[0],l.a[1],l.a[2],Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy),pb=prj(l.b[0],l.b[1],l.b[2],Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy);itm.push({t:1,a:pa,b:pb,z:(pa[2]+pb[2])*.5-1,w:l.w,c:l.c})}
      for(i=0;i<RIP.length;i++){var rp=RIP[i];[-.5,.5].forEach(function(s){var xw=rp[0]+s*rp[4],a2=prj(xw,rp[1],rp[2]+.2,Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy),b2=prj(xw,rp[3],rp[2]+2.2,Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy);itm.push({t:2,a:a2,b:b2,z:(a2[2]+b2[2])*.5-1.5})})}

      // 问剑坛悬浮寒霜母剑
      var sy0=64+Math.sin(tm*2.2)*2,cs=Math.cos(tm*.7),sn=Math.sin(tm*.7),tp=[-56,sy0-5,-56],up=[-56,sy0+20,-56],
          e1=[-56+2.8*cs,sy0+13,-56+2.8*sn],e2=[-56-2.8*sn,sy0+13,-56+2.8*cs],e3=[-56-2.8*cs,sy0+13,-56-2.8*sn],e4=[-56+2.8*sn,sy0+13,-56-2.8*cs];
      pushF([tp,e2,e1],'rdg','sword',1);pushF([tp,e3,e2],'roof','sword',1);pushF([tp,e4,e3],'rdg','sword',1);pushF([tp,e1,e4],'roof','sword',1);
      pushF([e1,e2,up],'rdg','sword',1);pushF([e2,e3,up],'roof','sword',1);pushF([e3,e4,up],'rdg','sword',1);pushF([e4,e1,up],'roof','sword',1);

      itm.sort(function(a,b){return b.z-a.z});hits=[];
      for(i=0;i<itm.length;i++){
        var o=itm[i];
        if(o.t===1){ctx.beginPath();ctx.moveTo(o.a[0],o.a[1]);ctx.lineTo(o.b[0],o.b[1]);ctx.strokeStyle=o.c;ctx.lineWidth=o.w*Math.min(1.15,o.a[3]);ctx.lineCap='round';ctx.stroke()}
        else if(o.t===2){ctx.save();ctx.beginPath();ctx.moveTo(o.a[0],o.a[1]);ctx.lineTo(o.b[0],o.b[1]);ctx.strokeStyle='rgba(255,255,255,.92)';ctx.lineWidth=1.5*o.a[3];ctx.setLineDash([6,5]);ctx.lineDashOffset=-tm*26;ctx.stroke();ctx.restore()}
        else{
          var c=o.m;ctx.beginPath();ctx.moveTo(o.p[0][0],o.p[0][1]);for(var j=1;j<o.p.length;j++)ctx.lineTo(o.p[j][0],o.p[j][1]);ctx.closePath();
          ctx.fillStyle='rgb('+Math.min(255,c[0]*o.lt|0)+','+Math.min(255,c[1]*o.lt|0)+','+Math.min(255,c[2]*o.lt|0)+')';ctx.fill();
          var act=o.g&&(o.g===cur||o.g===hov);ctx.strokeStyle=act?'rgba(46,70,102,.86)':'rgba(92,116,146,'+c[3]+')';ctx.lineWidth=act?.9:.5;ctx.lineJoin='round';ctx.stroke();
          if(o.g)hits.push({p:o.p,g:o.g});
        }
      }

      // 仙气点睛：双鹤绕阙 + 御剑银虹流光
      for(i=0;i<2;i++){
        var ca=tm*.38+i*3.14,cx2=Math.cos(ca)*118,cz2=-10+Math.sin(ca)*96,cy2=88+Math.sin(tm*1.5+i)*6,
            bd=prj(cx2,cy2,cz2,Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy),flp=Math.sin(tm*5.5+i*2)*4*bd[3];
        ctx.beginPath();ctx.moveTo(bd[0]-5*bd[3],bd[1]-flp);ctx.quadraticCurveTo(bd[0],bd[1],bd[0]+5*bd[3],bd[1]-flp);
        ctx.strokeStyle='rgba(110,136,168,.78)';ctx.lineWidth=1.2;ctx.stroke();
      }
      ctx.beginPath();
      for(i=0;i<10;i++){
        var sa=tm*.9-i*.06,sp2=prj(Math.cos(sa)*74,98+Math.sin(sa*2)*5,-66+Math.sin(sa)*52,Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy);
        i?ctx.lineTo(sp2[0],sp2[1]):ctx.moveTo(sp2[0],sp2[1]);
      }
      ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.5;ctx.stroke();

      if(cur&&LMS[cur]){var lm=LMS[cur],lp=prj(lm.x,lm.y,lm.z,Rx,Rz,Ux,Uy,Uz,Fx,Fy,Fz,fy);tag.style.left=lp[0].toFixed(1)+'px';tag.style.top=lp[1].toFixed(1)+'px'}
      ctx.restore();requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    function inP(x,y,p){var s=0,i,j=p.length-1;for(i=0;i<p.length;j=i++)if(((p[i][1]>y)!==(p[j][1]>y))&&(x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1]+1e-6)+p[i][0]))s=!s;return s}
    function pick(cx,cy){var b=cv.getBoundingClientRect(),x=cx-b.left,y=cy-b.top;for(var i=hits.length-1;i>=0;i--)if(inP(x,y,hits[i].p))return hits[i].g;return 0}
    function rst(){cur=0;tY=DY;tP=DP;tZ=DZ;tX=4;tPy=34;tPz=16;R.classList.remove('zm','rot')}
    function go(id){
      if(cur===id)return rst();var d=LMS[id];if(!d)return;cur=id;
      tX=d.x;tPy=d.y*.68;tPz=d.z;tZ=1.78;tP=.58;tag.textContent=d.nm;
      Q('pos').textContent=d.pos;Q('sub').textContent=d.sub;Q('ttl').textContent=d.ttl;Q('dsc').textContent=d.dsc;R.classList.add('zm');
    }
    vp.onpointerdown=function(e){if(!e.target.closest('button')){drg=1;mv=0;sx=e.clientX;sy=e.clientY;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(vp.setPointerCapture)vp.setPointerCapture(e.pointerId)}};
    window.addEventListener('pointermove',function(e){
      if(drg&&ptrs.has(e.pointerId)){ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptrs.size>1){var ps=Array.from(ptrs.values()),pd=Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y);if(pinch)tZ=Math.max(.75,Math.min(2.2,tZ*pd/pinch));pinch=pd;mv+=8}else{var dx=e.clientX-sx,dy=e.clientY-sy;sx=e.clientX;sy=e.clientY;mv+=Math.abs(dx)+Math.abs(dy);tY-=dx*.008;tP=Math.max(.44,Math.min(1.22,tP+dy*.006))}R.classList.add('rot')}
      else if(e.target===cv){hov=pick(e.clientX,e.clientY);vp.style.cursor=hov?'pointer':'grab'}
    });
    function pointerEnd(e){ptrs.delete(e.pointerId);pinch=0;if(!ptrs.size)drg=0;else{var p=Array.from(ptrs.values())[0];sx=p.x;sy=p.y}}
    window.addEventListener('pointerup',pointerEnd);window.addEventListener('pointercancel',pointerEnd);
    vp.addEventListener('wheel',function(e){e.preventDefault();tZ=Math.max(.75,Math.min(2.2,tZ*(e.deltaY>0?.92:1.08)));R.classList.add('rot')},{passive:false});
    R.onclick=function(e){if(mv>6)return;if(e.target.closest('button'))return rst();if(e.target===cv){var h=pick(e.clientX,e.clientY);h?go(h):(cur&&rst())}};
  });
};
