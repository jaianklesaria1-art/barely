# Gallery on the new home: a photo wall that opens from the middle photo as you scroll (Jai picked 21st.dev "container scroll animation", 29 Dec). No words on it.
_OC=[[('img/cheers.webp','Two friends with cups of Barely',''),('mix/img/3637.webp','A glass of Barely on the bar','d')],
[('mix/img/2681.webp','A tall glass of Barely','d'),('img/people.webp','A man in a Barely T-shirt having a drink','')],
[('img/night.webp','A crowd raising glasses','d'),('mix/img/2697.webp','Two people toasting over lunch','m'),('img/friends.webp','Three friends with Barely after a game','d')],
[('V','Friends clinking glasses of Barely','d'),('mix/img/2715.webp','Laughing over a table of food with a glass of Barely','')],
[('img/moment.webp','Two friends drinking Barely',''),('img/park.webp','A cup of Barely in the park','d')]]
WALL='<section class="ow" aria-label="Photos of people drinking Barely"><div class="ow-s"><div class="ow-c"><div class="ow-g">'+''.join('<div>'+''.join(f'<figure class="{c}">{_gm(f,t)}</figure>' for f,t,c in col)+'</div>' for col in _OC)+'</div></div></div></section>'
