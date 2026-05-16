import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, FlatList, Animated, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import COLORS from '../theme/colors';
import productsData from '../data/products.json';

const { width } = Dimensions.get('window');
const FEATURED = productsData.products.slice(0, 4);

export default function HomeScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  const quickActions = [
    { icon: 'grid-outline', label: 'Catalog', sub: '9 Products', screen: 'Catalog', color: COLORS.primary },
    { icon: 'sparkles-outline', label: 'Story Card', sub: 'Generate Now', screen: 'StoryCard', color: COLORS.gold },
    { icon: 'people-outline', label: 'Artisans', sub: '3 Makers', screen: 'Artisans', color: COLORS.accent },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={['#3D1A08', '#1A0F0A']} style={styles.header}>
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <View style={styles.logoRow}>
              <Text style={styles.logoEmoji}>🏺</Text>
              <View>
                <Text style={styles.logoTitle}>Kumbara-Kala</Text>
                <Text style={styles.logoSub}>ಕುಂಬಾರ ಕಲೆ · State Pride</Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>Legacy Branding for{'\n'}Clay Artisans</Text>
            <Text style={styles.heroSub}>Generate Digital Story Cards · Share Health Benefits · Preserve Heritage</Text>
          </Animated.View>
        </LinearGradient>

        {/* Stats Strip */}
        <View style={styles.statsRow}>
          {[['9', 'Products'], ['3', 'Artisans'], ['3', 'Categories']].map(([num, label]) => (
            <View key={label} style={styles.statItem}>
              <Text style={styles.statNum}>{num}</Text>
              <Text style={styles.statLabel}>{label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsRow}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.label}
                style={styles.actionCard}
                onPress={() => navigation.navigate(action.screen)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[action.color + '33', action.color + '11']}
                  style={styles.actionGradient}
                >
                  <View style={[styles.actionIconBox, { backgroundColor: action.color + '22', borderColor: action.color + '44' }]}>
                    <Ionicons name={action.icon} size={26} color={action.color} />
                  </View>
                  <Text style={[styles.actionLabel, { color: action.color }]}>{action.label}</Text>
                  <Text style={styles.actionSub}>{action.sub}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Featured Products */}
        <Text style={styles.sectionTitle}>Featured Products</Text>
        <FlatList
          data={FEATURED}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.featuredCard}
              onPress={() => navigation.navigate('ProductDetail', { product: item })}
              activeOpacity={0.85}
            >
              <LinearGradient colors={[item.color + 'AA', item.color + '44']} style={styles.featuredGradient}>
                <Text style={styles.featuredEmoji}>{item.emoji}</Text>
              </LinearGradient>
              <View style={styles.featuredInfo}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{item.category}</Text>
                </View>
                <Text style={styles.featuredName}>{item.name}</Text>
                <Text style={styles.featuredBenefit} numberOfLines={2}>{item.healthBenefit}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Banner CTA */}
        <TouchableOpacity
          style={styles.ctaBanner}
          onPress={() => navigation.navigate('StoryCard')}
          activeOpacity={0.85}
        >
          <LinearGradient colors={[COLORS.primary, COLORS.primaryDark]} style={styles.ctaGradient}>
            <Ionicons name="sparkles" size={24} color={COLORS.white} />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.ctaTitle}>Generate a Story Card</Text>
              <Text style={styles.ctaSub}>Share the health benefits of clay on WhatsApp</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.white} style={{ marginLeft: 'auto' }} />
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 },
  logoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  logoEmoji: { fontSize: 36, marginRight: 12 },
  logoTitle: { fontSize: 22, fontWeight: '800', color: COLORS.secondary, letterSpacing: 0.5 },
  logoSub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  heroTitle: { fontSize: 28, fontWeight: '800', color: COLORS.text, lineHeight: 36, marginBottom: 10 },
  heroSub: { fontSize: 13, color: COLORS.textMuted, lineHeight: 20 },
  statsRow: {
    flexDirection: 'row', backgroundColor: COLORS.surface,
    marginHorizontal: 16, borderRadius: 14, padding: 16,
    marginTop: -14, elevation: 4, shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 6,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 22, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: COLORS.text, marginHorizontal: 16, marginTop: 24, marginBottom: 12 },
  actionsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
  actionCard: { flex: 1, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.border },
  actionGradient: { padding: 14, alignItems: 'center' },
  actionIconBox: { width: 46, height: 46, borderRadius: 23, justifyContent: 'center', alignItems: 'center', borderWidth: 1, marginBottom: 8 },
  actionLabel: { fontSize: 13, fontWeight: '700' },
  actionSub: { fontSize: 10, color: COLORS.textMuted, marginTop: 2 },
  featuredCard: {
    width: 180, marginRight: 12, borderRadius: 16, overflow: 'hidden',
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
  },
  featuredGradient: { height: 110, justifyContent: 'center', alignItems: 'center' },
  featuredEmoji: { fontSize: 48 },
  featuredInfo: { padding: 12 },
  categoryBadge: { backgroundColor: COLORS.primary + '33', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start', marginBottom: 6 },
  categoryBadgeText: { fontSize: 10, color: COLORS.primary, fontWeight: '600' },
  featuredName: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  featuredBenefit: { fontSize: 11, color: COLORS.textMuted, lineHeight: 16 },
  ctaBanner: { marginHorizontal: 16, marginTop: 24, borderRadius: 16, overflow: 'hidden' },
  ctaGradient: { flexDirection: 'row', alignItems: 'center', padding: 18 },
  ctaTitle: { fontSize: 15, fontWeight: '700', color: COLORS.white },
  ctaSub: { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 2, maxWidth: 200 },
});
