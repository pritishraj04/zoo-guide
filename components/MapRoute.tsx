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
                <Polyline
                    points={pointsString}
                    fill="none"
                    stroke={Colors.primary || 'forestgreen'}
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    strokeDasharray="2, 2"
                />
            </Svg>
        </View>
    );
}
