import json,re
L=open('/home/claude/uni/base_bc.html').read().split('\n')
def g(p,n=1):
    i=[k for k,l in enumerate(L) if l.startswith(p)];assert len(i)==1,(p,i);return '\n'.join(L[i[0]:i[0]+n])
old={r['id']:r for r in json.load(open('/home/claude/uni/viejas.json'))}
MIN=dict(avyog=5,sandjurel=8,manifruta=3,jurelpapa=10,huevrepo=12,porotosfid=15,avena=5,revuelto=8,panque=10,lecheav=5,garbanzos=15,arrozpollo=12,higado=15,tortilla=20,salteado=12,omelette=12,ensatun=10,panatun=5,atunlech=5,copa=7,quesillo=4,batido=4,huevman=12,platleche=2,overnight=5,pochados=8,fidatun=20,zaprell=35,wrappollo=8,ensgarb=12,tortesp=12,quesav=3,tostfr=12,lentarroz=12,tortjurel=30,soyamech=35)
POR=dict(zaprell=2,tortjurel=2,soyamech=3)
FX={'½':'0.5','¼':'0.25','⅓':'1/3','¾':'0.75'}
def ing(x):
    x=re.sub(r'^1 ½','1.5',x);x=re.sub(r'^1½','1.5',x);x=re.sub(r'^1–2','2',x)
    m=re.match('^[½¼⅓¾]',x)
    if m:x=FX[x[0]]+x[1:]
    x=re.sub(r'^([\d./]+) tazas? de ',r'\1 tz ',x);x=re.sub(r'^([\d./]+) cdas? de ',r'\1 cda ',x);x=re.sub(r'^([\d./]+) cdtas? de ',r'\1 cdt ',x)
    x=re.sub(r'^([\d./]+) (g|ml|kg|l) de ',r'\1 \2 ',x);x=re.sub(r'^([\d./]+) de lata de ',r'\1 lata de ',x);x=re.sub(r' del (domingo|meal prep)','',x)
    # la receta base se guarda en singular
    m=re.match(r'^(\d+) ([a-záéíóúñ]+)( .*)?$',x)
    if m and int(m[1])>1 and m[2] not in('tz','cda','cdt','g','ml','kg','l'):
        w=[m[2]]+(m[3] or '').split()
        def s(z): return z[:-2] if z.endswith(('ones',)) else z[:-1] if z.endswith('s') else z
        w[0]=s(w[0])
        for i in(1,2):
            if len(w)>i and re.match(r'^(duros|cocidas|grandes|italianos)$',w[i]):w[i]=s(w[i])
            else:break
        x=m[1]+' '+' '.join(w)
    return x
SP={'ensgarb':{'1 tomate y ¼ cebolla morada':['1 tomate','0.25 cebolla morada'],'2 huevos duros':['2 huevo duro']},'tostfr':{'Canela y ½ plátano':['0.5 plátano','Canela']},'fidatun':{'80 g de fideos crudos (1 taza cocidos y ½ extra)':['80 g fideos']},'soyamech':{'1 cebolla en pluma y 1 pimentón':['1 cebolla en pluma','1 pimentón'],'2 papas para puré + un chorrito de leche':['2 papa','1 cda leche']},'jurelpapa':{'Limón, sal, orégano y 1 cdta de aceite':['Limón, sal y orégano','1 cdt aceite']},'huevrepo':{'1 cdta de aceite y sal':['1 cdt aceite']},'ensatun':{'1 cdta de aceite y limón':['1 cdt aceite','Limón']},'sandjurel':{'⅓ de lata de jurel (unos 100 g)':['100 g jurel de lata']},'tortesp':{'3 huevos + 1 clara':['3 huevo','1 clara de huevo']},'manifruta':{'1 plátano o 1 manzana':['1 plátano o manzana'],'1 puñado de maní sin sal (30 g)':['30 g maní sin sal']},'avena':{'50 g de avena (5 cdas)':['50 g avena']},'tortjurel':{'1 tarro de jurel al natural (425 g), escurrido':['425 g jurel de lata, escurrido']}}
TI={'lentarroz':'Lentejas con arroz y huevo','higado':'Hígado encebollado con puré','soyamech':'Soya mechada con puré','huevman':'2 huevos duros y manzana','platleche':'Plátano con 1 taza de leche'}
exist=set(re.findall(r'^"([^"|]+)\|',open('/home/claude/app/recetas.js').read(),re.M))
rec=[];mac={};rid={};por={}
sl=lambda s:re.sub(r'^-|-$','',re.sub(r'[^a-z0-9]+','-',__import__('unicodedata').normalize('NFD',s).encode('ascii','ignore').decode().lower()))
for k,m in MIN.items():
    r=old[k];n=TI.get(k,r['t']).replace('"','');
    if n in exist:n+=', rápido'
    I=[]
    for x in r['i']:I+=SP.get(k,{}).get(x) or [ing(x)]
    st=[re.sub(r'^Para el bento del turno\.$','Cuece los huevos 10 min en agua hirviendo, pásalos a agua fría y guárdalos con cáscara. Llévalos con la manzana.',s) for s in r['s']]
    lac=re.search('leche|quesillo',' '.join(r['i']));veg=not re.search('jurel|atún|pollo|carne|hígado',' '.join(r['i']))
    line='|'.join([n,'rap','N',str(m),'1',('v' if veg else ''),';'.join(I),'>'.join(st),'']);assert line.count('|')==8,line
    rec.append(line);mac[n]=[r['k'],r['p'],r['c'],r['f'],POR.get(k,1)];rid[k]='r-'+sl(n);por[n]=POR.get(k,1)
names=[r.split('|')[0] for r in rec];assert len(set(names))==len(names)
o="/* Nexo: lo que comparten Entrenar y Comer (recetas, plan, freezer, compras y registro). Lo genera mk_nexo.py */\n{\n"
o+="CATS.rap='Rápidas';RECETAS.push(\n"+',\n'.join(json.dumps(x,ensure_ascii=False) for x in rec)+");\nObject.assign(MAC,"+json.dumps(mac,ensure_ascii=False)+");\nconst RAPID="+json.dumps(rid)+",PORB="+json.dumps({k:v for k,v in por.items() if v>1},ensure_ascii=False)+";\n"
o+=g("const norm=")+'\n'+g("const slug=")+'\n'
r=g("const R=RECETAS").replace("ing:ing.split(';')","b:c=='rap'?PORB[n]||1:4,ing:ing.split(';')").replace("lv:+lv,","lv:+lv,");assert 'PORB' in r;o+=r+'\n'
o+=g("{const g={};R.forEach").replace("'kit','gui'","'rap','kit','gui'").replace('i<99','i<140')+'\nconst bn=Object.fromEntries(R.map(r=>[r.n,r])),'+g("const by=")[6:]+'\n'
o+=g("const FR=")+'\n'+g("const plw=")+'\n'+g("const CON=")+'\n'+g("const ingr=",8)+'\n'
s=g("const suma=");assert '*k/4' in s;o+=s.replace('*k/4','*k/(r.b||4)').replace('L.forEach(([r,k])=>','L.forEach(([r,k])=>')+'\n'
o+=g("const mac=")+'\n'+g("const MOM=")+'\n'+g("const pun=")+'\n'+g("const principal=").replace('/bas|pos|mas/','/bas|pos|mas/')+'\n'
b=g("const BP=",2);b=b[:b.index("],BT=")]+'];\n';o+=b
o+=open('/home/claude/uni/src/nexo_tail.js').read()
open('/home/claude/uni/nexo.js','w').write(o);print(len(o),len(rec))
