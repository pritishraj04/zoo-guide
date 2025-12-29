import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import { attractions } from '@/data/mockAttractions';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Placeholder Image (In real app, use attraction.image or a map)
const PLACEHOLDER_IMG = require('@/assets/spotted_deer.png'); // Default for now

export default function AttractionDetailScreen() {
    const { id } = useLocalSearchParams();
    const attraction = attractions.find(a => a.id === id);

    if (!attraction) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center">
                <Text>Attraction not found</Text>
            </SafeAreaView>
        );
    }

    return (
        <View className="flex-1 bg-white">
            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTransparent: true,
                    headerTitle: '',
                    headerTintColor: 'white' // Ensure back button is visible on image
                }}
            />

            <ScrollView bounces={false}>
                {/* Hero Image */}
                <View className="h-[300px] w-full bg-gray-300 relative">
                    <Image
                        source={attraction.isFeatured ? PLACEHOLDER_IMG : undefined}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                    {/* Gradient or overlay could go here */}
                    <View className="absolute inset-0 bg-black/20" />
                </View>

                {/* Content Sheet */}
                <View className="bg-white -mt-8 rounded-t-3xl pt-8 px-6 pb-20 min-h-screen shadow-2xl">

                    {/* Header Section */}
                    <View className="flex-row justify-between items-start mb-2">
                        <View className="flex-1 mr-4">
                            <Text className="text-3xl font-bold text-text mb-1">{attraction.name}</Text>
                            {attraction.scientificName && (
                                <Text className="text-lg text-gray-500 italic font-medium">{attraction.scientificName}</Text>
                            )}
                        </View>

                        {/* Audio Guide Button */}
                        <TouchableOpacity className="bg-primary/10 flex-row items-center px-3 py-2 rounded-full border border-primary/20">
                            <IconSymbol name="play.circle.fill" size={20} color={Colors.primary} />
                            <Text className="text-primary font-bold ml-2">Audio</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Tags */}
                    <View className="flex-row flex-wrap gap-2 mb-6 mt-2">
                        <View className="bg-gray-100 px-3 py-1 rounded-full">
                            <Text className="text-gray-700 font-medium">{attraction.category}</Text>
                        </View>
                        {attraction.threatLevel && (
                            <View className={`px-3 py-1 rounded-full ${attraction.threatLevel === 'Endangered' ? 'bg-red-100' : 'bg-green-100'}`}>
                                <Text className={`${attraction.threatLevel === 'Endangered' ? 'text-red-600' : 'text-green-700'} font-medium`}>
                                    {attraction.threatLevel}
                                </Text>
                            </View>
                        )}
                    </View>

                    {/* Description */}
                    <View className="mb-8">
                        <Text className="text-xl font-bold text-text mb-3">About</Text>
                        <Text className="text-gray-700 text-lg leading-7">
                            {attraction.description || "No description available."}
                        </Text>
                    </View>

                    {/* Did You Know */}
                    {attraction.funFact && (
                        <View className="bg-accent/10 p-5 rounded-xl border border-accent/20 mb-8">
                            <View className="flex-row items-center mb-2">
                                <IconSymbol name="lightbulb.fill" size={24} color={Colors.accent} />
                                <Text className="text-accent font-bold text-lg ml-2">Did you know?</Text>
                            </View>
                            <Text className="text-gray-800 italic leading-6">
                                "{attraction.funFact}"
                            </Text>
                        </View>
                    )}

                </View>
            </ScrollView>
        </View>
    );
}
