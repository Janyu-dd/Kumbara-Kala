import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ScrollView, Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../theme/colors';
import productsData from '../data/products.json';

export default function ArtisanScreen({ navigation }) {
  const [selected, setSelected] = useState(null);

  const artisanProducts = (artisan) =>
    productsData.products.filter((p) => artisan.productIds.includes(p.id));

  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={['#3D1A08', '#1A0F0A']} style={styles.header}>
        <Text style={styles.headerTitle}>👨‍🎨 Meet the Makers</Text>
        <Text style={styles.headerSub}>The heritage potters behind Kumbara-Kala</Text>
      </LinearGradient>

      <FlatList
        data={productsData.artisans}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.artisanCard}
            onPress={() => setSelected(item)}
            activeOpacity={0.85}
          >
            <LinearGradient colors={[COLORS.primary + '33', COLORS.surface]} style={styles.artisanGrad}>
              <Text style={styles.artisanEmoji}>{item.emoji}</Text>
              <View style={styles.artisanInfo}>
                <Text style={styles.artisanName}>{item.name}</Text>
                <Text style={styles.artisanVillage}>
                  <Ionicons name="location-outline" size={12} color={COLORS.textMuted} /> {item.village}
                </Text>
                <Text style={styles.artisanSpec}>{item.speciality}</Text>
                <Text style={styles.artisanQuote} numberOfLines={2}>"{item.quote}"</Text>
                <View style={styles.productCountRow}>
                  {artisanProducts(item).map((p) => (
                    <Text key={p.id} style={styles.productEmoji}>{p.emoji}</Text>
                  ))}
                  <Text style={styles.productCountText}>{item.productIds.length} products</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
            </LinearGradient>
          </TouchableOpacity>
        )}
      />

      {/* Artisan Detail Modal */}
      <Modal visible={!!selected} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            {selected && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <LinearGradient colors={[COLORS.primary + '44', COLORS.surface]} style={styles.modalHero}>
                  <Text style={styles.modalEmoji}>{selected.emoji}</Text>
                  <Text style={styles.modalName}>{selected.name}</Text>
                  <Text style={styles.modalVillage}>{selected.village}</Text>
                </LinearGradient>

                <View style={styles.modalBody}>
                  <View style={styles.quoteBox}>
                    <Ionicons name="chatbubble-outline" size={16} color={COLORS.gold} style={{ marginBottom: 6 }} />
                    <Text style={styles.quoteText}>"{selected.quote}"</Text>
                  </View>

                  <Text style={styles.sectionLabel}>Heritage Story</Text>
                  <Text style={styles.heritageText}>{selected.heritage}</Text>

                  <Text style={styles.sectionLabel}>Speciality</Text>
                  <Text style={styles.heritageText}>{selected.speciality}</Text>

                  <Text style={styles.sectionLabel}>Contact</Text>
                  <Text style={styles.heritageText}>{selected.phone}</Text>

                  <Text style={styles.sectionLabel}>Their Products</Text>
                  {artisanProducts(selected).map((p) => (
                    <TouchableOpacity
                      key={p.id}
                      style={styles.productRow}
                      onPress={() => { setSelected(null); navigation.navigate('ProductDetail', { product: p }); }}
                    >
                      <Text style={styles.productRowEmoji}>{p.emoji}</Text>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.productRowName}>{p.name}</Text>
                        <Text style={styles.productRowBenefit} numberOfLines={1}>{p.healthBenefit}</Text>
                      </View>
                      <Ionicons name="chevron-forward" size={16} color={COLORS.textMuted} />
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            )}
            <TouchableOpacity style={styles.closeBtn} onPress={() => setSelected(null)}>
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  headerSub: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  list: { padding: 16, gap: 14 },
  artisanCard: { borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border },
  artisanGrad: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  artisanEmoji: { fontSize: 48 },
  artisanInfo: { flex: 1 },
  artisanName: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  artisanVillage: { fontSize: 12, color: COLORS.textMuted, marginTop: 3 },
  artisanSpec: { fontSize: 12, color: COLORS.primary, fontWeight: '600', marginTop: 3 },
  artisanQuote: { fontSize: 12, color: COLORS.textMuted, fontStyle: 'italic', marginTop: 6, lineHeight: 17 },
  productCountRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  productEmoji: { fontSize: 18 },
  productCountText: { fontSize: 11, color: COLORS.textMuted, marginLeft: 4 },
  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: COLORS.background, borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '90%' },
  modalHero: { alignItems: 'center', padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  modalEmoji: { fontSize: 64, marginBottom: 8 },
  modalName: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  modalVillage: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  modalBody: { padding: 20 },
  quoteBox: { backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, borderLeftWidth: 3, borderLeftColor: COLORS.gold, marginBottom: 20 },
  quoteText: { fontSize: 14, color: COLORS.secondary, fontStyle: 'italic', lineHeight: 22 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: COLORS.primary, marginBottom: 6, marginTop: 16 },
  heritageText: { fontSize: 14, color: COLORS.textMuted, lineHeight: 22 },
  productRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.surface, borderRadius: 12, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: COLORS.border },
  productRowEmoji: { fontSize: 28 },
  productRowName: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  productRowBenefit: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  closeBtn: { margin: 16, backgroundColor: COLORS.surface, borderRadius: 14, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  closeBtnText: { color: COLORS.text, fontWeight: '700', fontSize: 15 },
});
