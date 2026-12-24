// Curated illustrative event catalogue. Coordinates represent approximate localities,
// not verified start lines. All participation records below are fictional.
window.ATLAS_EVENTS = [
["southbank","South Bank","QLD",-27.476,153.025,"Riverside"],["newfarm","New Farm","QLD",-27.469,153.048,"Riverside"],["sandgate","Sandgate","QLD",-27.316,153.068,"Coastal"],["kedron","Kedron","QLD",-27.402,153.029,"Parkland"],["wynnum","Wynnum","QLD",-27.444,153.177,"Coastal"],["rocksriverside","Rocks Riverside","QLD",-27.542,152.963,"Riverside"],["bunyaville","Bunyaville","QLD",-27.351,152.954,"Bushland"],["noosa","Noosa","QLD",-26.401,153.064,"Coastal"],["nambour","Nambour","QLD",-26.62,152.96,"Parkland"],["mainbeach","Main Beach","QLD",-27.98,153.43,"Coastal"],["kirra","Kirra","QLD",-28.17,153.53,"Coastal"],["toowoomba","Toowoomba","QLD",-27.57,151.95,"Parkland"],["cairns","Cairns","QLD",-16.91,145.77,"Coastal"],["riverway","Riverway","QLD",-19.32,146.73,"Riverside"],["airliebeach","Airlie Beach","QLD",-20.27,148.72,"Coastal"],["coffsharbour","Coffs Harbour","NSW",-30.30,153.13,"Coastal"],["newy","Newy","NSW",-32.92,151.76,"Riverside"],["stpeters","St Peters","NSW",-33.91,151.18,"Parkland"],["centennial","Centennial","NSW",-33.90,151.23,"Parkland"],["northsydney","North Sydney","NSW",-33.83,151.21,"Parkland"],["parramatta","Parramatta","NSW",-33.81,151.01,"Riverside"],["wollongong","North Wollongong","NSW",-34.41,150.90,"Coastal"],["ginninderra","Ginninderra","ACT",-35.24,149.07,"Lakeside"],["tuggeranong","Tuggeranong","ACT",-35.41,149.06,"Lakeside"],["albert","Albert Melbourne","VIC",-37.84,144.97,"Lakeside"],["parkville","Parkville","VIC",-37.79,144.95,"Parkland"],["torquay","Torquay","VIC",-38.33,144.32,"Coastal"],["balyang","Balyang Sanctuary","VIC",-38.17,144.34,"Riverside"],["launceston","Launceston","TAS",-41.43,147.13,"Parkland"],["queensdomain","Queens Domain","TAS",-42.87,147.33,"Parkland"],["torrens","Torrens","SA",-34.92,138.59,"Riverside"],["westbeach","West Beach","SA",-34.94,138.50,"Coastal"],["fremantle","Fremantle","WA",-32.06,115.74,"Coastal"],["claisebrook","Claisebrook Cove","WA",-31.95,115.88,"Riverside"],["darwin","Darwin","NT",-12.46,130.84,"Coastal"],["alice","Alice Springs","NT",-23.70,133.88,"Parkland"],["busselton","Busselton","WA",-33.65,115.35,"Coastal"],["auckland","Cornwall Park","NZ",-36.89,174.79,"Parkland"],["wellington","Lower Hutt","NZ",-41.22,174.90,"Riverside"],["christchurch","Hagley","NZ",-43.53,172.62,"Parkland"]
].map(([id,name,region,lat,lon,terrain])=>({id,name,region,lat,lon,terrain}));
window.ATLAS_REGION_NAMES = {QLD:"Queensland",NSW:"New South Wales",ACT:"Australian Capital Territory",VIC:"Victoria",TAS:"Tasmania",SA:"South Australia",WA:"Western Australia",NT:"Northern Territory",NZ:"New Zealand"};
window.ATLAS_DEMO = (() => {
 const planned=[
 ["southbank","2023-02-04",15],["newfarm","2023-03-18",7],["sandgate","2023-07-15",3],["noosa","2023-09-09",2],["mainbeach","2023-11-25",2],
 ["southbank","2024-01-06",12],["newfarm","2024-02-03",4],["kirra","2024-03-09",2],["coffsharbour","2024-04-06",1],["newy","2024-05-04",2],["centennial","2024-07-13",2],["albert","2024-09-07",2],["balyang","2024-10-19",1],["toowoomba","2024-11-02",1],
 ["southbank","2025-01-04",13],["newfarm","2025-02-01",5],["cairns","2025-03-15",1],["riverway","2025-04-05",1],["torrens","2025-05-10",1],["claisebrook","2025-06-14",1],["fremantle","2025-06-21",1],["queensdomain","2025-09-06",1],["northsydney","2025-11-08",1],
 ["southbank","2026-01-03",9],["newfarm","2026-02-14",4],["noosa","2026-04-11",2],["albert","2026-06-13",1],["ginninderra","2026-08-01",1],["auckland","2026-10-10",1],["wellington","2026-10-17",1],["sandgate","2026-11-14",1],["southbank","2026-12-19",1]
 ];
 const records=[];
 for(const [event,start,count] of planned){
  for(let i=0;i<count;i++){
   const d=new Date(start+"T12:00:00Z"); d.setUTCDate(d.getUTCDate()+7*i);
   const date=d.toISOString().slice(0,10); const age=(d-new Date("2023-02-04"))/86400000;
   const time=Math.max(1370,Math.round(1905-age*.28+Math.sin(records.length*2.33)*95+i*2));
   records.push({id:"demo-"+records.length,event,date,time,role:"finish"});
  }
 }
 ["2023-09-02","2024-01-20","2024-06-15","2024-12-07","2025-02-15","2025-08-09","2025-10-18","2026-03-14","2026-07-18","2026-12-05"].forEach((date,i)=>records.push({id:"demo-v"+i,event:i%3===0?"newfarm":"southbank",date,time:null,role:"volunteer"}));
 const dayMap=new Map();for(const r of records){const key=r.date+"|"+r.role;const prev=dayMap.get(key);if(!prev||prev.event==="southbank"&&r.event!=="southbank")dayMap.set(key,r);} return [...dayMap.values()].sort((a,b)=>a.date.localeCompare(b.date));
})();
