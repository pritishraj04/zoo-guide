import { Colors } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Polyline } from 'react-native-svg';

interface Point {
    x: number;
    y: number;
}

interface MapRouteProps {
    routePoints: Point[];
}

export default function MapRoute({ routePoints }: MapRouteProps) {
    if (!routePoints || routePoints.length < 2) return null;

    const pointsString = routePoints
        .map(p => `${p.x},${p.y}`)
        .join(' ');

    return (
        <View style={[StyleSheet.absoluteFill, { zIndex: 10, pointerEvents: 'none' }]}>
            <Svg height="100%" width="100%" viewBox="0 0 100 100">
                {/* Shadow/Border Layer */}
                <Polyline
                    points={pointsString}
                    fill="none"
                    stroke="rgba(0,0,0,0.3)"
                    strokeWidth="1.2" // Slightly larger for border effect
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Main Path Layer */}
                <Polyline
                    points={pointsString}
                    fill="none"
                    stroke={Colors.primary || 'forestgreen'}
                    strokeWidth="0.8" // Main width
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Svg>
        </View>
    );
}
