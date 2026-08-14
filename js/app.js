(()=> {
const B=["1-2","3-4","5-6","7-8","9-10","11-12"];
const $=s=>document.querySelector(s);
let S=Object.assign({screen:"home",name:"",grade:"",scores:{},level:{},city:18,progress:{}},CCStorage.load()||{});
if(!S.progress)S.progress={};
function gradeProgress(){
 if(!S.progress[S.grade])S.progress[S.grade]={warehouseCompletedLevels:[],warehouseComplete:false,powerCompletedLevels:[],powerComplete:false,automatonCompletedLevels:[],automatonComplete:false};
 return S.progress[S.grade];
}
let timer=null,E=null,warehouseData=null,powerData=null,automatonData=null,grandData=null;
const labels={warehouse:"WAREHOUSE DISTRICT",power:"POWER LINES",automaton:"AUTOMATON YARD",grand:"GRAND CIRCUIT"};
function save(){CCStorage.save(S)}
function guide(t){$("#guideText").textContent=t}
function render(){
 $("#hud").textContent=S.name?`${S.name} • G${S.grade}`:"COMPETITOR";
 const r=$("#screen");
 if(S.screen==="home")r.innerHTML=`<section class="hero"><div class="panel copy"><div class="eyebrow">CITY SYSTEM RECOVERY • OFFICIAL COMPETITION</div><h1>THE CITY<br>IS OFFLINE.</h1><p>Restore Circuit Commons by mastering three disciplines: Position, Connect and Program. Every official mission is timed and contributes to one final competition result.</p><div class="actions"><button class="cta" data-a="identity">ENTER THE CITY</button><button class="secondary" data-a="how">MISSION BRIEF</button></div></div><div class="panel art"><img src="assets/world/city-hub.svg"></div></section>`;
 else if(S.screen==="how")r.innerHTML=`<section class="panel form"><div class="eyebrow">OFFICIAL MISSION BRIEF</div><h2>NO PRACTICE RUN.</h2><p>You receive the rules, inspect the environment, then solve the official mission yourself. There is no displayed solution. Time, accuracy and efficiency matter.</p><div class="actions"><button class="cta" data-a="identity">CONTINUE</button></div></section>`;
 else if(S.screen==="identity")r.innerHTML=`<section class="panel form"><div class="eyebrow">COMPETITOR REGISTRATION</div><h2>IDENTIFY YOURSELF.</h2><label>Student name</label><input id="name" value="${S.name||""}" maxlength="32" placeholder="Enter name"><label>Grade</label><div class="grades">${B.map(b=>`<button class="grade ${S.grade===b?"on":""}" data-g="${b}">${b}</button>`).join("")}</div><div class="actions"><button class="cta" data-a="launch">ENTER CITY</button></div></section>`;
 else if(S.screen==="hub")r.innerHTML=`<section><div class="head"><div><div class="eyebrow">CIRCUIT COMMONS • CITY HUB</div><h2>RESTORE THE NETWORK</h2><p>City restoration: ${S.city}%</p><div class="meter"><i style="width:${S.city}%"></i></div></div></div><div class="map"><img src="assets/world/city-hub.svg"><button class="district d1 ${S.progress[S.grade]?.warehouseComplete?"done":""}" data-m="warehouse"><b>WAREHOUSE</b><small>${S.progress[S.grade]?.warehouseComplete?"RESTORED":"POSITION"}</small></button><button class="district d2 ${!S.progress[S.grade]?.warehouseComplete?"locked":""} ${S.progress[S.grade]?.powerComplete?"done":""}" data-m="power"><b>POWER GRID</b><small>${S.progress[S.grade]?.powerComplete?"RESTORED":S.progress[S.grade]?.warehouseComplete?"CONNECT":"LOCKED"}</small></button><button class="district d3 ${!S.progress[S.grade]?.powerComplete?"locked":""} ${S.progress[S.grade]?.automatonComplete?"done":""}" data-m="automaton"><b>AUTOMATON YARD</b><small>${S.progress[S.grade]?.automatonComplete?"RESTORED":S.progress[S.grade]?.powerComplete?"PROGRAM":"LOCKED"}</small></button><button class="district core ${!S.progress[S.grade]?.automatonComplete?"locked":""}" data-m="grand"><b>CITY CORE</b><small>${S.scores.grand?"RESTORED":"FINAL CIRCUIT"}</small></button></div></section>`;
 else if(S.screen==="levels")r.innerHTML=`<section class="panel form"><div class="eyebrow">OFFICIAL MISSION</div><h2>${labels[S.mission]}</h2><p>Select an available mission level. Each level is scored independently, but the competition result is one combined score.</p><div class="levels">${
warehouseData[S.grade].map((x,i)=>{
    const completed = S.progress[S.grade]?.warehouseCompletedLevels || [];
    const available =
        i === 0 ||
        completed.includes(i - 1);

    const isCompleted = completed.includes(i);

    return `
        <button
            class="secondary level ${!available ? "locked" : ""}"
            data-l="${i}"
            ${!available ? "disabled" : ""}
            style="display:block;width:100%;text-align:left;margin:8px 0;opacity:${available ? "1" : ".45"}"
        >
            <b>
                LEVEL ${i+1} — ${x.title}
                ${isCompleted ? " ✓ COMPLETED" : !available ? " 🔒 LOCKED" : " 🔓 AVAILABLE"}
            </b>
            <small style="display:block;color:#91a9bd;margin-top:4px">
                ${x.objective} • ${x.time}s
            </small>
        </button>
    `;
}).join("")
}</div><button class="secondary" data-a="hub">BACK TO CITY</button></section>`;
 else if(S.screen==="power-levels")r.innerHTML=`<section class="panel form"><div class="eyebrow">OFFICIAL MISSION</div><h2>${labels.power}</h2><p>Select an available Power Lines mission level. Complete a level to unlock the next.</p><div class="levels">${
(powerData?.levels||[]).filter(x=>x.band===S.grade).map((x,i)=>{
    const completed = S.progress[S.grade]?.powerCompletedLevels || [];
    const available = i===0 || completed.includes(i-1);
    const isCompleted = completed.includes(i);
    return `<button class="secondary level ${!available?"locked":""}" data-p="${i}" ${!available?"disabled":""} style="display:block;width:100%;text-align:left;margin:8px 0;opacity:${available?"1":".45"}"><b>LEVEL ${x.level} — ${x.title}${isCompleted?" ✓ COMPLETED":!available?" 🔒 LOCKED":" 🔓 AVAILABLE"}</b><small style="display:block;color:#91a9bd;margin-top:4px">${x.timeLimit}s • ${x.rows}×${x.cols} network</small></button>`;
}).join("")
}</div><button class="secondary" data-a="hub">BACK TO CITY</button></section>`;
 else if(S.screen==="automaton-levels")r.innerHTML=`<section class="panel form"><div class="eyebrow">OFFICIAL MISSION</div><h2>${labels.automaton}</h2><p>Select an available Automaton Yard mission level. Complete a level to unlock the next.</p><div class="levels">${
(automatonData?.levels||[]).filter(x=>x.band===S.grade).map((x,i)=>{
    const completed = S.progress[S.grade]?.automatonCompletedLevels || [];
    const available = i===0 || completed.includes(i-1);
    const isCompleted = completed.includes(i);
    return `<button class="secondary level ${!available?"locked":""}" data-t="${i}" ${!available?"disabled":""} style="display:block;width:100%;text-align:left;margin:8px 0;opacity:${available?"1":".45"}"><b>LEVEL ${x.level} — ${x.title}${isCompleted?" ✓ COMPLETED":!available?" 🔒 LOCKED":" 🔓 AVAILABLE"}</b><small style="display:block;color:#91a9bd;margin-top:4px">${x.objective} • ${x.timeLimit}s</small></button>`;
}).join("")
}</div><button class="secondary" data-a="hub">BACK TO CITY</button></section>`;
 else if(S.screen==="mission")r.innerHTML=`<section><div class="head"><div><div class="eyebrow">OFFICIAL MISSION • ${S.grade}</div><h2>${labels[S.mission]}</h2><p>${S.levelTitle||""}</p></div><div id="timer" class="timer">--:--</div></div><div class="game"><div class="panel board"><div id="gameArea"></div></div><aside class="panel side"><b id="moveStat">READY</b><p>${S.mission==="warehouse"?"POSITION: move the crate to the target without creating an irreversible state.":S.mission==="power"?"CONNECT: rotate network nodes to restore the required circuit.":S.mission==="automaton"?"PROGRAM: construct and execute an instruction sequence to reach the station.":"GRAND CIRCUIT: bring the three restored systems online."}</p><button class="secondary" data-a="hub">EXIT</button></aside></div></section>`;
 else r.innerHTML=`<section class="panel result"><div class="eyebrow">CIRCUIT COMMONS • FINAL COMPETITION RESULT</div><h2>${S.name}</h2><p>GRADE ${S.grade}</p><div class="score">${CCScore.final(S.scores)}</div><p>FINAL SCORE / 100</p><div class="stats">${["warehouse","power","automaton","grand"].map(k=>`<div class="stat"><b>${S.scores[k]??0}</b>${k.toUpperCase()}</div>`).join("")}</div><div><span class="badge">CITY SAVIOR</span></div><p>Official result: one score combining all missions. No individual mission solution is revealed.</p><button class="cta" onclick="print()">SAVE RESULT</button></section>`;
}
function startMission(m){
 if(m==="power" && !S.progress[S.grade]?.warehouseComplete)
    return guide("Complete all Warehouse missions first.");
 if(m==="automaton"&&!S.progress[S.grade]?.powerComplete)return guide("Stabilize the entire Power Grid first.");
 if(m==="grand"&&!S.progress[S.grade]?.automatonComplete)return guide("Restore all three systems first.");
 S.mission=m;
 if(m==="warehouse"){S.screen="levels";render();return}
 if(m==="power"){
   if(!powerData){
     fetch("data/power-lines.json",{cache:"no-store"}).then(r=>r.json()).then(d=>{powerData=d;S.screen="power-levels";render()}).catch(()=>guide("Power Lines content failed to load."));
   } else {S.screen="power-levels";render()}
   return;
 }
 if(m==="automaton"){
   if(!automatonData){
     fetch("data/automaton.json",{cache:"no-store"}).then(r=>r.json()).then(d=>{automatonData=d;S.screen="automaton-levels";render()}).catch(()=>guide("Automaton Yard content failed to load."));
   } else {S.screen="automaton-levels";render()}
   return;
 }
 launch(m);
}
async function launch(m,level=0){
 S.screen="mission";render();
 const api={guide,complete:finish};
 if(m==="warehouse"){
   const c=warehouseData[S.grade][level]; S.levelTitle=`LEVEL ${level+1} — ${c.title}`; S.level={mission:m,index:level}; render(); E=new WarehouseEngine(c,api); clock(c.time);
 } else if(m==="power"){
   if(!powerData){guide("Loading Power Lines mission data…");render();try{const r=await fetch("data/power-lines.json",{cache:"no-store"});if(!r.ok)throw new Error("Power Lines data failed to load.");powerData=await r.json()}catch(err){console.error(err);guide("Power Lines content failed to load.");return}}
   const levels=powerData.levels.filter(x=>x.band===S.grade);
   const c=levels[Math.min(level,Math.max(0,levels.length-1))]||levels[0];
   if(!c){guide("No Power Lines levels are configured for this grade.");return}
   S.levelTitle=`LEVEL ${c.level} — ${c.title}`;S.level={mission:m,index:level,id:c.id};render();
   if (typeof window.PowerLinesEngine !== "function") {
     console.error("Power Lines engine failed to initialize.");
     guide("Power Lines engine failed to initialize. Refresh the mission.");
     const area=$("#gameArea");
     if(area) area.innerHTML=`<div style="padding:30px;text-align:center;color:#9fb4c6">POWER LINES ENGINE ERROR<br><small>Refresh the page and try again.</small></div>`;
     return;
   }
   try {
     E=new window.PowerLinesEngine($("#gameArea"),c,{onState:state=>{
       const stat=$("#moveStat"); if(stat) stat.textContent=`ROTATIONS ${state.rotations||0}`;
       if(state.type==="complete"){
         finish({moves:state.rotations||1,par:c.parRotations||1});
       }
     }});
     clock(c.timeLimit);
   } catch(err) {
     console.error("Power Lines launch error:", err);
     guide("Power Lines could not start. Check the browser console for the exact error.");
     const area=$("#gameArea");
     if(area) area.innerHTML=`<div style="padding:30px;text-align:center;color:#9fb4c6">POWER LINES FAILED TO START</div>`;
   }
 }
 else if(m==="automaton"){
   if(!automatonData){guide("Loading Automaton Yard mission data…");render();try{const r=await fetch("data/automaton.json",{cache:"no-store"});if(!r.ok)throw new Error("Automaton data failed to load.");automatonData=await r.json()}catch(err){console.error(err);guide("Automaton Yard content failed to load.");return}}
   const levels=automatonData.levels.filter(x=>x.band===S.grade);
   const c=levels[Math.min(level,Math.max(0,levels.length-1))]||levels[0];
   if(!c){guide("No Automaton levels are configured for this grade.");return}
   S.levelTitle=`LEVEL ${c.level} — ${c.title}`;S.level={mission:m,index:level,id:c.id};render();
   if (typeof window.AutomatonEngine !== "function") {
     console.error("Automaton engine failed to initialize.");
     guide("Automaton engine failed to initialize. Refresh the mission.");
     return;
   }
   try {
     E=new window.AutomatonEngine($("#gameArea"),c,{guide,onState:state=>{
       if(state.type==="complete"){finish({moves:state.moves||1,par:c.parCommands||1})}
     }});
     clock(c.timeLimit);
   } catch(err) {
     console.error("Automaton launch error:", err);
     guide("Automaton Yard could not start. Check the browser console for the exact error.");
   }
 }
 else {
   if(!grandData){guide("Loading Grand Circuit mission data…");render();try{const r=await fetch("data/grand-circuit.json",{cache:"no-store"});if(!r.ok)throw new Error("Grand Circuit data failed to load.");grandData=await r.json()}catch(err){console.error(err);guide("Grand Circuit content failed to load.");return}}
   const stages=grandData.bands?.[S.grade];
   if(!stages){guide("No Grand Circuit content is configured for this grade.");return}
   S.levelTitle="Final city activation";S.level={mission:m,index:0};render();
   if (typeof window.GrandCircuitEngine !== "function") {
     console.error("Grand Circuit engine failed to initialize.");
     guide("Grand Circuit engine failed to initialize. Refresh the mission.");
     return;
   }
   try {
     E=new window.GrandCircuitEngine($("#gameArea"),stages,{guide,onState:state=>{
       if(state.type==="complete"){finish({moves:state.moves||1,par:state.par||1})}
     }});
     const totalTime=(stages.warehouse.time||60)+(stages.power.timeLimit||60)+(stages.automaton.timeLimit||60);
     clock(totalTime);
   } catch(err) {
     console.error("Grand Circuit launch error:", err);
     guide("Grand Circuit could not start. Check the browser console for the exact error.");
   }
 }
}
function clock(sec){clearInterval(timer);let left=sec;timer=setInterval(()=>{const t=$("#timer");if(!t)return;left-=.1;t.textContent=`${Math.floor(Math.max(0,left)/60)}:${String(Math.max(0,Math.ceil(left%60))).padStart(2,"0")}`;if(left<45)t.classList.add("warn");if(left<15)t.classList.add("critical");if(left<=0){clearInterval(timer);guide("TIME EXPIRED — official attempt ended.");setTimeout(()=>{S.screen="hub";render()},700)}},100)}
function finish(meta){
 clearInterval(timer);
 window.CCAudio?.playVictory();
 const base=CCScore.eff(meta.moves||1,meta.par||1);
 const timeLeft=parseInt($("#timer")?.textContent?.split(":")[0]||0)*60+parseInt($("#timer")?.textContent?.split(":")[1]||0);
 const score=Math.max(0,Math.min(100,Math.round(base*.75+Math.min(100,timeLeft/3))));
 S.scores[S.mission]=Math.max(S.scores[S.mission]||0,score);
 if(S.mission==="warehouse"){
    const gp = gradeProgress();

    if(!gp.warehouseCompletedLevels.includes(S.level.index)){
        gp.warehouseCompletedLevels.push(S.level.index);
    }

    const totalWarehouseLevels = warehouseData[S.grade].length;
    const allWarehouseComplete = gp.warehouseCompletedLevels.length >= totalWarehouseLevels;

    if(allWarehouseComplete){
        gp.warehouseComplete = true;
        S.city = 40;
        guide("All Warehouse missions restored. The Power Grid is now unlocked.");
    } else {
        S.city = 25;
        guide(`Warehouse Level ${S.level.index + 1} restored. Proceed to the next Warehouse level.`);
    }
}
 if(S.mission==="power"){
    const gp = gradeProgress();

    if(!gp.powerCompletedLevels.includes(S.level.index)){
        gp.powerCompletedLevels.push(S.level.index);
    }

    const totalPowerLevels = (powerData?.levels||[]).filter(x=>x.band===S.grade).length;
    const allPowerComplete = gp.powerCompletedLevels.length >= totalPowerLevels;

    if(allPowerComplete){
        gp.powerComplete = true;
        S.city = 62;
        guide("Power fully restored. The Automaton Yard is now unlocked.");
    } else {
        S.city = 50;
        guide(`Power Lines level ${S.level.index + 1} restored. Proceed to the next Power Lines level.`);
    }
 }
 if(S.mission==="automaton"){
    const gp = gradeProgress();

    if(!gp.automatonCompletedLevels.includes(S.level.index)){
        gp.automatonCompletedLevels.push(S.level.index);
    }

    const totalAutomatonLevels = (automatonData?.levels||[]).filter(x=>x.band===S.grade).length;
    const allAutomatonComplete = gp.automatonCompletedLevels.length >= totalAutomatonLevels;

    if(allAutomatonComplete){
        gp.automatonComplete = true;
        S.city = 82;
        guide("Automation fully restored. The City Core is now unlocked.");
    } else {
        S.city = 70;
        guide(`Automaton level ${S.level.index + 1} restored. Proceed to the next Automaton level.`);
    }
 }
 if(S.mission==="grand"){S.city=100;S.scores.grand=score;S.screen="result";save();render();return}
 save();S.screen="hub";render()
}
document.addEventListener("click",e=>{
 window.CCAudio?.start();
 const a=e.target.closest("[data-a]"); if(a){const x=a.dataset.a;if(x==="identity")S.screen="identity";if(x==="how")S.screen="how";if(x==="launch"){S.name=$("#name").value.trim();if(!S.name||!S.grade){guide("Enter a student name and select a grade.");return}save();S.screen="hub"}if(x==="hub")S.screen="hub";render()}
 const g=e.target.closest("[data-g]");if(g){const nameEl=$("#name");if(nameEl)S.name=nameEl.value;S.grade=g.dataset.g;render()}
 const m=e.target.closest(".district[data-m]");if(m)startMission(m.dataset.m)
 const l=e.target.closest("[data-l]");if(l)launch("warehouse",Number(l.dataset.l));
 const p=e.target.closest("[data-p]");if(p)launch("power",Number(p.dataset.p))
 const t=e.target.closest("[data-t]");if(t)launch("automaton",Number(t.dataset.t))
});
$("#brand").onclick=()=>{S.screen="home";render()};
$("#resetBtn").onclick=()=>{if(confirm("Clear all saved progress on this device and reload?")){localStorage.removeItem(CCStorage.key);location.reload()}};
$("#muteBtn").onclick=()=>{const isMuted=window.CCAudio?.toggle();$("#muteBtn").textContent=isMuted?"🔇 MUTED":"🔊 SOUND"};
if(window.CCAudio?.muted)$("#muteBtn").textContent="🔇 MUTED";
fetch("data/warehouse.json").then(r=>r.json()).then(d=>{warehouseData=d;setTimeout(()=>{$("#loader").remove();$("#app").classList.remove("hide");render()},1200)}).catch(()=>guide("Content data failed to load."));
})();