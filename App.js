// ==========================================================
// UYGULAMANIN GİRİŞ NOKTASI + NAVİGASYON İSKELETİ
// Yapı:  Stack ─┬─ "Ana"   → Sekmeler (Haritalar | Kaydedilenler)
//               └─ "Detay" → sekmelerin ÜSTÜNDE açılan detay ekranı
// ==========================================================

import { StatusBar } from 'expo-status-bar';
// NavigationContainer: bütün navigasyonu saran ana kutu
// DarkTheme: React Navigation'ın hazır koyu teması (renklerini değiştireceğiz)
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
// Stack: ekranları iskambil destesi gibi üst üste açar
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// Tab: alt sekme çubuğu
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// Sekme simgeleri için hazır ikon seti
import { Ionicons } from '@expo/vector-icons';

// Kendi ekranlarımız
import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani';

// Navigator'ları oluştur (her biri ekran tanımlamak için Navigator + Screen verir)
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// TEMA: hazır koyu temayı kopyala (...DarkTheme), sadece renkleri Valorant renkleriyle değiştir
const tema = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#ff4655',    // seçili sekme ve vurgu rengi (kırmızı)
    background: '#0f1923', // bütün ekranların arka planı
    card: '#1f2d3a',       // üst başlık çubuğu ve alt sekme çubuğu
    text: '#ece8e1',       // başlık yazıları
    border: '#2a3a47',     // çubukların kenar çizgisi
  },
};

// ---------------- ALT SEKMELER ----------------
function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Haritalar"            // ekranın kimliği
        component={ListeEkrani}     // gösterilecek bileşen
        options={{
          title: 'Valorant Haritaları',   // üst başlıkta görünen yazı
          tabBarLabel: 'Haritalar',       // alt sekmede görünen yazı
          // Simge: React Navigation rengi (seçili = kırmızı, değil = gri) ve boyutu kendisi verir
          tabBarIcon: ({ color, size }) => <Ionicons name="map" color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
}

// ---------------- ANA UYGULAMA ----------------
export default function App() {
  return (
    <NavigationContainer theme={tema}>
      <Stack.Navigator>
        {/* Destenin en altı: sekmeler. headerShown: false → sekmenin kendi başlığı var, iki başlık üst üste çıkmasın */}
        <Stack.Screen name="Ana" component={Sekmeler} options={{ headerShown: false }} />
        {/* Destenin üstüne açılan detay ekranı (geri oku otomatik gelir) */}
        <Stack.Screen name="Detay" component={DetayEkrani} />
      </Stack.Navigator>
      {/* Koyu arka planda saat/şarj simgeleri beyaz görünsün */}
      <StatusBar style="light" />
    </NavigationContainer>
  );
}