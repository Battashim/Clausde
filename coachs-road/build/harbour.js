,
{id:"harbour",name:"Three Harbours",pos:["all","mid","att"],theme:"Game intelligence",n:"8 (4 v 4)",area:"30 × 20 m",time:"15 min",age:"U7 – U12",
 coerver:"Lots of touches for the wide players, who get space to dribble 1v1.",ekkono:"Perception: the free player is wide, not in the crowd.",
 fixes:["swarm","movement","scan"],
 fun:"The pitch is a sea with three harbours. A goal after the ball docks in a side harbour = 2 points. Count the 2-point goals out loud.",
 setup:"Split the pitch into three long lanes with cones: two side harbours and the middle sea. 4 v 4, one mini-goal at each end. Each team keeps one player in each side harbour.",
 how:["Each team keeps one player in each side harbour; the other two play in the middle.","Side players can't leave their harbour; middle players can go anywhere.","A goal = 1 point. A goal after the ball has been in a side harbour = 2 points.","Every 3 minutes rotate: wide players come inside, inside players go wide."],
 points:["Ask: 'Where was the space when everyone ran to the ball?'","Wide players: stay wide with the body open to the inside","Middle players: look for the harbour before the crowd","Celebrate the pass that escapes the crowd"],
 prog:["Easier: a neutral joker in the middle","Harder: the harbour player may only take 2 touches","Next level: remove the lane cones and keep the 2-point rule. Who still finds the space?"],
 view:{w:30,h:20},marks:[{t:"zone",x:0,y:0,w:30,h:5,lab:"HARBOUR"},{t:"zone",x:0,y:15,w:30,h:5,lab:"HARBOUR"},{t:"line",x1:0,y1:5,x2:30,y2:5},{t:"line",x1:0,y1:15,x2:30,y2:15},{t:"goal",x:30,y:10,w:4,v:"right"},{t:"goal",x:-.9,y:10,w:4,v:"right"}],
 cast:[{id:"a1",t:"a",l:"",x:8,y:2.5},{id:"a2",t:"a",l:"",x:8,y:17.5},{id:"a3",t:"a",l:"",x:6,y:10},{id:"a4",t:"a",l:"",x:11,y:11},{id:"b1",t:"b",l:"",x:20,y:2.5},{id:"b2",t:"b",l:"",x:20,y:17.5},{id:"b3",t:"b",l:"",x:17,y:9},{id:"b4",t:"b",l:"",x:22,y:11}],ball:"a3",focus:["a1","a2","a3","a4"],
 frames:[
  {d:1.2,cap:"Everyone wants the ball, so the middle gets crowded.",m:{a3:[9,10],a4:[11,9],b3:[12,9.5],b4:[13.5,11]}},
  {d:1,cap:"But each team keeps one player in each harbour. The pass escapes the crowd.",b:"a1",m:{a1:[12,2.5],b1:[17,2.5]}},
  {d:1.2,cap:"The harbour player has space to dribble. A team-mate runs into the free middle.",m:{a1:[18,2.5],a4:[20,9],b3:[15,7],b1:[19.5,4]}},
  {d:1,cap:"The ball came from a harbour, so this attack is worth 2 points.",b:"a4",m:{a4:[22,10]}},
  {d:.9,cap:"Goal: 2 points! Next level: take the lane cones away and see who still finds the space.",b:[30.6,10.5],m:{a4:[25,10]}}
 ]}
