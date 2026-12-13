import os
os.makedirs("assets", exist_ok=True)
W="viewBox='0 0 220 170' xmlns='http://www.w3.org/2000/svg'"

def save(name, body):
    svg=f"<svg {W} role='img'>{body}</svg>"
    open(f"assets/{name}","w",encoding="utf-8").write(svg)
    print(name)

def snow(x,y,s=1,c="#7dd3fc"):
    return f"<g transform='translate({x},{y}) scale({s})' stroke='{c}' stroke-width='2.4' stroke-linecap='round'><path d='M0-11V11M-9.5-5.5L9.5 5.5M9.5-5.5L-9.5 5.5'/></g>"

def waves(x,y,c="#38bdf8"):
    return f"<path d='M{x} {y} q10 10 20 0 q10-10 20 0 M{x} {y+16} q10 10 20 0 q10-10 20 0' fill='none' stroke='{c}' stroke-width='3' stroke-linecap='round' opacity='.75'/>"

def indoor(accent="#00c2ff", label="21°"):
    return f"""
<rect x='22' y='42' width='176' height='66' rx='18' fill='#e8f4fb'/><rect x='22' y='42' width='176' height='66' rx='18' fill='none' stroke='#b7d9ec' stroke-width='3'/>
<rect x='34' y='86' width='152' height='10' rx='5' fill='{accent}' opacity='.55'/><path d='M34 96 L186 96' stroke='{accent}' stroke-width='3' stroke-linecap='round'/>
<circle cx='170' cy='62' r='9' fill='#0b2436'/><text x='170' y='67' text-anchor='middle' font-family='Arial' font-size='11' font-weight='700' fill='#7dd3fc'>{label}</text>
{snow(52,64,0.9,accent)}{waves(78,112)}{waves(128,112,'#34f5c5')}
<path d='M48 44 q8-12 20-8 M160 42 q14-4 18 8' stroke='#bae6fd' stroke-width='4' fill='none' stroke-linecap='round'/>"""

def outdoor(accent="#00c2ff"):
    blades=""
    for a in (0,60,120,180,240,300):
        blades+=f"<path transform='rotate({a} 110 88)' d='M110 88 q26-28 44-10 q-12 24-44 10Z' fill='{accent}' opacity='.8'/>"
    return f"""
<rect x='38' y='28' width='144' height='116' rx='14' fill='#dbeef8'/><rect x='38' y='28' width='144' height='116' rx='14' fill='none' stroke='#a8cfe6' stroke-width='3'/>
<circle cx='110' cy='88' r='46' fill='#102a3d'/>{blades}<circle cx='110' cy='88' r='13' fill='#e0f2fe' stroke='{accent}' stroke-width='3'/>
<path d='M52 132h18M92 132h18M132 132h18' stroke='{accent}' stroke-width='5' stroke-linecap='round'/>{snow(58,48,0.7,'#38bdf8')}"""

def windowunit(accent="#00c2ff"):
    lines="".join([f"<path d='M56 {68+i*12}h108' stroke='{accent}' stroke-width='4' stroke-linecap='round' opacity='.7'/>" for i in range(4)])
    return f"""
<rect x='30' y='36' width='160' height='100' rx='16' fill='#e8f4fb'/><rect x='30' y='36' width='160' height='100' rx='16' fill='none' stroke='#b7d9ec' stroke-width='3'/>
<rect x='118' y='48' width='58' height='76' rx='10' fill='#102a3d'/>{lines}
<circle cx='72' cy='86' r='24' fill='#102a3d'/><circle cx='72' cy='86' r='9' fill='{accent}'/>
<path d='M72 66v40M52 86h40M58 72l28 28M86 72L58 100' stroke='#7dd3fc' stroke-width='3' stroke-linecap='round'/>{snow(160,58,0.6)}"""

def cassette(accent="#00c2ff"):
    return f"""
<rect x='36' y='30' width='148' height='112' rx='18' fill='#e8f4fb'/><rect x='36' y='30' width='148' height='112' rx='18' fill='none' stroke='#b7d9ec' stroke-width='3'/>
<rect x='58' y='52' width='104' height='68' rx='34' fill='#102a3d'/>
<circle cx='110' cy='86' r='22' fill='none' stroke='{accent}' stroke-width='5'/><circle cx='110' cy='86' r='8' fill='{accent}'/>
<path d='M62 86h-4M162 86h-4M110 56v-4M110 120v-4' stroke='{accent}' stroke-width='4' stroke-linecap='round'/>{waves(70,132,'#34f5c5')}"""

def compressor(kind=1, accent="#f59e0b"):
    if kind==1:
        inner="<ellipse cx='110' cy='58' rx='42' ry='14' fill='#475569'/><rect x='68' y='58' width='84' height='72' rx='10' fill='#334155'/><rect x='68' y='58' width='84' height='72' rx='10' fill='none' stroke='#94a3b8' stroke-width='3'/><path d='M82 130v14M138 130v14' stroke='#64748b' stroke-width='8'/><path d='M80 96h60' stroke='#7dd3fc' stroke-width='5' stroke-linecap='round'/><circle cx='110' cy='76' r='13' fill='#0ea5e9'/>"
        top="<path d='M96 44 q14-10 28 0 v14H96Z' fill='#64748b'/>"
    elif kind==2:
        inner="<circle cx='110' cy='90' r='48' fill='#334155'/><circle cx='110' cy='90' r='48' fill='none' stroke='#94a3b8' stroke-width='3'/><path d='M110 90 m0-30 a30 30 0 1 1-26 18 a20 20 0 1 0 18-10 a12 12 0 1 1-12 4' fill='none' stroke='#38bdf8' stroke-width='8' stroke-linecap='round'/><circle cx='110' cy='90' r='10' fill='#e2e8f0'/>"
        top=""
    else:
        inner="<rect x='64' y='72' width='92' height='52' rx='10' fill='#334155'/><rect x='64' y='72' width='92' height='52' rx='10' fill='none' stroke='#94a3b8' stroke-width='3'/><rect x='86' y='48' width='48' height='28' rx='8' fill='#475569'/><circle cx='100' cy='62' r='6' fill='#0ea5e9'/><circle cx='122' cy='62' r='6' fill='#0ea5e9'/><path d='M78 124v16M142 124v16' stroke='#64748b' stroke-width='8'/>"
        top=""
    return f"{top}{inner}<path d='M52 52h18M150 44h18' stroke='{accent}' stroke-width='5' stroke-linecap='round'/>{snow(176,124,0.7,'#38bdf8')}"

def motor(kind=1, accent="#00c2ff"):
    if kind==1:
        blades=""
        for a in (0,72,144,216,288):
            blades+=f"<path transform='rotate({a} 96 88)' d='M96 88 q30-30 46-8 q-14 26-46 8Z' fill='{accent}' opacity='.85'/>"
        body=f"<circle cx='96' cy='88' r='52' fill='#102a3d'/>{blades}<circle cx='96' cy='88' r='16' fill='#e0f2fe' stroke='{accent}' stroke-width='3'/><path d='M112 78 q26-10 34 8' stroke='#facc15' stroke-width='5' fill='none' stroke-linecap='round'/>"
    elif kind==2:
        body="<rect x='52' y='56' width='104' height='64' rx='14' fill='#334155'/><rect x='52' y='56' width='104' height='64' rx='14' fill='none' stroke='#94a3b8' stroke-width='3'/>"+"".join([f"<path d='M{66+i*16} 62v52' stroke='#38bdf8' stroke-width='4'/>" for i in range(6)] )+"<circle cx='176' cy='88' r='12' fill='#e2e8f0'/>"
    elif kind==3:
        body="<rect x='44' y='66' width='132' height='44' rx='22' fill='#334155'/>"+"".join([f"<path d='M{58+i*12} 70v36' stroke='#7dd3fc' stroke-width='3'/>" for i in range(10)] )+"<rect x='44' y='66' width='132' height='44' rx='22' fill='none' stroke='#94a3b8' stroke-width='3'/><path d='M70 124q40 14 80 0' stroke='#38bdf8' stroke-width='5' fill='none' stroke-linecap='round'/>"
    else:
        body="<rect x='84' y='36' width='52' height='96' rx='14' fill='#1e293b'/><rect x='84' y='36' width='52' height='96' rx='14' fill='none' stroke='#94a3b8' stroke-width='3'/><rect x='96' y='20' width='8' height='18' fill='#cbd5e1'/><rect x='116' y='20' width='8' height='18' fill='#cbd5e1'/><text x='110' y='92' text-anchor='middle' font-family='Arial' font-size='15' font-weight='700' fill='#7dd3fc'>45µF</text><rect x='94' y='106' width='32' height='8' rx='4' fill='#0ea5e9'/>"
    return body

def pcb(kind=1, accent="#22c55e"):
    if kind==1:
        body=f"<rect x='34' y='36' width='152' height='98' rx='12' fill='#065f46'/><rect x='34' y='36' width='152' height='98' rx='12' fill='none' stroke='#34d399' stroke-width='3'/><rect x='52' y='54' width='52' height='36' rx='6' fill='#111827'/><rect x='124' y='54' width='40' height='52' rx='6' fill='#1f2937'/><circle cx='72' cy='110' r='10' fill='#facc15'/><circle cx='100' cy='110' r='8' fill='#38bdf8'/><path d='M52 98h40M124 84h34M84 64h40' stroke='#a7f3d0' stroke-width='3'/><path d='M60 64h20M132 66h20' stroke='#fff' stroke-width='3' stroke-linecap='round'/>"
    elif kind==2:
        body=f"<rect x='44' y='34' width='132' height='102' rx='12' fill='#1e3a5f'/><rect x='44' y='34' width='132' height='102' rx='12' fill='none' stroke='#38bdf8' stroke-width='3'/><rect x='62' y='52' width='64' height='42' rx='6' fill='#0f172a'/><text x='94' y='77' text-anchor='middle' font-family='Arial' font-size='12' font-weight='700' fill='#7dd3fc'>AICON</text><circle cx='148' cy='70' r='11' fill='#f97316'/><path d='M62 112h70M62 122h48' stroke='#bae6fd' stroke-width='3' stroke-linecap='round'/><path d='M140 100v22M130 111h20' stroke='#facc15' stroke-width='4' stroke-linecap='round'/>"
    else:
        body=f"<rect x='84' y='24' width='52' height='118' rx='22' fill='#e8f4fb'/><rect x='84' y='24' width='52' height='118' rx='22' fill='none' stroke='#b7d9ec' stroke-width='3'/><rect x='94' y='36' width='32' height='28' rx='6' fill='#102a3d'/><text x='110' y='55' text-anchor='middle' font-family='Arial' font-size='11' font-weight='700' fill='#7dd3fc'>22°</text><circle cx='110' cy='82' r='11' fill='#00c2ff'/>"+"".join([f"<circle cx='{96+(i%2)*28}' cy='{104+i//2*14}' r='6' fill='#cbd5e1'/>" for i in range(4)])+snow(58,66,0.8)+snow(164,120,0.7,'#34f5c5')
    return body

# hero - larger composition (still 220x170 viewBox, detailed)
hero = f"""
<rect x='18' y='30' width='184' height='74' rx='20' fill='#eef7fd'/><rect x='18' y='30' width='184' height='74' rx='20' fill='none' stroke='#b7d9ec' stroke-width='3'/>
<rect x='32' y='82' width='156' height='10' rx='5' fill='#00c2ff' opacity='.6'/><circle cx='176' cy='50' r='10' fill='#0b2436'/><text x='176' y='55' text-anchor='middle' font-family='Arial' font-size='11' font-weight='700' fill='#7dd3fc'>16°</text>
{snow(52,54,1,'#00a3e0')}{waves(58,118,'#38bdf8')}{waves(118,118,'#34f5c5')}
<circle cx='110' cy='140' r='17' fill='none' stroke='#00c2ff' stroke-width='4'/><path d='M110 126v-6M110 166v-6M96 140h-6M130 140h-6M100 130l-4-4M120 154l4 4M120 130l4-4M100 154l-4 4' stroke='#7dd3fc' stroke-width='3' stroke-linecap='round'/>
"""
save("hero-ac.svg", hero)
save("part-indoor-1.svg", indoor("#00c2ff","21°"))
save("part-indoor-2.svg", indoor("#0284c7","18°"))
save("part-indoor-3.svg", windowunit("#00c2ff"))
save("part-indoor-4.svg", cassette("#00c2ff"))
save("part-outdoor-1.svg", outdoor("#00c2ff"))
save("part-compressor-1.svg", compressor(1,"#f59e0b"))
save("part-compressor-2.svg", compressor(2,"#00c2ff"))
save("part-compressor-3.svg", compressor(3,"#f59e0b"))
save("part-motor-1.svg", motor(1))
save("part-motor-2.svg", motor(2))
save("part-motor-3.svg", motor(3))
save("part-motor-4.svg", motor(4))
save("part-pcb-1.svg", pcb(1))
save("part-pcb-2.svg", pcb(2))
save("part-pcb-3.svg", pcb(3))
print("done")
