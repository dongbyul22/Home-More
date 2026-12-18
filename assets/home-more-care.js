(()=>{"use strict";
if(document.querySelector("hm-care-widget"))return;
const host=document.createElement("hm-care-widget");
const root=host.attachShadow({mode:"open"});
root.innerHTML="<style>"+"\n:host{all:initial;--chat-olive:#414c39;--chat-ink:#242923;--chat-muted:#62675e;--chat-canvas:#f8f7f3;--chat-rule:#dedfd7;display:block;position:fixed;right:max(28px,env(safe-area-inset-right));bottom:max(28px,env(safe-area-inset-bottom));z-index:150;font-family:'Apple SD Gothic Neo','Noto Sans KR','Malgun Gothic',sans-serif;color:var(--chat-ink);font-size:14px;line-height:1.6;letter-spacing:-.015em}\n*{box-sizing:border-box} [hidden]{display:none!important} button,textarea{font:inherit} button{cursor:pointer} button:focus-visible,textarea:focus-visible,a:focus-visible{outline:2px solid #92724c;outline-offset:3px} button:disabled{cursor:default;opacity:.6} p,h2,h3{margin:0} svg{display:block;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.launcher{display:flex;align-items:center;justify-content:center;gap:10px;margin-left:auto;border:1px solid rgba(255,255,255,.35);background:var(--chat-olive);color:#fff;height:60px;padding:0 20px;border-radius:100px;box-shadow:0 8px 28px rgba(36,41,35,.2);font-weight:650;font-size:14px;transition:background .2s,transform .2s}.launcher:hover{background:#303a2b;transform:translateY(-2px)}.launcher svg{width:24px;height:24px}.launcher .label{white-space:nowrap}\n.panel{display:flex;flex-direction:column;width:min(368px,calc(100vw - 56px));max-height:min(630px,calc(100vh - 112px));max-height:min(630px,calc(100dvh - 112px));margin-bottom:12px;border:1px solid var(--chat-rule);border-radius:20px;background:#fff;box-shadow:0 18px 64px rgba(36,41,35,.2);overflow:hidden}\n.panel.enter{animation:hm-chat-in .22s cubic-bezier(.2,.65,.3,1) both}@keyframes hm-chat-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}\n.top{background:var(--chat-olive);color:#fff;padding:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex:none}.brand{font-size:12px;font-weight:700;letter-spacing:.12em;color:#e4e7df}.title{font-size:19px;font-weight:700;line-height:1.4;margin-top:4px}.sub{font-size:12px;color:#e4e7df;margin-top:4px}.close{width:40px;height:40px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.35);border-radius:50%;background:transparent;color:white;flex:none}.close svg{width:19px;height:19px}\n.scroll{min-height:0;overflow-y:auto;overscroll-behavior:contain;background:var(--chat-canvas);padding:16px;scrollbar-width:thin}.notice{font-size:12px;color:var(--chat-muted);line-height:1.6;padding:10px 12px;border:1px solid var(--chat-rule);border-radius:8px;margin-bottom:16px;background:#fff}\n.messages{display:flex;flex-direction:column;gap:10px;min-width:0}.sender{font-size:12px;color:var(--chat-muted);margin-bottom:5px}.bubble{border:1px solid var(--chat-rule);background:#fff;padding:12px 14px;border-radius:4px 14px 14px 14px;max-width:100%;font-size:13px;white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal}.user{align-self:flex-end;max-width:94%}.user .bubble{background:var(--chat-olive);color:white;border-color:var(--chat-olive);border-radius:14px 4px 14px 14px}.bot{align-self:flex-start;max-width:96%}\n.quick{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 4px}.chip{font-size:12px;padding:8px 11px;min-height:38px;background:#fff;border:1px solid #c9cec3;border-radius:40px;color:var(--chat-olive);font-weight:600}.chip:hover{background:#e9ede5}\n.draft{margin-top:16px;padding:14px;background:#fff;border:1px solid var(--chat-rule);border-radius:12px;display:grid;gap:10px}.draft h3{font-size:14px;font-weight:700}.draft p{font-size:12px;color:var(--chat-muted);line-height:1.6}.draft textarea{width:100%;min-height:86px;border:1px solid var(--chat-rule);border-radius:8px;resize:vertical;padding:10px;background:#fff;color:var(--chat-ink);font-size:13px}.draft-actions{display:flex;flex-wrap:wrap;gap:6px}.small{min-height:38px;padding:7px 10px;border-radius:8px;border:1px solid var(--chat-rule);background:white;color:var(--chat-ink);font-size:12px;font-weight:650}.small.primary{background:var(--chat-olive);color:#fff;border-color:var(--chat-olive)}.status{min-height:20px;font-size:12px;color:var(--chat-muted)}\n.bottom{padding:12px 16px 14px;background:white;border-top:1px solid var(--chat-rule);flex:none}.composer{display:flex;align-items:flex-end;gap:8px}.composer textarea{display:block;min-width:0;flex:1;border:1px solid var(--chat-rule);border-radius:12px;padding:11px 12px;height:44px;max-height:96px;resize:none;background:#fff;color:var(--chat-ink);font-size:13px;line-height:20px}.send{width:44px;height:44px;display:grid;place-items:center;background:var(--chat-olive);color:#fff;border:0;border-radius:12px;flex:none}.send svg{width:20px;height:20px}.foot{font-size:12px;color:var(--chat-muted);margin-top:8px;line-height:1.4}\n@media(max-width:720px){:host{right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom))}.panel{width:min(368px,calc(100vw - 32px));max-height:calc(100vh - 88px);max-height:calc(100dvh - 88px);border-radius:16px;margin-bottom:10px}.top{padding:16px}.launcher{width:76px;height:50px;padding:0 8px;font-size:13px}.launcher svg{display:none}.scroll{padding:12px}.composer textarea,.draft textarea{font-size:16px}.bottom{padding:10px 12px 12px}}\n@media(max-height:480px){.top{padding:10px 14px}.top .sub{display:none}.panel{max-height:calc(100dvh - 88px)}.bottom{padding:8px 12px}.foot{display:none}}\n@media(prefers-reduced-motion:reduce){.panel.enter{animation:none}.launcher{transition:none}}\n"+"</style>"+"\n<section class=\"panel\" id=\"hm-panel\" role=\"region\" aria-labelledby=\"hm-title\" hidden>\n  <header class=\"top\"><div><p class=\"brand\">HOME &amp; MORE</p><h2 class=\"title\" id=\"hm-title\">자동 FAQ</h2><p class=\"sub\">미리 준비된 답변 · 실시간 상담 미지원</p></div><button type=\"button\" class=\"close\" aria-label=\"자동 FAQ 패널 닫기\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 6 12 12M18 6 6 18\"/></svg></button></header>\n  <div class=\"scroll\">\n    <p class=\"notice\">현재는 자동 안내만 제공하며 운영자 연결 전입니다. 작성한 문의는 이 기기에만 저장할 수 있고 실제 접수되지 않습니다.</p>\n    <div class=\"messages\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions\"></div>\n    <div class=\"quick\" aria-label=\"자주 묻는 질문\">\n      <button class=\"chip\" type=\"button\" data-topic=\"delivery\">배송·설치</button><button class=\"chip\" type=\"button\" data-topic=\"returns\">교환·반품</button><button class=\"chip\" type=\"button\" data-topic=\"products\">상품·소재</button><button class=\"chip\" type=\"button\" data-topic=\"orders\">주문·결제</button><button class=\"chip\" type=\"button\" data-topic=\"inquiry\">문의 초안 작성</button>\n    </div>\n    <section class=\"draft\" hidden aria-labelledby=\"hm-draft-title\"><h3 id=\"hm-draft-title\">문의 초안 작성</h3><p>개인정보(이름, 연락처, 주소 등)는 입력하지 마세요. 운영자에게 전송되지 않습니다.</p><label for=\"hm-draft\" style=\"font-size:12px;font-weight:600\">문의 내용</label><textarea id=\"hm-draft\" maxlength=\"1000\" placeholder=\"궁금한 점을 적어 주세요.\"></textarea><div class=\"draft-actions\"><button class=\"small primary\" type=\"button\" data-draft=\"save\">기기에 저장</button><button class=\"small\" type=\"button\" data-draft=\"copy\">내용 복사</button><button class=\"small\" type=\"button\" data-draft=\"clear\">삭제</button></div><p class=\"status\" role=\"status\"></p></section>\n  </div>\n  <footer class=\"bottom\"><form class=\"composer\"><textarea rows=\"1\" maxlength=\"500\" aria-label=\"궁금한 점 입력\" placeholder=\"궁금한 점을 입력하세요.\"></textarea><button type=\"submit\" class=\"send\" aria-label=\"자동 도우미에게 질문\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 19 0-14m-6 6 6-6 6 6\"/></svg></button></form><p class=\"foot\">AI 상담이 아닌 정해진 FAQ 기반 안내입니다.</p></footer>\n</section>\n<button type=\"button\" class=\"launcher\" aria-label=\"자동 FAQ 열기\" aria-expanded=\"false\" aria-controls=\"hm-panel\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 11.2a8.8 8.8 0 0 1-9.2 8.5 11 11 0 0 1-2.9-.6L4 21l1.5-4.2A8 8 0 0 1 3 11.2C3 6.5 7 3 12 3s9 3.5 9 8.2Z\"/><path d=\"M8 11.5h.01M12 11.5h.01M16 11.5h.01\" stroke-width=\"2.5\"/></svg><span class=\"label\">자동 FAQ</span></button>";
document.body.append(host);
const $=s=>root.querySelector(s), $$=s=>Array.from(root.querySelectorAll(s));
const panel=$(".panel"), launcher=$(".launcher"), scroll=$(".scroll"), log=$(".messages"), composer=$(".composer"), input=$(".composer textarea"), draft=$(".draft"), draftText=$("#hm-draft"), status=$(".status"), key="home-more-care-draft-v1";
const faq={"delivery":["배송·설치가 궁금해요.","배송 가능 지역, 일정, 배송비와 설치·반입 조건은 아직 확정되지 않았어요. 대형 가구는 현관과 엘리베이터의 폭을 미리 확인하면 도움이 됩니다.","배송·설치 안내 보기","#support-delivery"],"returns":["교환·반품이 궁금해요.","교환·반품 기간, 회수 비용과 환불 조건은 실제 판매 시작 전 확정 예정입니다. 현재 주문 또는 반품 접수는 지원하지 않아요.","교환·반품 안내 보기","#support-returns"],"products":["상품·소재가 궁금해요.","소파, 사이드 테이블, 조명, 테이블웨어를 공간별로 탐색하고 비교할 수 있어요. 현재 상품의 가격과 실측 규격은 미확정입니다.","상품 탐색하기","#collection"],"orders":["주문·결제가 궁금해요.","HOME & MORE는 현재 디자인 콘셉트 사이트입니다. 실제 주문·결제·배송 조회는 지원하지 않아요.","주문·결제 안내 보기","#support-orders"]};
function say(role,content,link){
 const wrap=document.createElement("div");wrap.className=role;
 if(role==="bot"){const name=document.createElement("p");name.className="sender";name.textContent="HOME & MORE 자동 FAQ";wrap.append(name);}
 const bubble=document.createElement("p");bubble.className="bubble";bubble.textContent=content;wrap.append(bubble);
 if(link){const a=document.createElement("a");a.textContent=link[0]+" ↗";a.href=link[1];a.className="chip";a.style.cssText="display:inline-block;text-decoration:none;margin-top:8px";a.addEventListener("click",event=>{
   if(event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();setOpen(false,false);
   document.dispatchEvent(new CustomEvent("hm:navigate",{detail:link[1].slice(1)}));
 });wrap.append(a);}
 log.append(wrap);while(log.children.length>30)log.firstElementChild.remove();
}
function scrollEnd(){scroll.scrollTop=scroll.scrollHeight;}
function showDraft(initial=""){
 draft.hidden=false;
 if(initial&&!draftText.value.trim())draftText.value=initial.slice(0,1000);
 status.textContent="아직 제출되지 않은 초안입니다.";
 scrollEnd();draftText.focus({preventScroll:true});
}
try{const saved=localStorage.getItem(key);if(saved)draftText.value=saved.slice(0,1000);}catch{}
function topicFor(value){
 if(/상담원|직원|연락|문의\s*(남|작성|접수)|사람/.test(value))return "inquiry";
 if(/환불|반품|교환|취소/.test(value))return "returns";
 if(/배송|설치|조립|반입|도착|택배/.test(value))return "delivery";
 if(/주문|결제|카드|결제오류/.test(value))return "orders";
 if(/상품|소재|제품|가격|재고|사이즈|치수|크기|가구|소파|컵|조명|테이블|색상|관리/.test(value))return "products";
 return null;
}
function respond(topic,value){
 if(topic==="inquiry"){say("bot","궁금한 내용을 문의 초안으로 작성할 수 있어요. 지금은 운영자에게 전송되지 않으므로 개인정보를 입력하지 말아 주세요.");showDraft();return;}
 if(topic&&faq[topic]){const item=faq[topic];say("bot",item[1],item.slice(2));}
 else{say("bot","현재 도우미가 답변할 수 없는 질문이에요. 아래 문의 초안에 질문을 남겨 두거나 자주 묻는 질문을 선택해 주세요.");showDraft(value);}
 if(draft.hidden)log.lastElementChild?.scrollIntoView({block:"nearest"});else scrollEnd();
}
let returnTo=null;
function setOpen(open,focus=true){
 if(open && panel.hidden) returnTo=document.activeElement;
 document.body.classList.toggle("hm-care-open",open);
 panel.hidden=!open;launcher.setAttribute("aria-expanded",String(open));launcher.setAttribute("aria-label",open?"자동 FAQ 닫기":"자동 FAQ 열기");
 if(open){panel.classList.remove("enter");void panel.offsetWidth;panel.classList.add("enter");if(focus)$(".close").focus({preventScroll:true});}
 else if(focus) {
   const target=returnTo?.matches('[data-action="open-faq"]')?returnTo:launcher;
   target.focus({preventScroll:true});
 }
}
say("bot","안녕하세요, HOME & MORE입니다. 공간을 완성하기 위한 상품과 구매 준비에 대해 무엇이 궁금하신가요?");
document.addEventListener("hm:open",()=>setOpen(true));
document.addEventListener("click",e=>{if(!panel.hidden && !e.composedPath().includes(host) && !e.target.closest('[data-action="open-faq"]'))setOpen(false,false);});
window.addEventListener("popstate",()=>setOpen(false,false));
launcher.addEventListener("click",()=>setOpen(panel.hidden));
$(".close").addEventListener("click",()=>setOpen(false));
root.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){e.stopPropagation();setOpen(false);}});
$$("[data-topic]").forEach(b=>b.addEventListener("click",()=>{const t=b.dataset.topic;say("user",t==="inquiry"?"문의 내용을 남기고 싶어요.":faq[t][0]);respond(t,"");}));
composer.addEventListener("submit",e=>{e.preventDefault();const value=input.value.trim();if(!value)return;input.value="";say("user",value);respond(topicFor(value),value);if(draft.hidden)input.focus({preventScroll:true});});
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();composer.requestSubmit();}});
$$("[data-draft]").forEach(b=>b.addEventListener("click",async()=>{const action=b.dataset.draft,value=draftText.value.trim();
 if(action==="clear"){draftText.value="";try{localStorage.removeItem(key);status.textContent="작성한 문의 초안을 삭제했습니다.";}catch{status.textContent="입력 내용을 지웠습니다. 브라우저 저장소 접근은 제한되어 있습니다.";}return;}
 if(!value){status.textContent="문의 내용을 먼저 입력해 주세요.";draftText.focus();return;}
 if(action==="save"){try{localStorage.setItem(key,value);status.textContent="이 기기에만 저장되었습니다. 실제 접수된 문의가 아닙니다.";}catch{status.textContent="브라우저 저장이 제한되어 있습니다. 내용 복사를 이용해 주세요.";}}
 if(action==="copy"){try{await navigator.clipboard.writeText(value);status.textContent="내용을 복사했습니다. 운영자에게 전송되지 않았습니다.";}catch{draftText.focus();draftText.select();status.textContent="내용을 선택했습니다. 직접 복사해 주세요.";}}
}));
})();