import { IconSymbol } from '@/components/ui/icon-symbol';
import { Attraction } from '@/data/mockAttractions';
import { Dimensions, Image, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
// Card width is screen width minus padding
const CAROUSEL_CARD_WIDTH = width * 0.8;
const FULL_WIDTH_CARD = width * 0.92;

interface UnifiedAttractionCardProps {
    data: Attraction;
    variant: 'carousel' | 'map-overlay';
    onPress: () => void;
    onClose?: () => void; // Optional for map overlay close button
    onNavigate?: () => void;
}

export default function UnifiedAttractionCard({ data, variant, onPress, onClose, onNavigate }: UnifiedAttractionCardProps) {
    // Placeholder image
    const SPOTTED_DEER_IMG = require('@/assets/spotted_deer.png');

    const containerStyle = variant === 'carousel'
        ? { width: CAROUSEL_CARD_WIDTH }
        : { width: FULL_WIDTH_CARD, position: 'absolute' as const, bottom: 24, left: (width - FULL_WIDTH_CARD) / 2 };

    return (
        <View
            className="bg-white rounded-lg overflow-hidden shadow-xl elevation-5 mb-4"
            style={containerStyle}
        >
            {/* Header / Image Area */}
            <View className="h-44 relative overflow-visible bg-[#4B00D1]">
                {/* Background color placeholder/blue-purple from reference. Could use data specific color */}

                {/* Animal Image - Overhanging */}
                <Image
                    source={SPOTTED_DEER_IMG}
                    className="absolute right-[-20] top-2 w-[220px] h-[220px] z-10"
                    resizeMode="contain"
                />

                {/* Title Overlay */}
                <View className="absolute bottom-4 left-4 z-0 w-2/3">
                    <Text className="text-white text-4xl font-black uppercase tracking-tighter shadow-sm">
                        {data.name}
                    </Text>
                </View>

                {/* Close Button for Overlay Variant */}
                {variant === 'map-overlay' && onClose && (
                    <TouchableOpacity
                        onPress={onClose}
                        className="absolute top-2 right-2 z-20 bg-black/20 p-2 rounded-full"
                    >
                        <IconSymbol name="xmark" size={20} color="white" />
                    </TouchableOpacity>
                )}
            </View>

            {/* Footer Area */}
            <View className="p-4 bg-[#FFFEF2]">
                {/* Cream background color from reference */}
                <Text className="text-sm font-medium text-gray-600 mb-3">
                    {data.category} &gt; {data.name}
                </Text>

                <View className="h-[1px] bg-gray-200 mb-3" />

                <View className="flex-row items-center">
                    <TouchableOpacity onPress={onPress} className="mr-6">
                        <Text className="text-xs font-bold text-gray-500">View Details</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onNavigate}>
                        <Text className="text-xs font-bold text-gray-500">Navigate</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
