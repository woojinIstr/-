import React from 'react';
import {ArrowUpRight, ArrowRight, Plus, Refrigerator, ShoppingBasket, CalendarDays, Sunrise, Sun, Moon, ChevronRight, Leaf, CheckCircle2} from 'lucide-react';
import {dateNow,slotLabels,quantityLabel} from './workspace-client';

export function Brand(){
 return <div className="brand"><svg width="42" height="42" viewBox="0 0 44 44" aria-hidden="true">
 <path fill="#fffbea" d="M6 16C5 2 24-2 31 8C46 9 46 30 36 33C28 47 10 41 9 33C-1 31-1 21 6 16"/>
 <circle cx="22" cy="22" r="11" fill="#ffb725"/><path d="M18 24q4 5 8 0m-8-5v1m8-1v1" stroke="#153b2e" strokeWidth="2" fill="none" strokeLinecap="round"/></svg><strong>다음한끼</strong></div>
}

function Egg({x,y,r}){
 return <g transform={`translate(${x} ${y}) rotate(${r})`}>
  <path d="M-56 10C-80-15-53-53-30-49C-1-76 35-51 36-35C70-35 76 7 54 23C56 54 28 66 2 53C-26 70-63 49-56 10" fill="#ffeca6" stroke="#cc7b30" strokeWidth="3"/>
  <path d="M-51 4C-67-16-46-48-25-44C0-68 30-45 30-29C63-33 69 2 48 19C52 48 23 59 1 46C-29 65-59 37-51 4" fill="#fffdf4"/>
  <circle r="32" cy="3" fill="#ff8e15"/><circle cy="-1" r="30" fill="#ffbf19"/>
  <path d="M-21-6Q-18-17-8-19" fill="none" stroke="#fff2ac" strokeWidth="6" strokeLinecap="round"/>
 </g>
}

export function Skillet(){
 return <svg className="skillet" viewBox="0 0 480 320" aria-hidden="true">
  <defs><pattern id="cloth" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#fff7d8"/><path d="M8 0v32M0 8h32" stroke="#e97341" opacity=".53" strokeWidth="16"/></pattern></defs>
  <g transform="rotate(-15 300 200)"><rect x="188" y="-45" width="195" height="446" rx="7" fill="url(#cloth)"/><path d="M197-40v440m176-440v440" stroke="#a64523" strokeDasharray="4 5" fill="none"/></g>
  <g transform="rotate(-34 225 159)">
   <path d="M345 147H502a17 17 0 0 1 0 34H345" fill="#122d25" stroke="#14271e" strokeWidth="5"/>
   <rect x="381" y="148" width="134" height="26" rx="13" fill="#335448"/>
   <path d="M395 153h94" stroke="#799080" strokeWidth="3" strokeLinecap="round"/>
   <circle cx="220" cy="169" r="140" fill="#bf7422" opacity=".32"/>
   <circle cx="224" cy="160" r="139" fill="#172d26" stroke="#0e221c" strokeWidth="4"/>
   <circle cx="224" cy="156" r="134" fill="#355448" stroke="#557163" strokeWidth="4"/>
   <circle cx="224" cy="156" r="120" fill="#203e35" stroke="#132f26" strokeWidth="3"/>
   <circle cx="330" cy="142" r="5" fill="#9bada1"/><circle cx="330" cy="168" r="5" fill="#9bada1"/>
   <Egg x={163} y={141} r={-12}/><Egg x={273} y={176} r={35}/>
   {[[253,75,23],[220,87,-52],[139,217,12],[175,232,-41],[275,101,50]].map(([x,y,a])=><g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 0Q-32-14-6-43Q20-26 0 0" fill="#93c34f"/><path d="M0 0l-5-33" stroke="#3e722a" strokeWidth="2"/></g>)}
   {[[139,109],[194,178],[283,137],[243,202],[259,163],[181,114],[300,207],[207,136],[118,155],[229,234],[195,83],[269,223],[301,168],[149,169]].map(([x,y])=><g key={x}><rect x={x} y={y} width="10" height="5" rx="1" fill="#449552" transform={`rotate(${x} ${x} ${y})`}/><circle cx={x+5} cy={y+8} r="1.7" fill="#182e22"/></g>)}
  </g>
  {[[67,238,27],[105,275,20],[382,214,23]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y})`}><circle cy="4" r={r} fill="#a73b1f"/><circle r={r} fill="#f3552d"/><path d="M-15-5Q-13-13-6-14" stroke="#ffab7c" strokeWidth="4" strokeLinecap="round" fill="none"/><path d="M4-8l-3-11 8 8 12-3-8 9 3 9-10-7-12 4 6-7-11-6" fill="#276338"/></g>)}
  <path d="M39 140l-18-4m27-16-17-16m36 5-5-20M405 165l17-9m-18 23 22 6" fill="none" stroke="#194331" strokeWidth="4" strokeLinecap="round"/>
 </svg>
}

export function Kitchen({ws,shopping,name,near,expired,openMenuPicker,openQuickStock,openHomeCard}){
 const lots=ws.inventory.filter(l=>!l.archived&&l.quantity>0).sort((a,b)=>(a.expires_on||'9999').localeCompare(b.expires_on||'9999'));
 const today=dateNow(), meals=ws.meals.filter(m=>m.date===today&&m.status==='planned');
 const count=new Set(lots.map(l=>l.ingredient_id)).size;
 const urgent=lots.filter(l=>near(l)||expired(l));
 const date=new Date(today+'T12:00:00').toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'long'});
 return <>
 <section className="kitchen-hero">
  <Skillet/><div className="hero-copy"><div className="today-stamp"><Sun size={17}/>{date}</div>
  <h1 aria-label="오늘 한 끼, 무엇을 먹을까요?">오늘 한 끼,<br/>무엇을 먹을까요?</h1>
  <p>{count?'냉장고 속 재료로 만들 수 있는 메뉴를 찾아보세요.':'냉장고에 있는 재료부터 가볍게 적어보세요.'}</p>
  <button className="btn" type="button" onClick={()=>count?openMenuPicker():openQuickStock(true)}>{count?'한 끼 고르기':'재료 추가하고 메뉴 찾기'}<ArrowRight size={18}/></button></div>
 </section>
 <div className="stats">
 {[[Refrigerator,'보유 식재료',count,'종','inventory'],[CalendarDays,'오늘 예정 식사',meals.length,'끼','meals'],[ShoppingBasket,'장볼 재료',shopping.length,'종','shopping']].map(([Icon,label,n,unit,key])=>
  <button type="button" className="stat stat-link" key={key} onClick={()=>openHomeCard(key)}>
  <i><Icon size={21}/></i><span>{label}</span><strong>{n}<small>{unit}</small></strong><ChevronRight size={17}/></button>)}
 </div>
 <div className="daily-grid">
 <section className="card"><div className="daily-title"><h2>오늘의 식사</h2><button type="button" aria-label="식사 계획 열기" onClick={()=>openHomeCard('meals')}>계획 보기<ArrowUpRight size={16}/></button></div>
 {[[Sunrise,'breakfast'],[Sun,'lunch'],[Moon,'dinner']].map(([Icon,slot])=>{
  const plans=ws.meals.filter(m=>m.date===today&&m.slot===slot&&m.status!=='cancelled');
  return <button type="button" className="slot-row" key={slot} onClick={()=>plans.length?openHomeCard('meals'):openMenuPicker(today,slot)}>
  <Icon size={18}/><b>{slotLabels[slot]}</b>
  {plans.length?<><strong>{plans.map(m=>m.status==='eating_out'?'외식':m.recipe.name+(m.status==='cooked'?' · 완료':'')).join(', ')}</strong><ChevronRight size={16}/></>:<><span>메뉴 고르기</span><Plus size={17}/></>}</button>
 })}
 </section>
 <section className="card"><div className="daily-title"><h2>{urgent.length?'먼저 확인할 재료':'내 냉장고'}</h2><button type="button" onClick={()=>openHomeCard('inventory')}>전체 보기<ArrowUpRight size={16}/></button></div>
 {lots.slice(0,3).map(l=><div className="slot-row" key={l.id}><Leaf size={17}/><b>{name(l.ingredient_id)}</b><span className={expired(l)||near(l)?'due':''}>{expired(l)?'소비기한 지남':l.expires_on?l.expires_on.slice(5).replace('-','/')+'까지':''}</span><strong>{quantityLabel(l)}</strong></div>)}
 {!count&&<p className="muted">등록한 식재료가 없어요. 달걀 2개처럼 수량과 함께 입력해 보세요.</p>}
 <button type="button" className="quick-link" onClick={()=>openQuickStock()}><Plus size={16}/>재료 빠르게 추가</button>
 </section></div></>
}
