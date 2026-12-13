import swisseph as s, array, datetime, sys, gzip, base64
from pathlib import Path
p=Path(__file__).parent
n=(datetime.date(2102,1,1)-datetime.date(1900,1,1)).days+1
bodies=[s.SUN,s.MOON,s.MERCURY,s.VENUS,s.MARS,s.JUPITER,s.SATURN,s.URANUS,s.NEPTUNE,s.PLUTO,s.MEAN_NODE,s.MEAN_APOG]
out=array.array('i'); jd=s.julday(1900,1,1,0)
for i in range(n):
    for b in bodies:
        xx,fl=s.calc_ut(jd+i,b,s.FLG_MOSEPH|s.FLG_SPEED)
        out.extend((round(xx[0]*100000),round(xx[3]*100000)))
if sys.byteorder!='little':out.byteswap()
data=base64.b64encode(gzip.compress(out.tobytes(),6)).decode()
(p/'data').mkdir(exist_ok=True)
for i in range(0,len(data),500000):
    (p/'data'/f'part-{i//500000:02d}.txt').write_text(data[i:i+500000])
