import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import { useState } from 'react';
import { Modal, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

interface LayerState {
    attractions: boolean;
    restroom: boolean;
    food: boolean;
    firstAid: boolean;
}

interface MapLayerFabProps {
    layers: LayerState;
    onToggleLayer: (key: keyof LayerState) => void;
}

export default function MapLayerFab({ layers, onToggleLayer }: MapLayerFabProps) {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <>
            <TouchableOpacity
                className="absolute right-4 w-12 h-12 bg-white rounded-xl shadow-lg items-center justify-center z-30"
                style={{ top: 120 }}
                onPress={() => setModalVisible(true)}
            >
                <IconSymbol name="square.stack.3d.up.fill" size={24} color={Colors.primary} />
            </TouchableOpacity>

            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
                    <View className="flex-1 bg-black/20">
                        {/* Popover Content */}
                        <TouchableWithoutFeedback>
                            <View
                                className="absolute right-16 top-32 bg-white p-4 rounded-xl shadow-xl w-64"
                            >
                                <Text className="text-lg font-bold text-text mb-4">Map Layers</Text>

                                <View className="space-y-4">
                                    <LayerOption
                                        label="Attractions"
                                        icon="pawprint.fill"
                                        color={Colors.primary}
                                        value={layers.attractions}
                                        onValueChange={() => onToggleLayer('attractions')}
                                    />
                                    <View className="h-[1px] bg-gray-100 my-2" />
                                    <LayerOption
                                        label="Restrooms"
                                        icon="figure.roll" // Placeholder symbol
                                        color={Colors.functional.restroom}
                                        value={layers.restroom}
                                        onValueChange={() => onToggleLayer('restroom')}
                                    />
                                    <LayerOption
                                        label="Food & Dining"
                                        icon="fork.knife"
                                        color={Colors.functional.food}
                                        value={layers.food}
                                        onValueChange={() => onToggleLayer('food')}
                                    />
                                    <LayerOption
                                        label="First Aid"
                                        icon="cross.case.fill"
                                        color={Colors.functional.firstAid}
                                        value={layers.firstAid}
                                        onValueChange={() => onToggleLayer('firstAid')}
                                    />
                                </View>
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </>
    );
}

function LayerOption({ label, icon, color, value, onValueChange }: { label: string, icon: any, color: string, value: boolean, onValueChange: () => void }) {
    return (
        <View className="flex-row items-center justify-between mb-3">
            <View className="flex-row items-center">
                <View style={{ backgroundColor: color }} className="w-8 h-8 rounded-lg items-center justify-center mr-3">
                    <IconSymbol name={icon} size={16} color="white" />
                </View>
                <Text className="font-medium text-text">{label}</Text>
            </View>
            <Switch
                trackColor={{ false: '#e5e7eb', true: color }}
                thumbColor={'#ffffff'}
                onValueChange={onValueChange}
                value={value}
            />
        </View>
    )
}
