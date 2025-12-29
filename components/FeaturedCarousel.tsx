import UnifiedAttractionCard from '@/components/UnifiedAttractionCard';
import { Attraction } from '@/data/mockAttractions';
import { useRouter } from 'expo-router';
import { Dimensions, FlatList, Text, View } from 'react-native';

const { width } = Dimensions.get('window');
const SPACING = 16;
const CARD_WIDTH = width * 0.8;

interface FeaturedCarouselProps {
    attractions: Attraction[];
}

export default function FeaturedCarousel({ attractions }: FeaturedCarouselProps) {
    const router = useRouter();
    const featuredItems = attractions.filter(a => a.isFeatured);
    const itemsToShow = featuredItems.length > 0 ? featuredItems : attractions.slice(0, 3);

    return (
        <View className="absolute bottom-8 w-full z-20">
            <Text className="text-white font-bold ml-6 mb-2 text-shadow text-lg">Featured Event</Text>
            <FlatList
                data={itemsToShow}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                snapToInterval={CARD_WIDTH + SPACING}
                decelerationRate="fast"
                contentContainerStyle={{ paddingHorizontal: SPACING, paddingBottom: 10, zIndex: 999 }}
                renderItem={({ item }) => (
                    <View style={{ marginRight: SPACING }}>
                        <UnifiedAttractionCard
                            data={item}
                            variant="carousel"
                            onPress={() => router.push(`/attraction/${item.id}`)}
                        />
                    </View>
                )}
            />
        </View>
    );
}
