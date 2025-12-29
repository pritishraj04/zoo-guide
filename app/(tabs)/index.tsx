import CustomMap from '@/components/CustomMap';
import FeaturedCarousel from '@/components/FeaturedCarousel';
import MapSearchBar from '@/components/MapSearchBar';
import { IconSymbol } from '@/components/ui/icon-symbol';
import UnifiedAttractionCard from '@/components/UnifiedAttractionCard';
import { Colors } from '@/constants/Colors';
import { attractions } from '@/data/mockAttractions';
import { useUserLocation } from '@/hooks/useUserLocation';
import { getMapCoordinates } from '@/utils/GeoUtils';
import { findClosestNode, findPath } from '@/utils/PathFinder';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { location: userLocation } = useUserLocation();
  const [showFeatured, setShowFeatured] = useState(true);
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [route, setRoute] = useState<{ x: number; y: number }[]>([]); // Route state
  const router = useRouter();

  const visiblePins = useMemo(() => {
    if (!searchQuery) return attractions;
    return attractions.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  const selectedAttraction = useMemo(() =>
    attractions.find(a => a.id === selectedPinId),
    [selectedPinId]);

  const handleBackdropPress = () => {
    setShowFeatured(false);
  };

  const handPinPress = (id: string) => {
    setSelectedPinId(id);
    setShowFeatured(false); // Hide carousel if pin clicked
    setRoute([]); // Clear route on new selection
  };

  const handleNavigate = () => {
    if (!selectedAttraction) return;

    // Default start to a fixed point if no user location (for testing) or use actual location
    let startPos = { x: 50, y: 95 }; // Entrance
    if (userLocation) {
      const { latitude, longitude } = userLocation.coords;
      startPos = getMapCoordinates(latitude, longitude);
    }

    const startNodeId = findClosestNode(startPos.x, startPos.y);
    const endNodeId = findClosestNode(selectedAttraction.mapPosition.x, selectedAttraction.mapPosition.y);

    if (startNodeId && endNodeId) {
      const path = findPath(startNodeId, endNodeId);
      // Include start and end exact points for smoother look
      const fullPath = [
        { x: startPos.x, y: startPos.y },
        ...path,
        { x: selectedAttraction.mapPosition.x, y: selectedAttraction.mapPosition.y }
      ];
      setRoute(fullPath);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* LAYER 1: Custom Map (Base) */}
      <CustomMap
        userLocation={userLocation}
        attractions={visiblePins}
        onPinPress={handPinPress} // We lift state up
        selectedPinId={selectedPinId} // Pass down selection
        routePoints={route}
      />

      {/* LAYER 2: Backdrop (Middle) */}
      {showFeatured && (
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={handleBackdropPress}
        >
          <View style={styles.exploreHint}>
            <Text style={styles.exploreText}>Tap the map to explore</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* LAYER 3: Search HUD (Top) */}
      <MapSearchBar
        value={searchQuery}
        onChangeText={(text) => {
          setSearchQuery(text);
          if (showFeatured && text.length > 0) setShowFeatured(false);
        }}
        onTimingsPress={() => console.log('Navigate to Timings')}
      />

      {/* LAYER 4: Featured Carousel (Top Overlay) */}
      {showFeatured && (
        <FeaturedCarousel attractions={attractions} />
      )}

      {/* LAYER 5: Map Pin Overlay (Unified Card) (Bottom Overlay) */}
      {/* Only show if not featuring carousel and we have a selection */}
      {!showFeatured && selectedAttraction && (
        <View style={{ position: 'absolute', bottom: 0, width: '100%', zIndex: 100 }}>
          <UnifiedAttractionCard
            data={selectedAttraction}
            variant="map-overlay"
            onPress={() => router.push(`/attraction/${selectedAttraction.id}`)}
            onClose={() => setSelectedPinId(null)}
            onNavigate={handleNavigate}
          />
        </View>
      )}

      {/* LAYER 6: Toggle Button (FAB) */}
      {/* Hide if Featured is showing OR if a card is open */}
      {!showFeatured && !selectedAttraction && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => {
            setSelectedPinId(null);
            setShowFeatured(true);
            setRoute([]);
          }}
        >
          <IconSymbol name="star.fill" size={24} color="white" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exploreHint: {
    position: 'absolute',
    top: 180, // Approximate below search bar
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  exploreText: {
    color: 'white',
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 32,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 30, // Above map, below overlays
  }
});
