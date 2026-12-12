// Trace the actual arcs in court-ipad.png and court-iphone.png. Their
// vertical centers and endpoints differ from the older generic ellipse.
// A small 0.7%-of-court-width tolerance favors 3PT for taps on/outside
// the visible stroke instead of requiring the statkeeper to tap far away.
export function isThreePoint(x,y,offenseRight=true,profile="iphone"){
  const p=profile==="ipad"
    ?{bx:.943,cy:.466,rx:.256,ry:.360}
    :{bx:.952,cy:.482,rx:.214,ry:.386};
  const dy=y-p.cy;
  if(Math.abs(dy)>=p.ry)return true;
  const arc=p.rx*Math.sqrt(Math.max(0,1-(dy*dy)/(p.ry*p.ry)));
  const baselineToTap=offenseRight?p.bx-x:x-(1-p.bx);
  return baselineToTap>=arc-.007;
}
export function rimZone(x,y,offenseRight=true){const bx=offenseRight?.94:.06,dx=Math.abs(x-bx),dy=y-.5;if(dx>.16||Math.abs(dy)>.18)return null;if(dy<-.055)return"left_finish";if(dy>.055)return"right_finish";return"center_finish"}
export function createEvent(type,payload,state){const map=state.cloudPlayerMap||{};const enrich=id=>id?map[id]||null:null;payload={...payload};if(payload.playerId)payload.cloudPlayerId=payload.cloudPlayerId||enrich(payload.playerId);if(Array.isArray(payload.lineup))payload.cloudLineup=payload.lineup.map(enrich).filter(Boolean);return{id:globalThis.crypto?.randomUUID?.()||String(Date.now()+Math.random()),gameId:state.gameId||null,clientId:state.clientId||"local",type,payload,period:state.period,clockMs:state.clockMs,createdAt:Date.now(),syncState:"local"}}
export function derive(events,roster){const localId=e=>e.payload.playerId||roster.find(r=>r.cloudId&&r.cloudId===e.payload.cloudPlayerId)?.id;const p=Object.fromEntries(roster.map(x=>[x.id,{pts:0,fga:0,fgm:0,threeA:0,threeM:0,ftA:0,ftM:0,reb:0,oreb:0,dreb:0,ast:0,stl:0,blk:0,to:0,pf:0,plusMinus:0}]));let us=0,them=0;for(const e of events){if(e.type==="shot"){const s=p[localId(e)];if(!s)continue;s.fga++;if(e.payload.three)s.threeA++;if(e.payload.made){const pts=e.payload.three?3:2;s.fgm++;s.pts+=pts;if(e.payload.three)s.threeM++;us+=pts;for(const id of e.payload.lineup||[])if(p[id])p[id].plusMinus+=pts}}else if(e.type==="free_throw"){const s=p[localId(e)];if(!s)continue;s.ftA++;if(e.payload.made){s.ftM++;s.pts++;us++;for(const id of e.payload.lineup||[])if(p[id])p[id].plusMinus++}}else if(e.type==="opp_free_throw"){them+=e.payload.made?1:0;if(e.payload.made)for(const id of e.payload.lineup||[])if(p[id])p[id].plusMinus--}else if(e.type==="opp_score"){them+=e.payload.points;for(const id of e.payload.lineup||[])if(p[id])p[id].plusMinus-=e.payload.points}else if(e.type==="score_correction"){if(e.payload.team==="us")us+=e.payload.delta;else them+=e.payload.delta}else if(e.type==="rebound"&&p[localId(e)]){p[localId(e)].reb++;if(e.payload.kind==="offensive")p[localId(e)].oreb++;if(e.payload.kind==="defensive")p[localId(e)].dreb++;}else if(e.type==="steal"&&p[localId(e)])p[localId(e)].stl++;else if(e.type==="block"&&p[localId(e)])p[localId(e)].blk++;else if(e.type==="turnover"&&p[localId(e)])p[localId(e)].to++;else if(e.type==="foul"&&p[localId(e)])p[localId(e)].pf++;else if(e.type==="assist"&&p[localId(e)])p[localId(e)].ast++}return{players:p,us,them}}
