// ==========================================================
// KALICI VERİ (AsyncStorage)
// Kaydedilen haritaları telefonun kalıcı hafızasında tutar.
// Uygulama kapatılıp açılınca kayıtlar silinmez.
// Bütün kayıt işleri bu dosyada; ekranlar sadece bu fonksiyonları çağırır.
// ==========================================================
import AsyncStorage from '@react-native-async-storage/async-storage';

// Verinin hafızadaki adı (bir dolap çekmecesinin etiketi gibi)
const ANAHTAR = 'kaydedilenler';

// ---------------- KAYITLARI OKU ----------------
// AsyncStorage sadece YAZI saklar → okurken JSON.parse ile tekrar diziye çeviriyoruz.
// Hiç kayıt yoksa getItem null döner → o zaman boş dizi veriyoruz.
export async function kayitlariGetir() {
    const yazi = await AsyncStorage.getItem(ANAHTAR);
    return yazi ? JSON.parse(yazi) : [];
}

// ---------------- KAYDET ----------------
// Listeyi oku, harita zaten yoksa sonuna ekle, listeyi yazıya çevirip geri yaz.
export async function kaydet(harita) {
    const liste = await kayitlariGetir();
    // some: "listede bu uuid'e sahip bir harita var mı?" → aynı haritayı iki kez kaydetme
    if (liste.some((h) => h.uuid === harita.uuid)) {
        return;
    }
    // [...liste, harita] = eski listenin kopyası + sonuna yeni harita
    const yeniListe = [...liste, harita];
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
}

// ---------------- ÇIKAR ----------------
// filter: uuid'i bu OLMAYANLARI tut → o harita listeden düşer
export async function cikar(uuid) {
    const liste = await kayitlariGetir();
    const yeniListe = liste.filter((h) => h.uuid !== uuid);
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
}

// ---------------- KAYITLI MI? ----------------
// Detay ekranı açılınca düğmenin "Kaydet" mi "Çıkar" mı yazacağını bilmek için
export async function kayitliMi(uuid) {
    const liste = await kayitlariGetir();
    return liste.some((h) => h.uuid === uuid);
}