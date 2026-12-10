// ==========================================================
// KAYDEDİLENLER EKRANI
// Telefonda (AsyncStorage) kayıtlı haritaları listeler.
// Uygulama kapatılıp açılınca kayıtlar yerinde durur.
// Satıra dokununca aynı Detay ekranı o haritayla açılır.
// ==========================================================

// useState: kayıtları tutmak için
// useCallback: useFocusEffect'e verilen fonksiyonu sabitlemek için (her çizimde yeniden oluşmasın)
import { useCallback, useState } from 'react';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
// useFocusEffect: ekran HER ÖNE GELDİĞİNDE çalışır (sekmeye her basışta, Detay'dan her dönüşte)
import { useFocusEffect } from '@react-navigation/native';
// Kendi kayıt fonksiyonlarımız (../ = bir üst klasör)
import { cikar, kayitlariGetir } from '../storage';

// navigation: Detay ekranına gitmek için
export default function KaydedilenlerEkrani({ navigation }) {
    // ---------------- 1. DURUM (STATE) ----------------
    // kayitlar: telefondan okunan kayıtlı haritalar (başta boş)
    const [kayitlar, setKayitlar] = useState([]);

    // ---------------- 2. VERİYİ OKU ----------------
    // Telefondaki kayıtları oku ve state'e yaz → ekran yeniden çizilir
    const yukle = async () => {
        const liste = await kayitlariGetir();
        setKayitlar(liste);
    };

    // Ekran her öne geldiğinde kayıtları yeniden oku.
    // useEffect yetmezdi: sekmeler hafızada kalır, useEffect sadece İLK açılışta çalışır;
    // Detay'da kaydedip buraya dönünce yeni kayıt görünmezdi.
    useFocusEffect(
        useCallback(() => {
            yukle();
        }, [])
    );

    // ✕ düğmesi → EK KURAL 4: Silerken onay
    // Artık bütün haritayı alıyor (mesajda adını göstermek için)
    const kayittanCikar = (harita) => {
        Alert.alert(
            'Emin misiniz?',
            harita.displayName + ' kaydedilenlerden çıkarılsın mı?',
            [
                // Vazgeç → hiçbir şey yapma, kayıt kalır
                { text: 'Vazgeç', style: 'cancel' },
                // Çıkar → telefondan sil, sonra listeyi yeniden oku
                {
                    text: 'Çıkar',
                    style: 'destructive',
                    onPress: async () => {
                        await cikar(harita.uuid);
                        yukle();
                    },
                },
            ]
        );
    };

    // ---------------- 3. EKRAN ----------------
    return (
        <FlatList
            data={kayitlar}
            // Anahtar yine uuid
            keyExtractor={(item) => item.uuid}
            renderItem={({ item }) => (
                // Satıra dokununca AYNI Detay ekranı bu haritayla açılır
                // (kayıtlı nesne API'den gelenle aynı olduğu için Detay hiç değişmeden çalışır)
                <Pressable
                    style={styles.satir}
                    onPress={() => navigation.navigate('Detay', { harita: item })}
                >
                    <Image source={{ uri: item.displayIcon }} style={styles.resim} />
                    {/* flex: 1 → ad kalan boşluğu kaplar, ✕ düğmesi sağ kenara itilir */}
                    <Text style={styles.ad}>{item.displayName}</Text>

                    {/* İç içe Pressable: dokunulan EN İÇTEKİ çalışır → ✕'e basınca Detay açılmaz */}
                    <Pressable style={styles.silDugme} onPress={() => kayittanCikar(item)}>
                        <Text style={styles.silYazi}>✕</Text>
                    </Pressable>
                </Pressable>
            )}
            // Satırların arasına ince çizgi
            ItemSeparatorComponent={() => <View style={styles.ayrac} />}
        />
    );
}

// ---------------- 4. STİLLER ----------------
const styles = StyleSheet.create({
    // Satır: resim, ad ve ✕ yan yana
    satir: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 10,
        paddingHorizontal: 16,
    },
    // Harita görseli
    resim: {
        width: 64,
        height: 64,
        resizeMode: 'contain',
    },
    // Harita adı: kalan boşluğu kaplar
    ad: {
        flex: 1,
        color: '#ece8e1',
        fontSize: 18,
        fontWeight: 'bold',
    },
    // ✕ düğmesi: yuvarlak, koyu
    silDugme: {
        width: 36,
        height: 36,
        borderRadius: 18,          // genişliğin yarısı → tam daire
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#2a3a47',
    },
    silYazi: {
        color: '#ff4655',
        fontSize: 16,
        fontWeight: 'bold',
    },
    // Satır arası çizgi
    ayrac: {
        height: 1,
        marginLeft: 92,
        backgroundColor: '#2a3a47',
    },
});