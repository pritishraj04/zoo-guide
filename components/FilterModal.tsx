import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/Colors';
import React from 'react';
import { Modal, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface FilterState {
    // Amenities
    Restroom: boolean;
    Food: boolean;
    FirstAid: boolean;
    // Attractions
    Mammal: boolean;
    Reptile: boolean;
    Bird: boolean;
    Plant: boolean;
}

interface FilterModalProps {
    visible: boolean;
    onClose: () => void;
    filters: FilterState;
    onFilterChange: (key: keyof FilterState, value: boolean) => void;
}

export default function FilterModal({ visible, onClose, filters, onFilterChange }: FilterModalProps) {
    const insets = useSafeAreaInsets();

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.backdrop}>
                    <TouchableWithoutFeedback>
                        <View style={[styles.modalContent, { marginTop: insets.top + 80 }]}>
                            <View style={styles.header}>
                                <Text style={styles.title}>Map Filters</Text>
                                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                    <IconSymbol name="xmark" size={20} color="#666" />
                                </TouchableOpacity>
                            </View>

                            <ScrollView style={styles.scrollContent}>
                                <Text style={styles.sectionTitle}>Amenities</Text>
                                <View style={styles.section}>
                                    <FilterRow label="Restrooms" icon="figure.restroom" value={filters.Restroom} onValueChange={(v) => onFilterChange('Restroom', v)} />
                                    <View style={styles.divider} />
                                    <FilterRow label="Food & Drinks" icon="fork.knife" value={filters.Food} onValueChange={(v) => onFilterChange('Food', v)} />
                                    <View style={styles.divider} />
                                    <FilterRow label="First Aid" icon="cross.case.fill" value={filters.FirstAid} onValueChange={(v) => onFilterChange('FirstAid', v)} />
                                </View>

                                <Text style={styles.sectionTitle}>Attractions</Text>
                                <View style={styles.section}>
                                    <FilterRow label="Mammals" icon="pawprint.fill" value={filters.Mammal} onValueChange={(v) => onFilterChange('Mammal', v)} />
                                    <View style={styles.divider} />
                                    <FilterRow label="Reptiles" icon="tortoise.fill" value={filters.Reptile} onValueChange={(v) => onFilterChange('Reptile', v)} />
                                    <View style={styles.divider} />
                                    <FilterRow label="Birds" icon="bird.fill" value={filters.Bird} onValueChange={(v) => onFilterChange('Bird', v)} />
                                    <View style={styles.divider} />
                                    <FilterRow label="Plants" icon="leaf.fill" value={filters.Plant} onValueChange={(v) => onFilterChange('Plant', v)} />
                                </View>

                                <View style={{ height: 20 }} />
                            </ScrollView>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}

function FilterRow({ label, icon, value, onValueChange }: { label: string, icon: any, value: boolean, onValueChange: (v: boolean) => void }) {
    return (
        <View style={styles.row}>
            <View style={styles.labelContainer}>
                <View style={[styles.iconBox, { backgroundColor: value ? Colors.primary + '20' : '#f3f4f6' }]}>
                    <IconSymbol name={icon} size={18} color={value ? Colors.primary : '#6b7280'} />
                </View>
                <Text style={styles.label}>{label}</Text>
            </View>
            <Switch
                value={value}
                onValueChange={onValueChange}
                trackColor={{ false: '#e5e7eb', true: Colors.primary }}
                thumbColor={'white'}
                ios_backgroundColor="#e5e7eb"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    modalContent: {
        width: 300,
        backgroundColor: 'white',
        borderRadius: 12,
        marginLeft: 16,
        paddingBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 5,
        maxHeight: '70%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
    },
    closeButton: {
        padding: 4,
    },
    scrollContent: {
        padding: 16,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6b7280',
        marginBottom: 8,
        marginTop: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    section: {
        backgroundColor: 'white',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f3f4f6',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    label: {
        fontSize: 16,
        fontWeight: '500',
        color: '#374151',
    },
    divider: {
        height: 1,
        backgroundColor: '#f3f4f6',
        marginLeft: 60, // Align with text
    },
});
