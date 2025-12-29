import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import { Attraction } from '@/data/mockAttractions';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

interface MapPreviewCardProps {
    attraction: Attraction;
    onPress: () => void;
    onClose: () => void;
}

export default function MapPreviewCard({ attraction, onPress, onClose }: MapPreviewCardProps) {
    return (
        <Animated.View
            entering={FadeInDown.duration(300)}
            exiting={FadeOutDown.duration(200)}
            className="absolute bottom-6 left-4 right-4 bg-white rounded-t-2xl rounded-b-xl shadow-lg p-4 z-50 elevation-5"
        >
            <View className="flex-row">
                {/* Placeholder Thumbnail */}
                <View className="w-20 h-20 bg-gray-200 rounded-lg mr-4 items-center justify-center">
                    <IconSymbol name="pawprint.fill" size={32} color={Colors.primary} />
                </View>

                <View className="flex-1 justify-center">
                    <Text className="text-lg font-bold text-text mb-1">{attraction.name}</Text>
                    <Text className="text-sm text-gray-500 mb-3">{attraction.category} • {attraction.type}</Text>

                    <TouchableOpacity
                        onPress={onPress}
                        className="self-start bg-primary px-4 py-2 rounded-lg"
                    >
                        <Text className="text-white text-sm font-semibold">View Details</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={onClose} className="absolute top-0 right-0 p-2">
                    <IconSymbol name="xmark" size={20} color="#9ca3af" />
                </TouchableOpacity>
            </View>
        </Animated.View>
    );
}
