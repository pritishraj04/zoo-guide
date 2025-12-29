import { Colors } from '@/constants/Colors';
import { Attraction } from '@/data/mockAttractions';
import { Text, TouchableOpacity, View } from 'react-native';
import { IconSymbol } from './ui/icon-symbol';

// Renamed props interface but kept component name compatible for now
interface AnimalCardProps {
    animal: Attraction;
    onPress: () => void;
}

export default function AnimalCard({ animal, onPress }: AnimalCardProps) {
    return (
        <TouchableOpacity onPress={onPress} className="flex-row items-center bg-white p-4 mb-3 rounded-xl shadow-sm border border-gray-100">
            <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center mr-4">
                <IconSymbol name="pawprint.fill" size={24} color={Colors.primary} />
            </View>
            <View className="flex-1">
                <Text className="text-lg font-semibold text-text">{animal.name}</Text>
                <Text className="text-sm text-gray-500">{animal.category} • {animal.type}</Text>
            </View>
            {animal.mapPosition && (
                <View className="bg-green-50 px-3 py-1.5 rounded-lg">
                    <Text className="text-xs font-medium text-primary">Map</Text>
                </View>
            )}
        </TouchableOpacity>
    );
}
