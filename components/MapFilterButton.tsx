import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface MapFilterButtonProps {
    onPress: () => void;
    isActive?: boolean;
}

export default function MapFilterButton({ onPress, isActive = false }: MapFilterButtonProps) {
    const insets = useSafeAreaInsets();

    // Position below search bar (approx search bar height + top inset + margin)
    // Search bar is at top inset + 10, height 48. So top should be roughly inset.top + 70
    const topPosition = insets.top + 70;

    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.container,
                { top: topPosition },
                isActive && styles.activeContainer
            ]}
        >
            <IconSymbol
                name="slider.horizontal.3"
                size={20}
                color={isActive ? 'white' : '#666'}
                style={{ marginRight: 6 }}
            />
            <Text style={[styles.text, isActive && styles.activeText]}>Filter</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 16,
        height: 40,
        backgroundColor: '#FFFEF2', // Cream color from design
        borderRadius: 8,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },
    activeContainer: {
        backgroundColor: Colors.primary || '#228B22',
        borderColor: Colors.primary || '#228B22',
    },
    text: {
        fontSize: 14,
        fontWeight: '500',
        color: '#4b5563',
    },
    activeText: {
        color: 'white',
    },
});
