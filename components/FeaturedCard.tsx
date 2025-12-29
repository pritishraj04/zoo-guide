import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native';

interface FeaturedCardProps {
    title: string;
    subtitle: string;
    imageSource: any;
    onPress?: () => void;
}

export default function FeaturedCard({ title, subtitle, imageSource, onPress }: FeaturedCardProps) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9} className="rounded-2xl overflow-hidden shadow-lg my-4 h-48 w-full">
            <ImageBackground source={imageSource} className="flex-1 justify-end">
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    className="p-4"
                >
                    <View className="bg-accent px-3 py-1 rounded-full self-start mb-2">
                        <Text className="text-white text-xs font-bold uppercase">Featured Event</Text>
                    </View>
                    <Text className="text-white text-2xl font-bold">{title}</Text>
                    <Text className="text-white/80 text-sm mt-1">{subtitle}</Text>
                </LinearGradient>
            </ImageBackground>
        </TouchableOpacity>
    );
}
