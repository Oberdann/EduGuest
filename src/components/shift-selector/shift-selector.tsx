import { View, Text, TouchableOpacity } from 'react-native';
import { SchoolClass } from '../../types/school-class';
import { shiftSelectorStyles as styles } from './shift-selector.styles';

const SHIFTS: SchoolClass['shift'][] = ['Manhã', 'Tarde', 'Noite', 'Integral'];

interface ShiftSelectorProps {
    value: SchoolClass['shift'];
    onChange: (shift: SchoolClass['shift']) => void;
}

export function ShiftSelector({ value, onChange }: ShiftSelectorProps) {
    return (
        <View style={styles.row}>
            {SHIFTS.map((s) => (
                <TouchableOpacity
                    key={s}
                    style={[styles.btn, value === s && styles.btnActive]}
                    onPress={() => onChange(s)}
                >
                    <Text style={[styles.text, value === s && styles.textActive]}>
                        {s}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}