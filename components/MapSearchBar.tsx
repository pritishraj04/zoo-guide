import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface MapSearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
    onMenuPress?: () => void;
    onTimingsPress?: () => void;
}

export default function MapSearchBar({ value, onChangeText, onMenuPress, onTimingsPress }: MapSearchBarProps) {
    const insets = useSafeAreaInsets();

    return (
        <View
            className="absolute left-4 right-4 z-30"
            style={{ top: insets.top + 10 }}
        >
            <View className="bg-cream rounded-md shadow-sm border border-gray-200 flex-row items-center px-4 h-12 mb-3">
                <IconSymbol name="list.dash" size={24} color={Colors.text} style={{ opacity: 0.6 }} />
                <TextInput
                    className="flex-1 text-base text-text ml-3 h-full"
                    placeholder="Find enclosure, attraction, more..."
                    placeholderTextColor="#9ca3af"
                    value={value}
                    onChangeText={onChangeText}
                />
            </View>

            <View className="items-center">
                <TouchableOpacity
                    onPress={onTimingsPress}
                    className="bg-black/80 px-8 py-2 rounded-full border border-white/20"
                >
                    <Text className="text-white text-sm font-medium">Timings & Updates</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
