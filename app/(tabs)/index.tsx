import CustomMap, { CustomMapRef } from '@/components/CustomMap';
import FeaturedCarousel from '@/components/FeaturedCarousel';
import FilterModal, { FilterState } from '@/components/FilterModal';
import MapFilterButton from '@/components/MapFilterButton';
import MapSearchBar from '@/components/MapSearchBar';
import MapZoomControls from '@/components/MapZoomControls';
import NavigationHeader from '@/components/NavigationHeader';
import { IconSymbol } from '@/components/ui/icon-symbol';
import UnifiedAttractionCard from '@/components/UnifiedAttractionCard';
import { Colors } from '@/constants/Colors';
import { attractions } from '@/data/mockAttractions';
import { useUserLocation } from '@/hooks/useUserLocation';
import { getMapCoordinates } from '@/utils/GeoUtils';
import { findClosestNode, findPath } from '@/utils/PathFinder';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { location: userLocation } = useUserLocation();
  const [showFeatured, setShowFeatured] = useState(true);
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [route, setRoute] = useState<{ x: number; y: number }[]>([]); // Route state
  const [navDestination, setNavDestination] = useState<typeof attractions[0] | null>(null); // Persistent destination
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    Restroom: true,
    Food: true,
    FirstAid: true,
    Mammal: true,
    Reptile: true,
    Bird: true,
    Plant: true,
  });

  const router = useRouter();
  const mapRef = useRef<CustomMapRef>(null);

  const isNavigating = route.length > 0;

  const visiblePins = useMemo(() => {
    let result = attractions;
    // Apply Search
    if (searchQuery) {
      result = result.filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    // Apply Filters
    result = result.filter(a => {
      // If it's an animal/plant, check broad categories
      if (['Mammal', 'Bird', 'Reptile', 'Plant'].includes(a.category)) {
        return filters[a.category as keyof FilterState];
      }
      // If it's an amenity
      if (['Restroom', 'Food', 'FirstAid'].includes(a.category)) {
        return filters[a.category as keyof FilterState];
      }
      // Others (Exit, SelfiePoint) always show? Or map to closest?
      // Let's assume others show for now unless specific filter additions.
      return true;
    });
    return result;
  }, [searchQuery, filters]);

  const selectedAttraction = useMemo(() =>
    attractions.find(a => a.id === selectedPinId),
    [selectedPinId]);

  const handleBackdropPress = () => {
    setShowFeatured(false);
  };

  const handPinPress = (id: string) => {
    setSelectedPinId(id);
    setShowFeatured(false); // Hide carousel if pin clicked
    // Route logic: If we click a pin, do we clear route?
    // User "The Route Line should remain visible on the map even if the card is closed."
    // If I click a NEW pin, maybe I want to see that pin's details. 
    // If I am navigating, I might want to keep navigation active unless I explicitly cancel.
    // Changing standard behavior: Clicking a pin does NOT clear route.
    // Only "X" clears route.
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
      setNavDestination(selectedAttraction); // Persist destination
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* LAYER 1: Custom Map (Base) */}
      {/* LAYER 1: Custom Map (Base) */}
      <CustomMap
        ref={mapRef}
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
      {/* LAYER 3: Search HUD (Top) or Navigation Header */}
      {isNavigating && navDestination ? (
        <NavigationHeader
          destinationName={navDestination.name}
          onExit={() => {
            setRoute([]);
            setNavDestination(null);
            // Optional: Recenter map or something
          }}
        />
      ) : (
        <MapSearchBar
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            if (showFeatured && text.length > 0) setShowFeatured(false);
          }}
          onTimingsPress={() => console.log('Navigate to Timings')}
        />
      )}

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

      {/* LAYER 6: Map Controls (Filter & Zoom) */}

      {/* Filter Button - Show when exploring (not navigating) */}
      {!isNavigating && (
        <MapFilterButton
          onPress={() => setFilterModalVisible(true)}
          isActive={Object.values(filters).some(v => !v)} // Active if any filter is off
        />
      )}

      {/* Zoom Controls - Adjust bottom based on overlay */}
      {!showFeatured && (
        <MapZoomControls
          onZoomIn={() => mapRef.current?.zoomIn()}
          onZoomOut={() => mapRef.current?.zoomOut()}
          bottomInset={selectedAttraction || isNavigating ? 300 : 160}
        />
      )}

      {/* LAYER 7: Floating Action Buttons */}

      {/* Search/Featured Toggle - Only when exploring freely */}
      {!showFeatured && !selectedAttraction && !isNavigating && (
        <TouchableOpacity
          style={[styles.fab, { borderRadius: 12 }]} // Squared styling (rounded-md approx 12)
          onPress={() => {
            setSelectedPinId(null);
            setShowFeatured(true);
            setRoute([]);
            setNavDestination(null);
          }}
        >
          <IconSymbol name="star.fill" size={24} color="white" />
        </TouchableOpacity>
      )}

      {/* Recenter Button - Always show availability when map is main view */}
      {/* Adjust bottom position if other elements are present */}
      {!showFeatured && (
        <TouchableOpacity
          style={[
            styles.fab,
            { bottom: (selectedAttraction || isNavigating) ? 200 : 100, borderRadius: 12 } // Squared styling
          ]}
          onPress={() => mapRef.current?.recenterMap()}
        >
          <IconSymbol name="scope" size={24} color="white" />
        </TouchableOpacity>
      )}

      <FilterModal
        visible={filterModalVisible}
        onClose={() => setFilterModalVisible(false)}
        filters={filters}
        onFilterChange={(key, value) => setFilters(prev => ({ ...prev, [key]: value }))}
      />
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
