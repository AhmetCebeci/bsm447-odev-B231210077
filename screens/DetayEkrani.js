// ==========================================================
// DETAY EKRANI
// Listede dokunulan haritanın ayrıntısını gösterir.
// Harita bilgisi navigasyon parametresiyle gelir (route.params) → global değişken yok.
// Stack ile sekmelerin ÜSTÜNDE açılır, geri oku otomatik gelir.
// ==========================================================

// ScrollView: içerik ekrana sığmazsa kaydırılabilsin (tek kayıt olduğu için FlatList gerekmez)
// useState: kayıtlı mı bilgisini tutmak için, useEffect: ekran açılınca kontrol etmek için
import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
// Kendi yazdığımız kayıt fonksiyonları (../ = bir üst klasöre çık, çünkü bu dosya screens içinde)
import { cikar, kaydet, kayitliMi } from '../storage';

// route: React Navigation'ın verdiği "teslim alınan paket"; içinde route.params var
export default function DetayEkrani({ route }) {
    // ---------------- 1. PARAMETREYİ AL ----------------
    // Listede navigate('Detay', { harita: item }) ile yollanan paketi açıyoruz
    const { harita } = route.params;

    // API'de narrativeDescription TÜM haritalarda boş (null) geliyor.
    // || (veya): soldaki boşsa sağdaki yedek yazı kullanılır → uygulama boş görünmez
    const aciklama =
        harita.narrativeDescription || 'API bu harita için açıklama göndermiyor.';

    // ---------------- 2. KAYIT DURUMU ----------------
    // kayitli: bu harita kaydedilenlerde var mı? (düğmenin yazısını ve rengini belirler)
    const [kayitli, setKayitli] = useState(false);

    // Ekran açılınca telefondaki kayıtlara bak → bu harita kayıtlı mı?
    // [harita.uuid]: farklı bir haritayla açılırsa yeniden kontrol et
    useEffect(() => {
        const kontrolEt = async () => {
            const sonuc = await kayitliMi(harita.uuid);
            setKayitli(sonuc);
        };
        kontrolEt();
    }, [harita.uuid]);

    // Düğmeye basınca: kayıtlıysa ÖNCE ONAY SOR sonra çıkar; değilse direkt kaydet
    const kaydetVeyaCikar = async () => {
        if (kayitli) {
            // EK KURAL 4: Silerken onay → "Emin misiniz?" penceresi
            // Alert cevabı BEKLEMEZ; o yüzden silme işi "Çıkar" düğmesinin onPress'inin İÇİNDE
            Alert.alert(
                'Emin misiniz?',                                          // başlık
                harita.displayName + ' kaydedilenlerden çıkarılsın mı?',  // mesaj
                [
                    // Vazgeç: onPress yok → pencere kapanır, kayıt KALIR
                    { text: 'Vazgeç', style: 'cancel' },
                    // Çıkar: basılırsa telefondan sil ve düğmeyi "Kaydet"e döndür
                    {
                        text: 'Çıkar',
                        style: 'destructive',   // iPhone'da kırmızı görünür
                        onPress: async () => {
                            await cikar(harita.uuid);
                            setKayitli(false);
                        },
                    },
                ]
            );
        } else {
            // Kaydetmede onay yok (kural sadece çıkarmayı kapsıyor)
            await kaydet(harita);
            setKayitli(true);
        }
    };

    // ---------------- 3. EKRAN ----------------
    return (
        <ScrollView>
            {/* KONU KARTI: detayda büyük görsel (splash) */}
            <Image source={{ uri: harita.splash }} style={styles.buyukResim} />

            <View style={styles.icerik}>
                {/* Haritanın adı */}
                <Text style={styles.ad}>{harita.displayName}</Text>

                {/* tacticalDescription doluysa göster ("A/B Bölgeleri" gibi)
            x && <Bileşen/> = "x varsa çiz, yoksa hiçbir şey çizme" */}
                {harita.tacticalDescription && (
                    <Text style={styles.rozet}>{harita.tacticalDescription}</Text>
                )}

                {/* KAYDET / ÇIKAR DÜĞMESİ
                    style dizisi: kayıtlıysa dugmeKayitli stili dugme'nin üstüne yazılır (renk değişir)
                    Yazı: kayitli ? doğruysa : yanlışsa (üçlü operatör) */}
                <Pressable
                    style={[styles.dugme, kayitli && styles.dugmeKayitli]}
                    onPress={kaydetVeyaCikar}
                >
                    <Text style={styles.dugmeYazi}>
                        {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
                    </Text>
                </Pressable>

                {/* KONU KARTI: açıklama (narrativeDescription ya da yedek yazı) */}
                <Text style={styles.baslik}>Açıklama</Text>
                <Text style={styles.metin}>{aciklama}</Text>

                {/* Koordinatlar doluysa göster */}
                {harita.coordinates && (
                    <>
                        <Text style={styles.baslik}>Koordinatlar</Text>
                        <Text style={styles.metin}>{harita.coordinates}</Text>
                    </>
                )}
            </View>
        </ScrollView>
    );
}

// ---------------- 4. STİLLER ----------------
const styles = StyleSheet.create({
    // Büyük görsel: ekran genişliğinde, 220 yüksekliğinde
    buyukResim: {
        width: '100%',
        height: 220,
        resizeMode: 'cover',   // kutuyu tamamen doldur (taşan kenarlar kırpılır)
    },
    // Görselin altındaki yazılar için kenar boşluğu
    icerik: {
        padding: 16,
    },
    // Harita adı: büyük, kırmızı
    ad: {
        color: '#ff4655',
        fontSize: 32,
        fontWeight: 'bold',
    },
    // "A/B Bölgeleri" etiketi: küçük, yuvarlak köşeli kutu
    rozet: {
        alignSelf: 'flex-start',   // sadece yazı kadar genişlesin (tüm satırı kaplamasın)
        marginTop: 8,
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 999,         // tam yuvarlak kenarlar
        backgroundColor: '#1f2d3a',
        color: '#ece8e1',
        fontSize: 13,
    },
    // Bölüm başlıkları ("Açıklama", "Koordinatlar")
    baslik: {
        color: '#768079',
        fontSize: 13,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 4,
    },
    // Normal metin
    metin: {
        color: '#ece8e1',
        fontSize: 16,
        lineHeight: 22,
    },
    // Kaydet düğmesi (kırmızı)
    dugme: {
        marginTop: 16,
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        backgroundColor: '#ff4655',
    },
    // Kayıtlıyken düğmenin rengi (koyu) → dugme stilinin ÜSTÜNE yazılır
    dugmeKayitli: {
        backgroundColor: '#2a3a47',
    },
    // Düğmenin yazısı
    dugmeYazi: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});