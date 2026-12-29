const{chromium}=require('/opt/node22/lib/node_modules/playwright');const{spawn}=require('child_process');
(async()=>{const[,,k,mode]=process.argv,b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),pg=await b.newPage({viewport:{width:1920,height:1080}});
pg.on('pageerror',e=>console.log('ERR',e.message));await pg.goto('file:///tmp/w/a.html');await pg.evaluate(()=>document.fonts.load('700 60px Lem'));
if(mode=='test'){for(const t of process.argv.slice(4)){await pg.evaluate(([k,t])=>frame(k,t),[k,+t]);await pg.screenshot({path:`t_${k}_${t}.jpg`,type:'jpeg',quality:85})}}
else{const f=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-i',k+'.wav','-t','5','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','15','-preset','medium','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-movflags','+faststart',`video_${k}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<150;i++){await pg.evaluate(([k,t])=>frame(k,t),[k,i/30]);const j=await pg.screenshot({type:'jpeg',quality:97});if(!f.stdin.write(j))await new Promise(r=>f.stdin.once('drain',r))}
f.stdin.end();await new Promise(r=>f.on('close',r))}await b.close()})()
