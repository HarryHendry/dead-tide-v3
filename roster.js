// One entry per distinct combat behaviour, including the injured crawler form.
const roster=[
  ['Walker','Horde','1 HP','Slow and relentless. Keep moving to stop a crowd closing in.'],
  ['Runner','Horde','1 HP','Red jacket. Appears after 10 seconds and closes the gap quickly.'],
  ['Heavy','Horde','3 HP','Hard hat and work coat. Line up a piercing shot or aim for a critical hit.'],
  ['Crawler','Injured form','1 HP','Explosions can take out a zombie’s legs. Watch for its one-arm lunge.'],
  ['Mega Swarm','Round 7','Survive 2 minutes 30 seconds','No boss. Expect a final rush in the last 30 seconds.'],
  ['Zomboss','Boss · Rounds 1–3','240 HP each','One, two, then three. Step sideways when the charge lane appears.'],
  ['Grenadier','Boss · Round 4','480 armour · 180 HP','Throws two grenades at once. Change direction when the circles appear. Throws faster after losing his armour.'],
  ['Horselord','Boss · Round 5','720 HP','A red-eyed zombie horse. Dodge sideways three times, then attack while it catches its breath.'],
  ['Twin Zomcrocs','Bosses · Round 6','840 HP each','Dodge sideways out of the red bite lane. When the amber circle appears, run outside it before the tail sweeps.']
]
function openRoster(){
  const grid=$('entries')
  grid.replaceChildren()
  for(const [name,kind,hp,tip] of roster){
    const entry=document.createElement('article')
    entry.innerHTML='<small>'+kind+'</small><h3>'+name+'</h3><b>'+hp+'</b><p>'+tip+'</p>'
    grid.append(entry)
  }
  $('guide').showModal()
}
