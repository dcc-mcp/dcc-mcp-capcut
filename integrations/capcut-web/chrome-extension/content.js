(() => {
  if (window.__YSL_CAPCUT_BRIDGE__) return;
  window.__YSL_CAPCUT_BRIDGE__ = true;
  const visible = el => {
    const s=getComputedStyle(el), r=el.getBoundingClientRect();
    return s.display!=="none" && s.visibility!=="hidden" && r.width>0 && r.height>0;
  };
  const norm = s => (s||"").replace(/\\s+/g," ").trim();
  const labelOf = el => norm(el.getAttribute("aria-label") || el.innerText || el.title || el.getAttribute("placeholder") || "");
  const blocked = /delete|remove|publish|export|download|share|invite|payment|purchase|subscribe|upgrade|logout|log out|discard|overwrite|replace|confirm|submit|send|buy|billing/i;
  const inspect = () => ({
    ok:true, page:location.href, title:document.title, inspectedAt:new Date().toISOString(),
    buttons:[...document.querySelectorAll("button,[role=button]")].filter(visible).slice(0,120).map(el=>({label:labelOf(el),disabled:!!el.disabled||el.getAttribute("aria-disabled")==="true"})).filter(x=>x.label),
    fields:[...document.querySelectorAll("input,textarea,select,[contenteditable=true]")].filter(visible).slice(0,60).map(el=>({tag:el.tagName.toLowerCase(),label:norm(el.getAttribute("aria-label")||el.getAttribute("placeholder")||el.labels?.[0]?.innerText),type:el.type||"",value:el.tagName==="SELECT"?(el.selectedOptions[0]?.text||""):undefined,options:el.tagName==="SELECT"?[...el.options].slice(0,40).map(o=>o.text):undefined})),
    note:"Inspection reads visible page controls only; it does not access CapCut private APIs."
  });
  const findUnique = (selector,label,kind) => {
    const matches=[...document.querySelectorAll(selector)].filter(visible).filter(el=>norm(kind==="button"?labelOf(el):(el.getAttribute("aria-label")||el.getAttribute("placeholder")||el.labels?.[0]?.innerText)) .toLocaleLowerCase()===norm(label).toLocaleLowerCase());
    return matches.length===1?{el:matches[0]}:{error:matches.length?"Ambiguous exact label; no action taken.":"No unique visible control found."};
  };
  const runOne = a => {
    if(!a||typeof a!=="object"||typeof a.label!=="string"||!a.label.trim()) return {ok:false,error:"Each action needs a non-empty exact label."};
    if(a.type==="click"){
      if(blocked.test(a.label)) return {ok:false,error:"Potentially consequential control blocked."};
      const f=findUnique("button,[role=button]",a.label,"button"); if(f.error)return {ok:false,error:f.error};
      if(f.el.disabled||f.el.getAttribute("aria-disabled")==="true")return {ok:false,error:"Control is disabled."};
      f.el.click(); return {ok:true,type:a.type,label:a.label};
    }
    if(a.type==="fill"){
      if(typeof a.value!=="string")return {ok:false,error:"fill requires a string value."};
      const f=findUnique("input:not([type=file]),textarea,[contenteditable=true]",a.label,"field"); if(f.error)return {ok:false,error:f.error};
      const el=f.el;
      if(el.isContentEditable){el.focus();el.textContent=a.value;el.dispatchEvent(new InputEvent("input",{bubbles:true,inputType:"insertText",data:a.value}));}
      else {const p=el.tagName==="TEXTAREA"?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;const setter=Object.getOwnPropertyDescriptor(p,"value")?.set;setter?setter.call(el,a.value):el.value=a.value;el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));}
      return {ok:true,type:a.type,label:a.label};
    }
    if(a.type==="select"){
      if(typeof a.value!=="string")return {ok:false,error:"select requires the exact visible option text in value."};
      const f=findUnique("select",a.label,"field");if(f.error)return {ok:false,error:f.error};
      const opts=[...f.el.options].filter(o=>norm(o.text).toLocaleLowerCase()===norm(a.value).toLocaleLowerCase());
      if(opts.length!==1)return {ok:false,error:"Option text is missing or ambiguous; no action taken."};
      f.el.value=opts[0].value;f.el.dispatchEvent(new Event("input",{bubbles:true}));f.el.dispatchEvent(new Event("change",{bubbles:true}));
      return {ok:true,type:a.type,label:a.label,value:a.value};
    }
    if(a.type==="scroll"){
      const f=findUnique("button,[role=button],input,textarea,select,[contenteditable=true]",a.label,"button");
      if(f.error)return {ok:false,error:f.error};
      f.el.scrollIntoView({behavior:"smooth",block:"center"});return {ok:true,type:a.type,label:a.label};
    }
    return {ok:false,error:"Supported actions: click, fill, select, scroll."};
  };
  const run = action => {
    const steps=Array.isArray(action?.steps)?action.steps:[action];
    if(!steps.length||steps.length>8)return {ok:false,error:"Provide between 1 and 8 steps."};
    const results=[];
    for(const step of steps){const result=runOne(step);results.push(result);if(!result.ok)break;}
    return {ok:results.length===steps.length&&results.every(x=>x.ok),results};
  };
  chrome.runtime.onMessage.addListener((msg,_sender,reply)=>{
    if(msg?.type==="YSL_INSPECT_PAGE")reply(inspect());
    if(msg?.type==="YSL_RUN_ACTION")reply(run(msg.action));
  });
})();