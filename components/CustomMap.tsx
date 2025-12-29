import MapPin from '@/components/MapPin';
import { Colors } from '@/constants/Colors';
import { Attraction } from '@/data/mockAttractions';
import { getMapCoordinates } from '@/utils/GeoUtils';
import { LocationObject } from 'expo-location';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

const IMAGE_SOURCE = require('@/assets/zoo_map.png');

import MapRoute from '@/components/MapRoute';

interface CustomMapProps {
    userLocation: LocationObject | null;
    attractions: Attraction[];
    onPinPress: (id: string) => void;
    selectedPinId: string | null;
    routePoints?: { x: number; y: number }[];
}

export default function CustomMap({ userLocation, attractions, onPinPress, selectedPinId, routePoints }: CustomMapProps) {
    const scale = useSharedValue(1);
    const savedScale = useSharedValue(1);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const savedTranslateX = useSharedValue(0);
    const savedTranslateY = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .onUpdate((e) => {
            translateX.value = savedTranslateX.value + e.translationX;
            translateY.value = savedTranslateY.value + e.translationY;
        })
        .onEnd(() => {
            savedTranslateX.value = translateX.value;
            savedTranslateY.value = translateY.value;
        });

    const pinchGesture = Gesture.Pinch()
        .onUpdate((e) => {
            scale.value = savedScale.value * e.scale;
        })
        .onEnd(() => {
            savedScale.value = scale.value;
            if (scale.value < 1) {
                scale.value = withTiming(1);
                savedScale.value = 1;
                translateX.value = withTiming(0);
                translateY.value = withTiming(0);
                savedTranslateX.value = 0;
                savedTranslateY.value = 0;
            }
        });

    const composedGesture = Gesture.Simultaneous(panGesture, pinchGesture);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { scale: scale.value },
        ],
    }));

    const markerPosition = useMemo(() => {
        if (!userLocation) return null;
        const { latitude, longitude } = userLocation.coords;
        const { x, y } = getMapCoordinates(latitude, longitude);
        return { x, y };
    }, [userLocation]);

    return (
        <View style={styles.container}>
            <GestureDetector gesture={composedGesture}>
                <Animated.View style={[styles.mapContainer, animatedStyle]}>
                    <Animated.Image
                        source={IMAGE_SOURCE}
                        style={styles.mapImage}
                        resizeMode="contain"
                    />

                    {routePoints && <MapRoute routePoints={routePoints} />}

                    {attractions.map((attraction) => (
                        <MapPin
                            key={attraction.id}
                            attraction={attraction}
                            isSelected={selectedPinId === attraction.id}
                            onPress={() => onPinPress(attraction.id)}
                        />
                    ))}

                    {markerPosition && (
                        <View
                            style={[
                                styles.marker,
                                {
                                    left: `${markerPosition.x}%`,
                                    top: `${markerPosition.y}%`,
                                    transform: [{ translateX: -10 }, { translateY: -10 }],
                                },
                            ]}
                        >
                            <View style={styles.markerDot} />
                            <View style={styles.markerRing} />
                        </View>
                    )}
                </Animated.View>
            </GestureDetector>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e6e6e6',
        overflow: 'hidden',
    },
    mapContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
    },
    mapImage: {
        width: '100%',
        height: '100%',
    },
    marker: {
        position: 'absolute',
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 20,
    },
    markerDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: Colors.functional.restroom,
        borderWidth: 2,
        borderColor: 'white',
        zIndex: 2,
    },
    markerRing: {
        position: 'absolute',
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(59, 130, 246, 0.4)',
        zIndex: 1,
    },
});
