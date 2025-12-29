import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import { Attraction } from '@/data/mockAttractions';
import { useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

interface MapPinProps {
    attraction: Attraction;
    isSelected: boolean;
    onPress: () => void;
}

export default function MapPin({ attraction, isSelected, onPress }: MapPinProps) {
    const scale = useSharedValue(1);

    // Pulse animation for Selfie Points
    useEffect(() => {
        if (attraction.category === 'SelfiePoint') {
            scale.value = withRepeat(
                withSequence(
                    withTiming(1.2, { duration: 1000 }),
                    withTiming(1, { duration: 1000 })
                ),
                -1, // Infinite repeat
                true // Boxy reverse? No, just reverse
            );
        } else {
            scale.value = withTiming(isSelected ? 1.2 : 1);
        }
    }, [attraction.category, isSelected]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    // Helper to get pin color based on category
    const getPinColor = (category: string) => {
        switch (category) {
            case 'Restroom': return Colors.functional.restroom;
            case 'Food': return Colors.functional.food;
            case 'FirstAid': return Colors.functional.firstAid;
            case 'SelfiePoint': return Colors.accent;
            default: return Colors.primary; // Animals default to primary green
        }
    };

    const getPinIcon = (category: string) => {
        switch (category) {
            case 'Restroom': return 'figure.roll';
            case 'Food': return 'fork.knife';
            case 'FirstAid': return 'cross.case.fill';
            case 'SelfiePoint': return 'camera.fill';
            default: return null; // Default numbered pin
        }
    }

    const pinColor = getPinColor(attraction.category);
    const pinIcon = getPinIcon(attraction.category);

    return (
        <TouchableOpacity
            style={{
                position: 'absolute',
                left: `${attraction.mapPosition.x}%`,
                top: `${attraction.mapPosition.y}%`,
                width: 40,
                height: 40,
                justifyContent: 'center',
                alignItems: 'center',
                transform: [{ translateX: -20 }, { translateY: -20 }],
                zIndex: isSelected ? 30 : 10,
            }}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Animated.View style={[
                {
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    borderWidth: 2,
                    justifyContent: 'center',
                    alignItems: 'center',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.3,
                    shadowRadius: 3,
                    backgroundColor: pinColor,
                    borderColor: 'white',
                    zIndex: isSelected ? 30 : 10
                },
                animatedStyle
            ]}>
                {pinIcon ? (
                    <IconSymbol name={pinIcon as any} size={14} color="white" />
                ) : (
                    <Text style={{ fontSize: 10, fontWeight: 'bold', color: 'white' }}>{attraction.id}</Text>
                )}
            </Animated.View>

            {/* Optional Triangle Tip to make it look like a pin */}
            <View style={{
                position: 'absolute',
                bottom: 2,
                width: 0,
                height: 0,
                backgroundColor: 'transparent',
                borderStyle: 'solid',
                borderLeftWidth: 4,
                borderRightWidth: 4,
                borderTopWidth: 6,
                borderLeftColor: 'transparent',
                borderRightColor: 'transparent',
                borderTopColor: pinColor,
                transform: [{ translateY: 4 }],
            }} />
        </TouchableOpacity>
    );
}
