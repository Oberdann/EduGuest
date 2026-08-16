import { View, Text, TextInput, TextInputProps } from 'react-native';
import { formFieldStyles as styles } from './form-field.styles';
import { colors } from '../../themes/theme';

interface FormFieldProps extends TextInputProps {
  label: string;
}

export function FormField({ label, ...inputProps }: FormFieldProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor={colors.textMuted} {...inputProps} />
    </View>
  );
}
