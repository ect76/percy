// Quick check: does the widened grab radius at high time scales (test hook)
// keep the round representative? Mirrors the game loop with
// grabR = max(0.45, SPEED * dt * timeScale), like index.html now does.
var STEPS = 14, SPEED = 3.2, ROUND = 40, COUNT = 8;

function round(dt, ts){
  var pool = [];
  for (var i = 2; i < STEPS; i++) pool.push(i);
  var socks = [];
  for (var k = 0; k < COUNT; k++){
    var pick = Math.floor(Math.random()*pool.length);
    socks.push(pool.splice(pick,1)[0]);
  }
  var grabR = Math.max(0.45, SPEED * dt * ts);
  var pos = 0, t = 0, carrying = 0, dropped = 0;
  var got = socks.map(function(){ return false; });
  var guard = 0;
  while (dropped < COUNT && t < ROUND && guard++ < 100000){
    var dir;
    if (carrying > 0){
      dir = -1;
    } else {
      var target = -1;
      for (var i = 0; i < socks.length; i++){
        if (!got[i] && (target < 0 || socks[i] < socks[target])) target = i;
      }
      dir = socks[target] > pos ? 1 : -1;
    }
    pos += dir * SPEED * dt * ts;
    t += dt * ts;
    if (pos < 0) pos = 0;
    if (pos > STEPS - 1) pos = STEPS - 1;
    for (var j = 0; j < socks.length; j++){
      if (!got[j] && carrying < 1 && Math.abs(pos - socks[j]) < grabR){
        got[j] = true; carrying++;
      }
    }
    if (carrying > 0 && pos < 0.45){
      carrying = 0; dropped++;
    }
  }
  return { won: dropped === COUNT, t: t, socks: dropped };
}

[16, 24].forEach(function(ts){
  [1/60, 0.05].forEach(function(dt){
    var wins = 0, times = [], worst = 0, N = 500;
    for (var n = 0; n < N; n++){
      var r = round(dt, ts);
      if (r.won){ wins++; times.push(r.t); }
      else worst = Math.max(worst, r.socks);
    }
    times.sort(function(a,b){ return a-b; });
    console.log("ts=" + ts + " dt=" + dt.toFixed(3) + ": " + wins + "/" + N + " won" +
      (times.length ? "; win times min " + times[0].toFixed(1) + "s, median " +
        times[Math.floor(times.length/2)].toFixed(1) + "s, worst " +
        times[times.length-1].toFixed(1) + "s" : "") +
      (wins < N ? "; best loss " + worst + "/" + COUNT + " socks" : ""));
  });
});