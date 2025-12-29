import AnimalCard from '@/components/AnimalCard';
import { attractions } from '@/data/mockAttractions';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CATEGORIES = ['All', 'Mammal', 'Bird', 'Reptile', 'Plant', 'Amenity'];

// Note: We are reusing AnimalCard component but we might want to rename it later to AttractionCard
// For now, AnimalCard is used as generic card.

export default function AttractionsScreen() {
    const router = useRouter();
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredAttractions = selectedCategory === 'All'
        ? attractions
        : attractions.filter(a => a.category === selectedCategory);

    return (
        <SafeAreaView className="flex-1 bg-background" edges={['top']}>
            <View className="bg-white shadow-sm z-10 pb-2">
                <View className="p-4 border-b border-gray-100">
                    <Text className="text-2xl font-bold text-primary">Attractions</Text>
                </View>

                {/* Filter Chips */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 10 }}>
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            onPress={() => setSelectedCategory(cat)}
                            className={`mr-2 px-4 py-2 rounded-full border ${selectedCategory === cat
                                    ? 'bg-primary border-primary'
                                    : 'bg-white border-gray-200'
                                }`}
                        >
                            <Text className={`font-semibold ${selectedCategory === cat ? 'text-white' : 'text-gray-600'}`}>
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={filteredAttractions}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <AnimalCard
                        animal={item as any} // Temporary cast until AnimalCard is properly renamed/typed
                        onPress={() => router.push(`/attraction/${item.id}`)}
                    />
                )}
                contentContainerStyle={{ padding: 16, paddingBottom: 20 }}
            />
        </SafeAreaView>
    );
}
