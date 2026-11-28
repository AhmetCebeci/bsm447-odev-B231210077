// ==========================================================
// DETAY EKRANI
// Seçilen haritanın ayrıntısını gösterecek (5. commit'te dolacak).
// Stack ile sekmelerin ÜSTÜNDE açılır.
// ==========================================================
import { StyleSheet, Text, View } from 'react-native';

export default function DetayEkrani() {
    return (
        <View style={styles.orta}>
            <Text style={styles.yazi}>Detay ekranı</Text>
        </View>
    );
}

const styles = StyleSheet.create({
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