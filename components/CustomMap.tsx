import MapPin from '@/components/MapPin';
import { Colors } from '@/constants/Colors';
import { Attraction } from '@/data/mockAttractions';
import { getMapCoordinates } from '@/utils/GeoUtils';
import { LocationObject } from 'expo-location';
import { Magnetometer } from 'expo-sensors';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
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

export interface CustomMapRef {
    recenterMap: () => void;
    zoomIn: () => void;
    zoomOut: () => void;
}

const CustomMap = React.forwardRef<CustomMapRef, CustomMapProps>(({ userLocation, attractions, onPinPress, selectedPinId, routePoints }, ref) => {
    const scale = useSharedValue(1);
    const savedScale = useSharedValue(1);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const savedTranslateX = useSharedValue(0);
    const savedTranslateY = useSharedValue(0);

    // Pulse Animation
    const pulseOpacity = useSharedValue(0.6);
    const pulseScale = useSharedValue(1);

    // Compass
    const [heading, setHeading] = React.useState(0);

    React.useEffect(() => {
        // Start pulsing
        pulseOpacity.value = withRepeat(
            withSequence(withTiming(0.2, { duration: 1000 }), withTiming(0.6, { duration: 1000 })),
            -1,
            true
        );
        pulseScale.value = withRepeat(
            withSequence(withTiming(1.5, { duration: 1000 }), withTiming(1, { duration: 1000 })),
            -1,
            true
        );

        let subscription: any = null;

        const startCompass = async () => {
            try {
                const isAvailable = await Magnetometer.isAvailableAsync();
                if (isAvailable) {
                    Magnetometer.setUpdateInterval(100);
                    subscription = Magnetometer.addListener(data => {
                        // Calculate heading from Magnetometer data (x, y, z)
                        // atan2(y, x) gives angle in radians. Convert to degrees.
                        // 90 offset might be needed depending on device orientation.
                        let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
                        if (angle < 0) angle += 360;
                        setHeading(angle);
                    });
                } else {
                    console.log('Magnetometer not available');
                }
            } catch (error) {
                console.log('Error starting compass:', error);
            }
        };

        startCompass();

        return () => {
            if (subscription) {
                subscription.remove();
            }
        };
    }, []);

    const markerPosition = useMemo(() => {
        if (!userLocation) return null;
        const { latitude, longitude } = userLocation.coords;
        const { x, y } = getMapCoordinates(latitude, longitude);
        return { x, y };
    }, [userLocation]);

    React.useImperativeHandle(ref, () => ({
        recenterMap: () => {
            if (markerPosition) {
                // Simplified recenter
                scale.value = withTiming(1);
                translateX.value = withTiming(0);
                translateY.value = withTiming(0);
                savedScale.value = 1;
                savedTranslateX.value = 0;
                savedTranslateY.value = 0;
            }
        },
        zoomIn: () => {
            const newScale = Math.min(scale.value * 1.5, 4); // Max zoom 4x
            scale.value = withTiming(newScale);
            savedScale.value = newScale;
        },
        zoomOut: () => {
            const newScale = Math.max(scale.value / 1.5, 1); // Min zoom 1x
            scale.value = withTiming(newScale);
            savedScale.value = newScale;

            // If fully zoomed out, reset position
            if (newScale === 1) {
                translateX.value = withTiming(0);
                translateY.value = withTiming(0);
                savedTranslateX.value = 0;
                savedTranslateY.value = 0;
            }
        }
    }));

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

    // markerPosition was moved up for access effectively
    const pulseStyle = useAnimatedStyle(() => ({
        opacity: pulseOpacity.value,
        transform: [{ scale: pulseScale.value }],
    }));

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
                            {/* Direction Arrow */}
                            <View
                                style={[
                                    styles.directionCone,
                                    { transform: [{ rotate: `${heading}deg` }] }
                                ]}
                            >
                                <View style={styles.coneTriangle} />
                            </View>

                            {/* Center Dot */}
                            <View style={styles.markerDot} />

                            {/* Pulsing Ring */}
                            <Animated.View style={[styles.markerRing, pulseStyle]} />
                        </View>
                    )}
                </Animated.View>
            </GestureDetector>
        </View>
    );
});

export default CustomMap;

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
        width: 40, // Larger pulse ring
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(59, 130, 246, 0.4)',
        zIndex: 1,
    },
    directionCone: {
        position: 'absolute',
        width: 60,
        height: 60,
        justifyContent: 'flex-start',
        alignItems: 'center',
        zIndex: 0,
        // The cone should point UP initially (North), rotated by heading
    },
    coneTriangle: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 6,
        borderRightWidth: 6,
        borderBottomWidth: 16,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderBottomColor: Colors.functional.restroom || '#007AFF', // Match dot color
        transform: [{ translateY: -12 }], // Move slightly up from center
    },
});
