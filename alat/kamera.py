# Kode kamera dan pemeriksa variasi, dipakai rencana.py puisi 12 ke atas (Warna dan Senja). Panduan: panduan/kamera.md
# kam('KODE,x,y') -> ([x0,y0,zoom0,x1,y1,zoom1], opsi). x,y = titik yang dituju, satuan 1920x1080.
def kam(c):
    k, *q = c.split(','); x, y = (list(map(int, q)) + [960, 580][len(q):])[:2]
    if k not in SEMUA: raise SystemExit(f'Kode kamera tidak ada: {k}. Yang ada: ' + ', '.join(sorted(SEMUA)))
    return {
        # dasar
        'I': ([960,545,1.0,x,y,1.12], {}), 'O': ([x,y,1.12,960,545,1.0], {}),
        'G': ([900,y,1.04,1020,y,1.1], {}), 'H': ([1020,y,1.1,900,y,1.04], {}),
        'WIDE': ([960,540,1.0,960,535,1.04], {'drift':.4}),
        'CU': ([x,y-40,1.34,x,y-50,1.5], {'drift':.5,'pot':.7}),
        'ECU': ([x,y-50,1.68,x,y-55,1.88], {'drift':.4,'pot':.7}),
        'OTS': ([x-90,y-10,1.55,x+40,y-20,1.68], {'drift':.4}),
        'LOW': ([x,y+70,1.22,x,y-40,1.32], {}),
        'HIGH': ([x,y-90,1.28,x,y+20,1.18], {}),
        'DUTCH': ([x,y,1.24,x+18,y-10,1.34], {'rot0':-4.2,'rot1':4.2}),
        'TILT_UP': ([x,y+110,1.3,x,y-90,1.3], {'pot':.8}),
        'TILT_DOWN': ([x,y-90,1.3,x,y+110,1.3], {'pot':.8}),
        'PULL': ([x,y,1.42,960,540,1.02], {'ease':'keluar','pot':.7}),
        'PUSH': ([960,540,1.02,x,y,1.36], {'ease':'masuk','pot':.7}),
        'TRACK': ([x-110,y,1.14,x+110,y,1.14], {'orb':[-.35,.35]}),
        'DRIFT': ([x,y,1.1,x+12,y-8,1.18], {'drift':1.2}),
        'ORBIT': ([x,y,1.18,x,y,1.22], {'orb':[-.85,.85]}),
        'DOLLY': ([x,y,1.16,x,y,1.16], {'dolly':[-.65,.65]}),
        # 8 angle: adegannya digambar dari sudut itu, kameranya mengikuti
        'BAWAH': ([x,640,1.1,x,500,1.12], {}),
        'ATAS': ([x,y,1.2,x,y,1.06], {'rot0':-3,'rot1':2}),
        'BAHU': ([930,545,1.03,1000,545,1.09], {'fokus':[1,1],'buram':10}),
        'INTIP': ([x-20,y,1.03,x+20,y,1.13], {'fokus':[1,1],'buram':12,'pot':.7}),
        'MATA': ([x,y,1.03,x,y-10,1.1], {'drift':1,'fokus':[1,1],'buram':18}),
        'DETAIL': ([x,y,1.04,x,y,1.2], {'drift':.3,'pot':.8}),
        'JAUH': ([960,540,1.12,960,540,1.02], {'drift':.3,'pot':1}),
        'PANTUL': ([x,y-30,1.04,x,y+20,1.12], {'drift':.8}),
        # gerakan
        'FOKUS': ([950,545,1.03,970,545,1.08], {'fokus':[2,1],'buram':15}),
        'FOKUS_BALIK': ([970,545,1.08,950,545,1.03], {'fokus':[1,2],'buram':15}),
        'NAIK': ([x,y,3.0,960,540,1.02], {'pot':.8}),
        'TEMBUS': ([960,540,1.02,x,y,2.3], {'ease':'masuk','pot':1}),
        'IKUT': ([950,y,1.04,970,y,1.06], {'drift':.3,'fokus':[1,1],'buram':11}),
        'TIGA': ([960,545,1.02,960,545,1.02], {'potong':[[0,960,545,1.03],[.34,x,y+90,1.9],[.67,x,y+15,3.2]],'pot':.8}),
    }[k]

DASAR = {'I','O','G','H'}
ANGLE = {'BAWAH','ATAS','BAHU','INTIP','MATA','DETAIL','JAUH','PANTUL'}
GERAK = {'FOKUS','FOKUS_BALIK','NAIK','TEMBUS','IKUT','TIGA'}   # SAPUAN = transisi 's'
DEKAT = {'CU','ECU','DETAIL','TIGA'}
SEMUA = DASAR | ANGLE | GERAK | {'WIDE','CU','ECU','OTS','LOW','HIGH','DUTCH','TILT_UP','TILT_DOWN','PULL','PUSH','TRACK','DRIFT','ORBIT','DOLLY'}
dekat = lambda k: k in DEKAT

def periksa(Z, puncak):
    """Z: baris rencana asli (kamera masih berupa kode). Mengembalikan daftar yang harus diperbaiki."""
    S = []; n = len(Z); K = [z[2].split(',')[0] if isinstance(z[2], str) else None for z in Z]; N = [z[1] for z in Z]
    for nm in puncak:
        if nm not in N: S.append(f"PUNCAK: adegan '{nm}' tidak ada di Z")
        elif not any(dekat(K[i]) for i in range(n) if N[i] == nm): S.append(f"'{nm}' adalah kalimat terkuat: pakai gambar dekat ({', '.join(sorted(DEKAT))})")
    for i, (k, z) in enumerate(zip(K, Z)):
        if k is None: S.append(f"'{z[1]}': tulis kamera sebagai kode, bukan angka"); continue
        if i and k == K[i-1]: S.append(f"'{N[i-1]}' dan '{z[1]}' berturut-turut memakai {k}")
        if k == 'TEMBUS' and (i+1 == n or Z[i+1][3] != 't'): S.append(f"'{z[1]}' memakai TEMBUS: adegan sesudahnya harus bertransisi 't'")
        if z[3] == 't' and (i == 0 or K[i-1] != 'TEMBUS'): S.append(f"'{z[1]}' bertransisi 't': kamera adegan sebelumnya harus TEMBUS")
    if n < 8: return S   # rencana belum terisi
    if not puncak: S.append('PUNCAK masih kosong: isi nama adegan di kalimat terkuat')
    d = sum(k in DASAR for k in K)
    if d > .35*n: S.append(f'kamera dasar I/O/G/H dipakai {d} dari {n} gambar, paling banyak {int(.35*n)}')
    a = ANGLE & set(K); g = ({'FOKUS' if k == 'FOKUS_BALIK' else k for k in K} & GERAK) | ({'SAPUAN'} if any(z[3] == 's' for z in Z) else set())
    for nama, ada, semua, perlu in (('angle', a, ANGLE, min(6, n//4)), ('gerakan', g, (GERAK - {'FOKUS_BALIK'}) | {"SAPUAN"}, min(4, n//6))):
        if len(ada) < perlu: S.append(f"{nama} baru ada {len(ada)}, minimal {perlu}. Belum dipakai: {', '.join(sorted(semua - ada))}")
    return S

def laporkan(Z, puncak):
    S = periksa(Z, puncak)
    if S: raise SystemExit('KAMERA BELUM BERAGAM, perbaiki rencana.py:\n- ' + '\n- '.join(S))
    print('Kamera beragam:', len({z[2].split(',')[0] for z in Z}), 'jenis')
