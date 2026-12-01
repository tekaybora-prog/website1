import os, subprocess, sys
OUT = sys.argv[1]; SHEET = sys.argv[2]
N, M, T = '#00008F', '#3B5BDB', '#DCE4FF'   # lacivert (ana), orta mavi, açık zemin
C = {}
C['01-kalkan-cati'] = ('Kalkan + çatılı H (ev ve aile koruması)', f'''
<path fill="{N}" d="M60 6 104 20V56c0 28-18 48-44 58C34 104 16 84 16 56V20Z"/>
<path fill="{M}" opacity=".35" d="M60 6 104 20V56c0 28-18 48-44 58Z"/>
<path d="M34 50 60 30 86 50" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<rect x="38" y="52" width="12" height="40" rx="3" fill="#fff"/><rect x="70" y="52" width="12" height="40" rx="3" fill="#fff"/><rect x="38" y="66" width="44" height="10" fill="#fff"/>''')
C['02-kalp-kalkan'] = ('Kalp-kalkan + artı (sağlık önceliği)', f'''
<clipPath id="k2"><rect x="60" width="60" height="120"/></clipPath>
<path fill="{N}" d="M60 30C52 15 31 13 22 28c-5 9-5 18-2 26 6 24 24 42 40 56 16-14 34-32 40-56 3-8 3-17-2-26C89 13 68 15 60 30Z"/>
<path fill="{M}" clip-path="url(#k2)" d="M60 30C52 15 31 13 22 28c-5 9-5 18-2 26 6 24 24 42 40 56 16-14 34-32 40-56 3-8 3-17-2-26C89 13 68 15 60 30Z"/>
<rect x="53" y="44" width="14" height="40" rx="3" fill="#fff"/><rect x="40" y="57" width="40" height="14" rx="3" fill="#fff"/>''')
C['03-el-sikisma-h'] = ('İki parça birleşen H (güven / el sıkışma)', f'''
<path d="M30 20V100M30 50H70" stroke="{N}" stroke-width="15" stroke-linecap="round" fill="none"/>
<path d="M90 100V20M90 70H50" stroke="{M}" stroke-width="15" stroke-linecap="round" fill="none"/>''')
C['04-halka-724'] = ('Açık halka + H (7/24 ulaşılabilir)', f'''
<path d="M101.6 36A48 48 0 1 1 84 18.4" stroke="{N}" stroke-width="9" stroke-linecap="round" fill="none"/>
<circle cx="93.9" cy="26.1" r="6.5" fill="{M}"/>
<rect x="37" y="35" width="12" height="50" rx="3" fill="{N}"/><rect x="71" y="35" width="12" height="50" rx="3" fill="{N}"/><rect x="37" y="55" width="46" height="10" rx="2" fill="{N}"/>''')
C['05-mozaik-h'] = ('Mozaik H (karelerden)', f'''
<g fill="{N}"><rect x="9" y="9" width="30" height="30" rx="8"/><rect x="9" y="45" width="30" height="30" rx="8"/><rect x="9" y="81" width="30" height="30" rx="8"/>
<rect x="81" y="9" width="30" height="30" rx="8"/><rect x="81" y="45" width="30" height="30" rx="8"/><rect x="81" y="81" width="30" height="30" rx="8"/></g>
<circle cx="60" cy="60" r="15" fill="{M}"/>
<g fill="{T}"><rect x="45" y="9" width="30" height="30" rx="8"/><rect x="45" y="81" width="30" height="30" rx="8"/></g>''')
C['06-kucak'] = ('Kucak (koruyan eller, ortada insan)', f'''
<path d="M28 30C20 62 32 94 60 102" stroke="{N}" stroke-width="15" stroke-linecap="round" fill="none"/>
<path d="M92 30C100 62 88 94 60 102" stroke="{M}" stroke-width="15" stroke-linecap="round" fill="none"/>
<circle cx="60" cy="42" r="14" fill="{N}"/><path d="M42 82c2-12 9-20 18-20s16 8 18 20Z" fill="{N}"/>''')
C['07-semsiye'] = ('Şemsiye (iki renkli kubbe)', f'''
<clipPath id="k7"><rect x="60" width="60" height="120"/></clipPath>
<path fill="{N}" d="M12 62A48 48 0 0 1 108 62 12 12 0 0 0 84 62 12 12 0 0 0 60 62 12 12 0 0 0 36 62 12 12 0 0 0 12 62Z"/>
<path fill="{M}" clip-path="url(#k7)" d="M12 62A48 48 0 0 1 108 62 12 12 0 0 0 84 62 12 12 0 0 0 60 62 12 12 0 0 0 36 62 12 12 0 0 0 12 62Z"/>
<path d="M60 62V96a9 9 0 0 1-18 0" stroke="{N}" stroke-width="8" stroke-linecap="round" fill="none"/>''')
C['08-kopru-h'] = ('Köprü H (İstanbul köprüsü, iki kule = H)', f'''
<path d="M34 22Q60 78 86 22M34 22Q24 52 10 72M86 22Q96 52 110 72" stroke="{M}" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M47 43V70M53.5 48.5V70M60 50V70M66.5 48.5V70M73 43V70" stroke="{M}" stroke-width="2.5"/>
<rect x="28" y="14" width="12" height="92" rx="3" fill="{N}"/><rect x="80" y="14" width="12" height="92" rx="3" fill="{N}"/>
<rect x="8" y="70" width="104" height="9" rx="3" fill="{N}"/>''')

cells=[]
for i,(k,(title,body)) in enumerate(C.items()):
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    open(f'{OUT}/{k}.svg','w').write(svg)
    x=(i%4)*300; y=(i//4)*330
    b=body.replace('id="','id="c%d'%i).replace('#k','#c%dk'%i)
    cells.append(f'<g transform="translate({x},{y})"><rect width="300" height="330" fill="#fff" stroke="#eee"/><svg x="50" y="20" width="200" height="200" viewBox="0 0 120 120">{b}</svg>'
      f'<svg x="60" y="240" width="32" height="32" viewBox="0 0 120 120">{b}</svg><svg x="110" y="244" width="16" height="16" viewBox="0 0 120 120">{b}</svg>'
      f'<rect x="150" y="232" width="96" height="48" fill="{N}"/><svg x="174" y="232" width="48" height="48" viewBox="0 0 120 120"><g style="filter:none">{b}</g></svg>'
      f'<text x="150" y="312" font-family="sans-serif" font-size="15" text-anchor="middle">{k}</text></g>')
open(SHEET+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="660">{"".join(cells)}</svg>')
subprocess.run(['rsvg-convert',SHEET+'.svg','-o',SHEET+'.png'],check=True)
