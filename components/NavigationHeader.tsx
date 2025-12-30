import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface NavigationHeaderProps {
    destinationName: string;
    distance?: string;
    eta?: string;
    onExit: () => void;
}

export default function NavigationHeader({ destinationName, distance = '450m', eta = '5 min walk', onExit }: NavigationHeaderProps) {
    return (
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            <View style={styles.container}>
                {/* Top Row: Route Info */}
                <View style={styles.topRow}>
                    <View style={styles.routeContainer}>
                        <View style={styles.iconContainer}>
                            <IconSymbol name="location.fill" size={16} color={Colors.primary} />
                        </View>
                        <Text style={styles.helperText}>My Location</Text>
                        <IconSymbol name="arrow.right" size={14} color="white" style={styles.arrow} />
                        <Text style={styles.destinationText} numberOfLines={1}>
                            {destinationName}
                        </Text>
                    </View>

                    <TouchableOpacity onPress={onExit} style={styles.exitButton}>
                        <IconSymbol name="xmark" size={20} color="white" />
                    </TouchableOpacity>
                </View>

                {/* Bottom Row: Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.stat}>
                        <IconSymbol name="figure.walk" size={16} color="#e0e0e0" />
                        <Text style={styles.statText}>{eta}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.stat}>
                        <IconSymbol name="map" size={16} color="#e0e0e0" />
                        <Text style={styles.statText}>{distance}</Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: Colors.primary || '#228B22', // Forest Green
        zIndex: 50,
    },
    container: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        paddingTop: 8,
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    routeContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 16,
    },
    iconContainer: {
        width: 24,
        height: 24,
        backgroundColor: 'white',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    helperText: {
        color: '#e0e0e0',
        fontSize: 12,
        fontWeight: '500',
    },
    arrow: {
        marginHorizontal: 8,
        opacity: 0.8,
    },
    destinationText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        flex: 1,
    },
    exitButton: {
        width: 32,
        height: 32,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statText: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
        marginLeft: 6,
    },
    divider: {
        width: 1,
        height: 14,
        backgroundColor: 'rgba(255,255,255,0.3)',
        marginHorizontal: 12,
    },
});
