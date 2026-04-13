import { ScrollView, TouchableOpacity, Text, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSchoolForm } from '../../hooks/school/use-school-form';
import { FormField } from '../../components/form-field/form-field';
import { sharedStyles } from '../../themes/shared-styles';

export default function NewSchool() {
    const router = useRouter();
    const {
        name, setName,
        address, setAddress,
        phone, setPhone,
        principalName, setPrincipalName,
        isValid,
        handleSubmit,
    } = useSchoolForm();

    const onSubmit = () => {
        if (!isValid) {
            Alert.alert('Atenção', 'Nome e endereço são obrigatórios.');
            return;
        }
        handleSubmit();
    };

    return (
        <ScrollView
            style={sharedStyles.scrollContainer}
            contentContainerStyle={sharedStyles.scrollContent}
        >
            <FormField
                label="Nome da Escola *"
                placeholder="Ex: Escola Municipal João XXIII"
                value={name}
                onChangeText={setName}
            />
            <FormField
                label="Endereço *"
                placeholder="Ex: Rua das Flores, 123"
                value={address}
                onChangeText={setAddress}
            />
            <FormField
                label="Telefone"
                placeholder="Ex: (92) 3333-1111"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />
            <FormField
                label="Diretor(a)"
                placeholder="Ex: Maria Silva"
                value={principalName}
                onChangeText={setPrincipalName}
            />

            <TouchableOpacity style={sharedStyles.btnSubmit} onPress={onSubmit}>
                <Text style={sharedStyles.btnSubmitText}>Salvar Escola</Text>
            </TouchableOpacity>

            <TouchableOpacity style={sharedStyles.btnCancel} onPress={() => router.back()}>
                <Text style={sharedStyles.btnCancelText}>Cancelar</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}