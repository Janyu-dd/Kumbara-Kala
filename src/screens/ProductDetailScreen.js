import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../theme/colors';
import productsData from '../data/products.json';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const artisan = productsData.artisans.find((a) => a.id === product.artisanId);

  const handleShare = async () => {
    const msg = `🏺 *${product.name}* — Kumbara-Kala\n\n✅ *Health Benefit:*\n${product.healthBenefit}\n\n🔬 *Science Fact:*\n${product.scienceFact}\n\n👨‍🎨 *Artisan:* ${artisan?.name} from ${artisan?.village}\n\n🌿 Support traditional clay artisans!`;
    await Share.share({ message: msg });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.text} />
        </TouchableOpacity>

        <LinearGradient colors={[product.color + 'DD', product.color + '33', COLORS.background]} style={styles.hero}>
          <Text style={styles.heroEmoji}>{product.emoji}</Text>
        </LinearGradient>

        <View style={styles.body}>
          <View style={styles.badge}><Text style={styles.badgeText}>{product.category}</Text></View>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <LinearGradient colors={[COLORS.accent + '33', COLORS.accent + '11']} style={styles.benefitCard}>
            <View style={styles.rowHeader}>
              <Ionicons name="leaf" size={18} color={COLORS.accent} />
              <Text style={[styles.cardTitle, { color: COLORS.accent }]}>Health Benefit</Text>
            </View>
            <Text style={styles.cardText}>{product.healthBenefit}</Text>
          </LinearGradient>

          <LinearGradient colors={[COLORS.primary + '33', COLORS.primary + '11']} style={styles.benefitCard}>
            <View style={styles.rowHeader}>
              <Ionicons name="flask" size={18} color={COLORS.primary} />
              <Text style={[styles.cardTitle, { color: COLORS.primary }]}>Science Fact</Text>
            </View>
            <Text style={styles.cardText}>{product.scienceFact}</Text>
          </LinearGradient>

          {artisan && (
            <View style={styles.artisanCard}>
              <Text style={styles.artisanEmoji}>{artisan.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.artisanName}>{artisan.name}</Text>
                <Text style={styles.artisanVillage}>{artisan.village}</Text>
                <Text style={styles.artisanSpec}>{artisan.speciality}</Text>
              </View>
            </View>
          )}

          <View style={styles.ecoRow}>
            {['100% Natural', 'Biodegradable', 'Plastic-Free', 'Handmade'].map((tag) => (
              <View key={tag} style={styles.ecoTag}>
                <Text style={styles.ecoText}>✓ {tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
          <Ionicons name="share-social-outline" size={20} color={COLORS.primary} />
          <Text style={styles.shareBtnText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.generateBtn} onPress={() => navigation.navigate('StoryCard', { product })}>
          <LinearGradient colors={[COLORS.primary, COLORS.primaryDark]} style={styles.generateGrad}>
            <Ionicons name="sparkles" size={18} color={COLORS.white} />
            <Text style={styles.generateText}>Generate Story Card</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  backBtn: { position: 'absolute', top: 16, left: 16, zIndex: 10, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20, padding: 8 },
  hero: { height: 240, justifyContent: 'center', alignItems: 'center' },
  heroEmoji: { fontSize: 88 },
  body: { padding: 20 },
  badge: { backgroundColor: COLORS.primary + '33', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 8 },
  badgeText: { fontSize: 12, color: COLORS.primary, fontWeight: '700' },
  productName: { fontSize: 28, fontWeight: '800', color: COLORS.text, marginBottom: 10 },
  description: { fontSize: 14, color: COLORS.textMuted, lineHeight: 22, marginBottom: 18 },
  benefitCard: { borderRadius: 16, padding: 16, marginBottom: 14 },
  rowHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  cardTitle: { fontSize: 14, fontWeight: '700' },
  cardText: { fontSize: 14, color: COLORS.text, lineHeight: 22 },
  artisanCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: COLORS.border, marginBottom: 16 },
  artisanEmoji: { fontSize: 36 },
  artisanName: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  artisanVillage: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  artisanSpec: { fontSize: 11, color: COLORS.primary, marginTop: 4, fontWeight: '600' },
  ecoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  ecoTag: { backgroundColor: COLORS.accent + '22', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  ecoText: { fontSize: 11, color: COLORS.accent, fontWeight: '600' },
  bottomBar: { flexDirection: 'row', padding: 16, gap: 12, backgroundColor: COLORS.tabBar, borderTopWidth: 1, borderTopColor: COLORS.border },
  shareBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 14, borderWidth: 1, borderColor: COLORS.primary },
  shareBtnText: { color: COLORS.primary, fontWeight: '700', fontSize: 14 },
  generateBtn: { flex: 1, borderRadius: 14, overflow: 'hidden' },
  generateGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14 },
  generateText: { color: COLORS.white, fontWeight: '700', fontSize: 15 },
});
