import { IconSymbol } from '@/components/ui/icon-symbol';
import { TextInput, View } from 'react-native';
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
            <View
                style={{
                    backgroundColor: '#FFFEF2', // Light cream color from design
                    borderRadius: 8, // Squared but slightly rounded
                    shadowColor: '#000',
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                }}
                className="flex-row items-center px-4 h-12 border border-gray-200"
            >
                <IconSymbol name="magnifyingglass" size={20} color="#666" style={{ marginRight: 8 }} />
                <TextInput
                    className="flex-1 text-base text-gray-800 h-full font-medium"
                    placeholder="Find enclosure, attraction, more..."
                    placeholderTextColor="#999"
                    value={value}
                    onChangeText={onChangeText}
                />
            </View>
        </View>
    );
}
