// ==========================================================
// KAYDEDİLENLER EKRANI
// Kaydedilen haritalar burada listelenecek (7. commit'te dolacak).
// Şimdilik sadece sekmenin çalıştığını görmek için bir yazı gösteriyor.
// ==========================================================
import { StyleSheet, Text, View } from 'react-native';

export default function KaydedilenlerEkrani() {
    return (
        <View style={styles.orta}>
            <Text style={styles.yazi}>Kaydedilen haritalar burada listelenecek</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    // İçeriği tam ortaya koyar
    orta: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    yazi: {
        color: '#ece8e1',
        fontSize: 16,
    },
});