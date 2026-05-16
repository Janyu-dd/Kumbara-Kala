import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Share, Alert, FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import COLORS from '../theme/colors';
import productsData from '../data/products.json';

const ARTISAN_KEY = '@kumbara_artisan';

export default function StoryCardScreen({ route }) {
  const preSelected = route?.params?.product || null;
  const [selectedProduct, setSelectedProduct] = useState(preSelected);
  const [artisanName, setArtisanName] = useState('');
  const [artisanPhone, setArtisanPhone] = useState('');
  const [artisanVillage, setArtisanVillage] = useState('');
  const [step, setStep] = useState(preSelected ? 2 : 1);

  useEffect(() => {
    AsyncStorage.getItem(ARTISAN_KEY).then((val) => {
      if (val) {
        const saved = JSON.parse(val);
        setArtisanName(saved.name || '');
        setArtisanPhone(saved.phone || '');
        setArtisanVillage(saved.village || '');
      }
    });
  }, []);

  useEffect(() => {
    if (preSelected) {
      setSelectedProduct(preSelected);
      setStep(2);
    }
  }, [preSelected]);

  const saveArtisan = async () => {
    await AsyncStorage.setItem(ARTISAN_KEY, JSON.stringify({ name: artisanName, phone: artisanPhone, village: artisanVillage }));
  };

  const handleShare = async () => {
    if (!artisanName.trim()) {
      Alert.alert('Missing Info', 'Please enter your name to sign the story card.');
      return;
    }
    await saveArtisan();
    const p = selectedProduct;
    const msg =
      `🏺 *${p.name}* — Kumbara-Kala Story Card\n` +
      `━━━━━━━━━━━━━━━━━━\n\n` +
      `${p.emoji} *Product:* ${p.name}\n` +
      `📂 *Category:* ${p.category}\n\n` +
      `✅ *Health Benefit:*\n_${p.healthBenefit}_\n\n` +
      `🔬 *Science Fact:*\n_${p.scienceFact}_\n\n` +
      `━━━━━━━━━━━━━━━━━━\n` +
      `👨‍🎨 *Made by:* ${artisanName}\n` +
      (artisanVillage ? `📍 *Village:* ${artisanVillage}\n` : '') +
      (artisanPhone ? `📞 *Contact:* ${artisanPhone}\n` : '') +
      `\n🌿 *Kumbara-Kala* — Legacy Branding for Clay Artisans\n` +
      `Support traditional pottery. Go plastic-free! 🏺`;
    await Share.share({ message: msg });
  };

  // Step 1 — Pick a product
  if (step === 1) {
    return (
      <SafeAreaView style={styles.safe}>
        <LinearGradient colors={['#3D1A08', '#1A0F0A']} style={styles.header}>
          <Text style={styles.headerTitle}>✨ Story Card</Text>
          <Text style={styles.headerSub}>Select a product to generate a card</Text>
        </LinearGradient>
        <FlatList
          data={productsData.products}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.pickCard}
              onPress={() => { setSelectedProduct(item); setStep(2); }}
              activeOpacity={0.8}
            >
              <LinearGradient colors={[item.color + 'AA', item.color + '44']} style={styles.pickGrad}>
                <Text style={{ fontSize: 40 }}>{item.emoji}</Text>
              </LinearGradient>
              <Text style={styles.pickName}>{item.name}</Text>
              <Text style={styles.pickCat}>{item.category}</Text>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    );
  }

  // Step 2 — Fill artisan info + preview card
  const p = selectedProduct;
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#3D1A08', '#1A0F0A']} style={styles.header}>
          <TouchableOpacity onPress={() => setStep(1)} style={styles.changeBtn}>
            <Ionicons name="swap-horizontal" size={14} color={COLORS.primary} />
            <Text style={styles.changeBtnText}>Change Product</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>✨ Story Card</Text>
          <Text style={styles.headerSub}>Preview & share your digital story card</Text>
        </LinearGradient>

        {/* STORY CARD PREVIEW */}
        <View style={styles.cardWrap}>
          <LinearGradient colors={[p.color + 'EE', '#2D1008', '#1A0A04']} style={styles.storyCard}>
            {/* Card Header */}
            <View style={styles.cardBrand}>
              <Text style={styles.brandEmoji}>🏺</Text>
              <Text style={styles.brandName}>Kumbara-Kala</Text>
            </View>
            <View style={styles.divider} />
            {/* Product */}
            <Text style={styles.cardProductEmoji}>{p.emoji}</Text>
            <Text style={styles.cardProductName}>{p.name}</Text>
            <View style={styles.cardBadge}><Text style={styles.cardBadgeText}>{p.category}</Text></View>
            {/* Health Benefit */}
            <View style={styles.cardBenefitBox}>
              <Text style={styles.cardBenefitLabel}>✅ Health Benefit</Text>
              <Text style={styles.cardBenefitText}>{p.healthBenefit}</Text>
            </View>
            {/* Science Fact */}
            <View style={styles.cardScienceBox}>
              <Text style={styles.cardScienceLabel}>🔬 Science Fact</Text>
              <Text style={styles.cardScienceText}>{p.scienceFact}</Text>
            </View>
            <View style={styles.divider} />
            {/* Artisan Footer */}
            <View style={styles.cardArtisanRow}>
              <Text style={styles.cardArtisanEmoji}>👨‍🎨</Text>
              <View>
                <Text style={styles.cardArtisanName}>{artisanName || 'Your Name'}</Text>
                {artisanVillage ? <Text style={styles.cardArtisanVillage}>📍 {artisanVillage}</Text> : null}
                {artisanPhone ? <Text style={styles.cardArtisanPhone}>📞 {artisanPhone}</Text> : null}
              </View>
            </View>
            <Text style={styles.cardTagline}>🌿 Go Plastic-Free · Support Clay Artisans</Text>
          </LinearGradient>
        </View>

        {/* Artisan Info Form */}
        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Your Details (Artisan Signature)</Text>
          {[
            { placeholder: 'Your Name *', value: artisanName, onChange: setArtisanName, icon: 'person-outline' },
            { placeholder: 'Your Village / City', value: artisanVillage, onChange: setArtisanVillage, icon: 'location-outline' },
            { placeholder: 'Phone Number', value: artisanPhone, onChange: setArtisanPhone, icon: 'call-outline', keyboardType: 'phone-pad' },
          ].map((field) => (
            <View key={field.placeholder} style={styles.inputRow}>
              <Ionicons name={field.icon} size={18} color={COLORS.textMuted} style={{ marginRight: 10 }} />
              <TextInput
                style={styles.input}
                placeholder={field.placeholder}
                placeholderTextColor={COLORS.textMuted}
                value={field.value}
                onChangeText={field.onChange}
                keyboardType={field.keyboardType}
              />
            </View>
          ))}
        </View>

        {/* Share Button */}
        <TouchableOpacity style={styles.shareWrap} onPress={handleShare} activeOpacity={0.85}>
          <LinearGradient colors={[COLORS.primary, COLORS.primaryDark]} style={styles.shareBtn}>
            <Ionicons name="share-social" size={20} color={COLORS.white} />
            <Text style={styles.shareBtnText}>Share Story Card via WhatsApp</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: COLORS.text },
  headerSub: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  changeBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 10 },
  changeBtnText: { fontSize: 13, color: COLORS.primary, fontWeight: '600' },
  grid: { padding: 16, gap: 12 },
  pickCard: { flex: 1, margin: 4, backgroundColor: COLORS.surface, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border, alignItems: 'center', paddingBottom: 12 },
  pickGrad: { width: '100%', height: 90, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  pickName: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  pickCat: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  cardWrap: { margin: 16 },
  storyCard: { borderRadius: 20, padding: 20, alignItems: 'center' },
  cardBrand: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 12 },
  brandEmoji: { fontSize: 20 },
  brandName: { fontSize: 16, fontWeight: '800', color: COLORS.secondary, letterSpacing: 1 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)', width: '100%', marginVertical: 12 },
  cardProductEmoji: { fontSize: 64, marginBottom: 8 },
  cardProductName: { fontSize: 22, fontWeight: '800', color: COLORS.white, textAlign: 'center' },
  cardBadge: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, marginTop: 6, marginBottom: 14 },
  cardBadgeText: { fontSize: 11, color: COLORS.white, fontWeight: '600' },
  cardBenefitBox: { backgroundColor: 'rgba(74,124,89,0.3)', borderRadius: 12, padding: 12, width: '100%', marginBottom: 10 },
  cardBenefitLabel: { fontSize: 12, color: COLORS.accentLight, fontWeight: '700', marginBottom: 4 },
  cardBenefitText: { fontSize: 13, color: COLORS.white, lineHeight: 20 },
  cardScienceBox: { backgroundColor: 'rgba(193,68,14,0.3)', borderRadius: 12, padding: 12, width: '100%', marginBottom: 10 },
  cardScienceLabel: { fontSize: 12, color: COLORS.primaryLight, fontWeight: '700', marginBottom: 4 },
  cardScienceText: { fontSize: 12, color: COLORS.secondary, lineHeight: 18 },
  cardArtisanRow: { flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', marginTop: 4 },
  cardArtisanEmoji: { fontSize: 28 },
  cardArtisanName: { fontSize: 14, fontWeight: '700', color: COLORS.white },
  cardArtisanVillage: { fontSize: 11, color: COLORS.secondary, marginTop: 2 },
  cardArtisanPhone: { fontSize: 11, color: COLORS.secondary },
  cardTagline: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 12, textAlign: 'center' },
  formSection: { marginHorizontal: 16, marginBottom: 16 },
  formTitle: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: COLORS.border, marginBottom: 10 },
  input: { flex: 1, color: COLORS.text, fontSize: 14 },
  shareWrap: { marginHorizontal: 16, borderRadius: 16, overflow: 'hidden' },
  shareBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 16 },
  shareBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.white },
});
