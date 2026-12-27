const q=selector=>document.querySelector(selector);
const all=[...document.querySelectorAll('.timeline details')];
const expander=q('.toggle-all');
expander.hidden=false;
function sync(){
 const expanded=all.every(item=>item.open);
 expander.textContent=expanded?'收起全部版本':'展开全部版本';
 expander.setAttribute('aria-expanded',String(expanded));
}
for(const item of all)item.addEventListener('toggle',sync);
expander.onclick=()=>{
 const expand=!all.every(item=>item.open);
 for(const item of all)item.open=expand;
 sync();
};
sync();

const scrub=q('#scrub'),btn=q('#run'),blocks=[...document.querySelectorAll('.blocks i')];
let timer=null;
function pause(){
 clearInterval(timer);
 timer=null;
 btn.textContent=scrub.value==='11'?'重播对照过程':scrub.value==='0'?'播放对照过程':'继续回放';
}
function draw(n){
 const count=Math.min(n,10),done=n===11;
 scrub.value=n;
 blocks.forEach((block,index)=>block.classList.toggle('on',index<count));
 q('.batch i').classList.toggle('on',done);
 q('#old').textContent=count+' 次';
 q('#new').textContent=(done?1:0)+' 次';
 const label=done?'退出并确认后，新版合并提交了 10 张。':n?'已下滑 '+n+' 张，新版暂存 '+n+' 张，尚未提交。':'准备开始，两版都没有发出删除请求。';
 q('#phase').textContent=label;
 scrub.setAttribute('aria-valuetext',label+' 旧版 '+count+' 次，新版 '+(done?1:0)+' 次。');
 if(done)pause();
}
btn.onclick=()=>{
 if(timer){pause();return}
 if(scrub.value==='11')draw(0);
 btn.textContent='暂停回放';
 timer=setInterval(()=>draw(Number(scrub.value)+1),680);
};
scrub.oninput=()=>{pause();draw(Number(scrub.value))};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
q('.replay').hidden=false;
draw(11);