import { Text, TextInput, TextInputProps, View } from "react-native";
import { styles } from "./input.style";

interface Props extends TextInputProps {
    label: string;
}

export function Input({ label, style, ...props }: Props) {
    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                style={[styles.input, style]}
                placeholderTextColor="#64748B"
                {...props}
            />
        </View>
    );
}
