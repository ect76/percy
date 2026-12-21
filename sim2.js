// Playtest sim that mirrors the real game loop exactly:
// dt per frame ~1/60 (capped 0.05), SPEED 3.2, grab radius 0.45, carry limit 1,
// drop at step < 0.45, 8 socks on steps 2..13 of 14, 40s round, auto strategy:
// carry sock -> go down to drop; else head to nearest ungot sock.
var STEPS = 14, SPEED = 3.2, GRAB_R = 0.45, ROUND = 40, COUNT = 8;

function round(dt){
  var pool = [];
  for (var i = 2; i < STEPS; i++) pool.push(i);
  var socks = [];
  for (var k = 0; k < COUNT; k++){
    var pick = Math.floor(Math.random()*pool.length);
    socks.push(pool.splice(pick,1)[0]);
  }
  var pos = 0, t = 0, carrying = 0, dropped = 0;
  var got = socks.map(function(){ return false; });
  var guard = 0;
  while (dropped < COUNT && t < ROUND && guard++ < 100000){
    // decide direction (auto strategy)
    var dir;
    if (carrying > 0){
      dir = -1; // go down to drop
    } else {
      var target = -1;
      for (var i = 0; i < socks.length; i++){
        if (!got[i] && (target < 0 || socks[i] < socks[target])) target = i;
      }
      dir = socks[target] > pos ? 1 : -1;
    }
    pos += dir * SPEED * dt;
    t += dt;
    if (pos < 0) pos = 0;
    if (pos > STEPS - 1) pos = STEPS - 1;
    // grab
    for (var j = 0; j < socks.length; j++){
      if (!got[j] && carrying < 1 && Math.abs(pos - socks[j]) < GRAB_R){
        got[j] = true; carrying++;
      }
    }
    // drop at the bottom
    if (carrying > 0 && pos < 0.45){
      carrying = 0; dropped++;
    }
  }
  return { won: dropped === COUNT, t: t, socks: dropped };
}

// two frame rates: a fast machine and a slow one (dt capped at 0.05)
[1/60, 0.05].forEach(function(dt){
  var wins = 0, times = [], worst = 0;
  var N = 500;
  for (var n = 0; n < N; n++){
    var r = round(dt);
    if (r.won){ wins++; times.push(r.t); }
    else worst = Math.max(worst, r.socks);
  }
  times.sort(function(a,b){ return a-b; });
  console.log("dt=" + dt.toFixed(3) + ": " + wins + "/" + N + " won" +
    (times.length ? "; win times min " + times[0].toFixed(1) + "s, median " +
      times[Math.floor(times.length/2)].toFixed(1) + "s, worst " +
      times[times.length-1].toFixed(1) + "s" : "") +
    (wins < N ? "; best loss " + worst + "/" + COUNT + " socks" : ""));
});