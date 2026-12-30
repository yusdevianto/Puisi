# Cahaya mengikuti emosi dan benda di depan kamera, dipakai rencana.py puisi 12 ke atas. Panduan: panduan/kedalaman.md
CAHAYA={'gelap','temaram','hangat'}
# emosi -> (cahaya, pengali kuat). Yang tidak ada di sini tanpa cahaya tambahan
EMOSI={'sedih':('gelap',1),'hancur':('gelap',1.1),'sepi':('gelap',1),'cemas':('gelap',.9),'kecewa':('gelap',.75),'marah':('gelap',.8),'lelah':('temaram',1),'rindu':('temaram',1),
 'bahagia':('hangat',.8),'cinta':('hangat',.9),'haru':('hangat',.8),'harap':('hangat',1),'doa':('temaram',.8)}
# arahan 'depan' -> nama alat di gaya/*/kedalaman.js
DEPAN={'ranting':'rantingDepan','bunga':'bungaDepan','tirai':'tiraiDepan','pagar':'pagarDepan','kusen':'kusenDepan','lain':'DEPAN'}
# gambar dekat dan gambar yang sudah punya benda depan tidak diberi lagi; TEMBUS, NAIK, dan TIGA membuat benda depan membesar menutupi layar
TANPA_DEPAN={'CU','ECU','DETAIL','TIGA','BAHU','INTIP','MATA','FOKUS','FOKUS_BALIK','TEMBUS','NAIK','ATAS','PANTUL','OTS'}
kode=lambda z:z[2].split(',')[0] if isinstance(z[2],str) else ''
def cahaya(z):
    """[nama, x, y, kuat] atau None. Arahan 'cahaya': tidak ditulis = mengikuti emosi, '-' = tanpa, atau 'gelap,x,y,kuat' (x,y = yang tetap terang, satuan 1920x1080)."""
    a=z[8] if len(z)>8 else {};c=a.get('cahaya','')
    if c=='-':return None
    n,*q=c.split(',') if c else ['']
    if n and n not in CAHAYA:raise SystemExit(f"'{z[1]}': cahaya '{n}' tidak ada. Pilihan: {', '.join(sorted(CAHAYA))}, atau '-'")
    b,m=EMOSI.get(a.get('emosi'),('',1));n=n or b
    if not n:return None
    t=z[2].split(',')[1:] if isinstance(z[2],str) else []
    x,y=(int(q[0]),int(q[1])) if len(q)>1 else (int(t[0]),int(t[1])) if len(t)>1 else (960,540)
    k=float(q[2]) if len(q)>2 else m*(.45+.55*a.get('kuat',.3))
    return [n,x,y,round(min(1,k),2)]
def terangi(kam,z):
    c=cahaya(z);return (kam[0],{**kam[1],'cahaya':c}) if c else kam
def batas(n):return (0,n) if n<12 else (max(2,-(-n//10)),int(n*.35))
def pasang_depan(G,puncak):
    """Rancangan pertama: benda depan di gambar luas, tidak berturut-turut, sekitar seperlima gambar."""
    J=['ranting','tirai','bunga','lain'];n=len(G);k=0;akhir=-9
    for g in G:g['depan']='-'
    for lebar in({'JAUH','WIDE','PULL','TRACK','IKUT','ORBIT','LOW'},{'DRIFT','PUSH','HIGH','TILT_UP','TILT_DOWN','BAWAH','DUTCH','DOLLY'}):
        for i,g in enumerate(G):
            if k>=max(batas(n)[0],round(n*.2)):return
            if g in puncak or g['kam'].split(',')[0] not in lebar or g['lama']<2.4 or any(G[j]['depan']!='-' for j in(i-1,i+1) if 0<=j<n):continue
            g['depan']=J[k%len(J)];k+=1
def periksa(O):
    S=[];n=len(O);D=[o for o in O if o['depan']!='-'];a,b=batas(n)
    for o in D:
        if o['depan'] not in DEPAN:S.append(f"'{o['adegan']}': depan '{o['depan']}' tidak ada. Pilihan: {', '.join(DEPAN)}, atau '-'")
        if o['kamera'].split(',')[0] in TANPA_DEPAN:S.append(f"'{o['adegan']}': kamera {o['kamera'].split(',')[0]} tidak cocok dengan benda depan")
    for x,y in zip(O,O[1:]):
        if x['depan']!='-'!=y['depan']:S.append(f"'{x['adegan']}' dan '{y['adegan']}' berturut-turut memakai benda depan")
    if len(D)<a:S.append(f'benda di depan kamera baru di {len(D)} gambar, minimal {a}')
    if n>=12 and len(D)>b:S.append(f'benda di depan kamera ada di {len(D)} gambar, paling banyak {b} supaya tidak menjadi tempelan')
    return S
