"""Builds one self-contained HTML file (css + js + data inlined) for sharing a preview link.
Usage: python3 tools/build-preview.py OUTPUT.html"""
import json,re,sys,pathlib
r=pathlib.Path(__file__).resolve().parent.parent
idx=(r/'index.html').read_text()
css=(r/'css/app.css').read_text()
data={k:json.load(open(r/f'data/{f}.json')) for k,f in (('products','products'),('categories','categories'),('settings','settings'),('pages','pages'))}
js=''.join((r/f'js/{n}.js').read_text()+'\n' for n in ('art','i18n','api','ui','views','app'))
head='<title>Nejma store</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n<meta name="claude:search" content="Preview of Nejma, a cosmetics and skincare online store for the UAE with a dark cherry and champagne look. Browse categories, open products, add to bag, check out with a demo order, and switch between Arabic and English. Sample data only.">\n'
fonts=re.search(r'<link rel="stylesheet" href="https://fonts[^>]+>',idx).group(0)
body=re.search(r'<body>(.*?)<script src',idx,re.S).group(1)
out=head+'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'+fonts+'\n<style>\n'+css+'\n</style>\n'+body+'\n<script>window.NJ_DATA='+json.dumps(data,ensure_ascii=False)+';</script>\n<script>\n'+js+'</script>\n'
pathlib.Path(sys.argv[1]).write_text(out)
print(len(out),'bytes')
