// quick playtest sim: how long does a round take with a carry limit?
var STEPS = 14, SPEED = 3.2, GRAB_R = 0.45, CARRY = 4, COUNT = 8;

function trial(carryMax){
  var pool = [];
  for (var i = 2; i < STEPS; i++) pool.push(i);
  var socks = [];
  for (var k = 0; k < COUNT; k++){
    var pick = Math.floor(Math.random()*pool.length);
    socks.push(pool.splice(pick,1)[0]);
  }
  var pos = 0, t = 0, carried = 0, done = 0;
  var got = socks.map(function(){ return false; });
  var guard = 0;
  while (done < COUNT && guard++ < 100000){
    if (carried >= carryMax && pos < GRAB_R){ // drop at bottom
      carried = 0;
    } else if (pos < GRAB_R){
      // find nearest sock step above
      var target = -1;
      for (var i = 0; i < socks.length; i++){
        if (!got[i] && (target < 0 || socks[i] < socks[target])) target = i;
      }
      if (target < 0) break;
      var dir = socks[target] > pos ? 1 : -1;
      var prev = pos;
      pos += dir * SPEED * 0.02;
      t += 0.02;
      for (var j = 0; j < socks.length; j++){
        if (!got[j] && Math.abs(pos - socks[j]) < GRAB_R && carried < carryMax){
          got[j] = true; carried++; done++;
        }
      }
    } else {
      // walk toward nearest ungot sock below capacity, else go down to drop
      var tgt = -1;
      for (var i = 0; i < socks.length; i++){
        if (!got[i] && (tgt < 0 || socks[i] < socks[tgt])) tgt = i;
      }
      var dest = carried >= carryMax ? 0 : socks[tgt];
      var dir2 = dest > pos ? 1 : -1;
      pos += dir2 * SPEED * 0.02;
      t += 0.02;
      if (pos < 0) pos = 0;
      if (pos > STEPS-1) pos = STEPS-1;
      for (var j2 = 0; j2 < socks.length; j2++){
        if (!got[j2] && Math.abs(pos - socks[j2]) < GRAB_R && carried < carryMax){
          got[j2] = true; carried++; done++;
        }
      }
    }
  }
  return t;
}

[1, 4].forEach(function(c){
  var times = [];
  for (var n = 0; n < 300; n++) times.push(trial(c));
  times.sort(function(a,b){ return a-b; });
  console.log("carry limit " + c + ": min " + times[0].toFixed(1) + "s, median " + times[150].toFixed(1) + "s, worst " + times[299].toFixed(1) + "s");
});