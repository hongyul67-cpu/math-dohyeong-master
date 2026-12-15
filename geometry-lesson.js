/* 설명 장의 도형과 문항을 교사·학생·인쇄 화면이 함께 쓴다. */
(()=>{
'use strict';
const host=document.querySelector('#slides .slide'),head=host.querySelector('h3');
const body=host.querySelector('#slideBody,#bodyText'),ask=host.querySelector('#prompt,#question,#slideAsk');
const config=[
 {
  "open": "점의 위치를 정할 때 어느 축부터 읽을까요?",
  "name": "좌표가 표시된 작업대 그림",
  "question": "두 수의 자리를 바꾸면 같은 점일까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. x와 y의 순서"
 },
 {
  "open": "K는 원점의 어느 쪽에 있을까요?",
  "name": "부호와 위치 점검표",
  "question": "K는 몇 사분면에 있으며 축 위의 점은 어떻게 분류할까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 가로와 세로의 부호"
 },
 {
  "open": "화살표는 어느 점에서 출발합니까?",
  "name": "축별 변화량 계산지",
  "question": "P와 Q를 반대로 읽으면 두 변화량의 부호는 어떻게 될까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 도착 좌표에서 뺀 값"
 },
 {
  "open": "두 점을 가로와 세로로 이으면 어떤 삼각형이 될까요?",
  "name": "직선거리 풀이 그림",
  "question": "P와 Q를 이은 빗변은 몇 m입니까? 한 칸은 1 m입니다.",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 직각삼각형의 두 변"
 },
 {
  "open": "도면 한 칸을 실제 거리로 어떻게 바꿀까요?",
  "name": "좌표와 거리 풀이 파일(초안)",
  "question": "두 점 사이의 거리가 그대로인 까닭을 설명해 보세요.",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 변화량의 제곱"
 },
 {
  "open": "눈으로 먼저 한가운데 점을 골라 보세요.",
  "name": "중점 예상·확인 그림",
  "question": "눈으로 찍은 중점의 좌표는 무엇입니까?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 두 끝점에서 중점까지의 칸 수"
 },
 {
  "open": "두 점에서 평균을 낼 좌표끼리 짝지어 보세요.",
  "name": "좌표별 평균 계산 기록",
  "question": "가로와 세로를 각각 절반씩 이동해도 같은 중점이 나옵니까?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 두 좌표를 따로 계산한 식"
 },
 {
  "open": "A와 B 중 움직이지 않는 점은 어디일까요?",
  "name": "끝점·중점 이동 비교표",
  "question": "왜 6칸이 아니라 3칸일까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 움직인 점과 고정한 점의 차이"
 },
 {
  "open": "점 B의 이동을 두 축으로 나눠 보세요.",
  "name": "대각선 이동 관찰 기록",
  "question": "두 이동을 더해 「3칸」처럼 한 수로 쓰면 방향을 알 수 있을까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 가로와 세로 이동의 방향"
 },
 {
  "open": "왼쪽과 위쪽 중 어느 이동량에 음수를 쓸까요?",
  "name": "예상·실제 중점 설명 파일(초안)",
  "question": "예상과 확인 결과가 다르면 어느 칸을 고쳐야 할까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 바꿔야 할 축의 부호"
 },
 {
  "open": "눈금점 두 곳을 골라 가로부터 세어 보세요.",
  "name": "두 점과 기울기 계산표",
  "question": "다른 두 눈금점을 골라도 기울기가 같을까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 다른 두 점의 변화량 비"
 },
 {
  "open": "직선과 y축이 만나는 점을 골라 보세요.",
  "name": "직선의 식과 대입 검산",
  "question": "두 눈금점을 각각 대입한 등식은 무엇입니까?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 좌표를 대입한 좌변과 우변"
 },
 {
  "open": "두 직선이 같은 방향으로 기울어 있나요?",
  "name": "두 직선 대조 그림",
  "question": "세로로만 옮긴다면 어느 쪽으로 몇 칸 옮겨야 두 번째 직선이 될까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 두 절편의 차이"
 },
 {
  "open": "중심에서 가장자리까지 몇 칸인가요?",
  "name": "중심·반지름 표시도",
  "question": "중심 x가 −2인데 식에는 왜 +2가 들어갈까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 중심 좌표를 뺀 식"
 },
 {
  "open": "P는 원의 안과 밖 중 어디에 있을까요?",
  "name": "점 위치 판정표",
  "question": "안쪽 점도 이 등식을 만족할까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 대입값과 반지름 제곱의 비교"
 },
 {
  "open": "P가 놓인 도형을 모두 고르세요.",
  "name": "직선·원 식과 그래프 대조 파일(초안)",
  "question": "P(1, 1)은 예제의 어떤 도형 위에 놓이나요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 직선과 원 각각의 대입값"
 },
 {
  "open": "실선과 원형 검사 범위를 함께 만족하는 점을 고르세요.",
  "name": "수식·그래프 최종 검산지",
  "question": "그림에서 선들이 겹쳐 보이면 어떤 계산이 두 조건의 공통점인지 확인해 줄까요?",
  "evidence": "그림에서 확인한 근거를 적어 보세요. 직선식의 등호와 원형 범위의 부등호"
 }
];
const xy=(x,y)=>[166+x*22,144-y*22],c='#16599d',m='#ab4913',g='#137766';
function figure(n){
 let shapes='',marks='';
 const line=(x,y,u,v,stroke=c,dash='',size=3)=>{
  const [a,b]=xy(x,y),[h,k]=xy(u,v);
  shapes+='<path d="M'+a+' '+b+'L'+h+' '+k+'" fill="none" stroke="'+stroke+'" stroke-width="'+size+'" stroke-dasharray="'+dash+'"/>';
 };
 const text=(x,y,t,fill='#143148',size=15)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="600" fill="'+fill+'">'+t+'</text>';
 const point=(x,y,name,fill=c,dx=7,dy=-9)=>{
  const [a,b]=xy(x,y);marks+='<circle cx="'+a+'" cy="'+b+'" r="5.5" fill="'+fill+'" stroke="white" stroke-width="1.5"/>'+text(a+dx,b+dy,name,fill,16);
 };
 const circle=(x=-2,y=1,r=3)=>{const [a,b]=xy(x,y);shapes+='<circle cx="'+a+'" cy="'+b+'" r="'+(22*r)+'" stroke="'+g+'" fill="none" stroke-width="3" stroke-dasharray="6 3"/>';point(x,y,'C',g,-20,-8)};
 for(let i=-6;i<=6;i++){
  const color=i===0?'#355d73':'#cedde5';
  line(-6,i,6,i,color,'',i?1:1.8);line(i,-6,i,6,color,'',i?1:1.8);
  if(i!==0&&i%2===0)marks+=text(162+i*22,161,i,'#405461',12)+text(144,149-i*22,i,'#405461',12);
 }
 marks+=text(303,148,'x')+text(173,15,'y');
 let note;
 switch(n){
  case 6:case 7:{
   let [a,b,f,h,x,y]=n===6?[-3,-2,3,2,0,0]:[-3,4,5,-2,1,1];
   line(a,b,f,h);line(a,b,x,b,g,'4 4');line(x,b,x,y,g,'4 4');
   point(a,b,'P');point(f,h,'Q');point(x,y,'M',m,8,22);
   note=n===6?['두 끝점의 한가운데','P (−3, −2)     Q (3, 2)','가로 6칸 · 세로 4칸','P에서 오른쪽 3칸','위로 2칸 이동']:['두 좌표의 평균','P (−3, 4)     Q (5, −2)','가로 (−3 + 5) ÷ 2','세로 (4 − 2) ÷ 2','M (1, 1)'];break;
  }
  case 8:case 9:case 10:{
   const [dx,dy]=n===8?[-6,0]:n===9?[2,4]:[-2,4];
   const [a,b,x,y]=n===8?[-2,1,2,3]:n===10?[-4,-3,2,1]:[-4,-4,2,0];
   let u=(a+x)/2,v=(b+y)/2;
   line(a,b,x,y);line(a,b,x+dx,y+dy,m);
   line(x,y,x+dx,y+dy,g,'5 3');line(u,v,u+dx/2,v+dy/2,g,'5 3');
   point(a,b,'A',c,-17,20);point(x,y,'B');point(u,v,'M',c,6,20);
   point(x+dx,y+dy,'B′',m,-20,-10);point(u+dx/2,v+dy/2,'M′',m,-29,-8);
   note=['A는 고정','파랑 · 이동 전 AB','주황 · 이동 뒤 AB′','B 이동 ('+dx+', '+dy+')','M 이동 ('+dx/2+', '+dy/2+')'];break;
  }
  case 11:case 12:{
   const k=n===11?-1:2;
   line((-6-k)/2,-6,(6-k)/2,6);let a=n===11?-1:0,b=n===11?-3:2,x=n===11?2:1,y=n===11?3:4;
   line(a,b,x,b,m,'5 4');line(x,b,x,y,m,'5 4');point(a,b,'P',c,-19,-8);point(x,y,'Q');
   note=n===11?['두 눈금점의 변화량','P (−1, −3)    Q (2, 3)','오른쪽 3칸','위로 6칸','기울기 6 ÷ 3']:['직선 y = 2x + 2','P (0, 2)     Q (1, 4)','가로 1칸 · 세로 2칸','x = 0일 때 y = 2','x = 1일 때 y = 4'];break;
  }
  case 13:
   line(-6,-4,6,2);line(-6,-1,6,5,m);line(2,0,2,3,g,'5 3');
   point(2,0,'P',c,6,20);point(2,3,'P′',m);
   note=['두 직선의 기울기','파랑  y = ½x − 1','주황  y = ½x + 2','P (2, 0) → P′ (2, 3)','세로 위치 비교'];break;
  case 14:case 15:case 16:
   circle();line(-2,1,1,1,m,'4 3');if(n===16)line(-4,-6,2,6);
   point(1,n===15?3:1,'P',m);
   note=['중심 C (−2, 1)','(x + 2)² + (y − 1)² = 9','반지름 3',n===15?'P (1, 3)':'P (1, 1)',n===14?'중심에서 오른쪽으로':n===15?'대입값과 9 비교':'직선 y = 2x + 2'];break;
  case 17:
   circle(1,0,2);line(-6,-5,5,6);point(-1,0,'A',m,-17,-9);point(2,3,'B',m);point(1,-2,'D',m,8,19);
   note=['검사점 세 곳','직선 y = x + 1','원 (x − 1)² + y² = 4','A (−1, 0)   B (2, 3)','D (1, −2)'];break;
 }
 return '<svg viewBox="0 0 568 290" role="img" aria-label="'+note.join(' · ')+'" style="max-width:710px;width:100%;height:auto;display:block;margin:auto;background:#fff">'+shapes+marks+'<rect x="321" y="13" width="240" height="262" rx="12" fill="#edf5f8"/>'+note.map((v,i)=>text(336,56+i*43,v,i? '#153950':'#005d56',i?17:20)).join('')+'</svg>';
}

const fig=host.querySelector('#slideFig')||document.createElement('figure');
if(!fig.isConnected)body.after(fig);
fig.style.cssText='margin:10px auto;max-width:730px';
const review=document.createElement('details'),sum=document.createElement('summary');
sum.textContent='같이 복습하자';sum.style.cssText='font-weight:bold;cursor:pointer;padding:9px;background:#d0ebe8;color:#104945;border-radius:5px';
ask.before(review);review.append(sum,ask);
const opener=document.createElement('p');
opener.style.cssText='color:#173d62;font-weight:700';
head.after(opener,fig);
const unit=document.createElement('nav');
unit.style.cssText='margin:12px auto;display:flex;flex-wrap:wrap;gap:10px';
const makeLink=(text,url)=>{const a=document.createElement('a');a.textContent=text;a.href=url;return a};
document.getElementById('slides').append(unit);
function refresh(){
 const n=parseInt(head.textContent),group=n<6?1:n<11?2:3,first=[1,6,11][group-1],last=[5,10,17][group-1];
 const {open,question,evidence,name}=config[n-1],num=String(n).padStart(2,'0');
 review.open=false;
 opener.textContent=open;
 if(n>5)fig.innerHTML=figure(n);
 const challenge=document.createElement('p');challenge.textContent=question;
 review.querySelectorAll('.geo-extra').forEach(e=>e.remove());
 if(!ask.textContent.includes(question)){challenge.className='geo-extra';review.append(challenge)}
 const url=new URL(location.href);
 url.search='';url.searchParams.set('w',n);url.hash='slides';
 const application=group===2?'#report':'#assignment';
 const common='handout/class-w'+num+'.html',items=[
 {label:'응용 · '+name,url:'handout/w'+num+'.html'},
 {label:'응용 · 짝 실습과 교사 시범',url:common+'#practice'},
 {label:'응용 · 단원 보충지 '+group,url:'handout/m'+group+'-plus.html'},
 {label:group===2?'응용 · 중점 이동 실험':'응용 · 파일 과제',url:'?w='+n+application},
 {label:'응용 · 주제별 자습 화면',url:'index.html'}];
 if(group!==2)items.push({label:'응용 · 기존 인쇄 학습지',url:'?w='+n+'#worksheet'});
 unit.replaceChildren(makeLink('교사 진행표 · 짝 활동',common+'#guide'),makeLink('단원 끝 · 형성평가 '+(last-first+1)+'장','handout/class-w'+String(first).padStart(2,'0')+'.html?assessment=1'));
 for(const a of unit.children){a.target='_blank';a.rel='noopener'}
 host.querySelectorAll('.slide-activity-nav').forEach(e=>e.remove());
 const title=head.textContent;
 const source=[fig,body,ask];
 if(window.SlideActivity)window.SlideActivity.mount({title,source,questions:[ask.textContent.includes(question)?'위 질문에 대한 답을 적으세요.':question,evidence],key:'geometry-'+n,current:true,course:'수학 도형의 방정식',unit:title,url:url.href,items,anchor:review,where:'afterend'});
}
document.getElementById('prev').addEventListener('click',refresh);
document.getElementById('next').addEventListener('click',refresh);
refresh();
})();