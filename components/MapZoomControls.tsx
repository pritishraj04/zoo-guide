import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

interface MapZoomControlsProps {
    onZoomIn: () => void;
    onZoomOut: () => void;
    bottomInset?: number;
}

export default function MapZoomControls({ onZoomIn, onZoomOut, bottomInset = 220 }: MapZoomControlsProps) {
    return (
        <View style={[styles.container, { bottom: bottomInset }]}>
            <TouchableOpacity onPress={onZoomIn} style={styles.button}>
                <IconSymbol name="plus" size={24} color={Colors.text || '#333'} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity onPress={onZoomOut} style={styles.button}>
                <IconSymbol name="minus" size={24} color={Colors.text || '#333'} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 16,
        width: 48,
        backgroundColor: 'white',
        borderRadius: 8,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        overflow: 'hidden',
    },
    button: {
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: '#e5e7eb', // gray-200
        width: '100%',
    },
});
