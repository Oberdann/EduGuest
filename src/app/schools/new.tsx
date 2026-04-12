import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSchoolForm } from '../../hooks/school/use-school-form';

export default function NewSchool() {
    const router = useRouter();

    const {
        name, setName,
        address, setAddress,
        phone, setPhone,
        principalName, setPrincipalName,
        handleSubmit,
    } = useSchoolForm();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.label}>Nome da Escola *</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: Escola Municipal João XXIII"
                placeholderTextColor="#64748B"
                value={name}
                onChangeText={setName}
            />

            <Text style={styles.label}>Endereço *</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: Rua das Flores, 123"
                placeholderTextColor="#64748B"
                value={address}
                onChangeText={setAddress}
            />

            <Text style={styles.label}>Telefone</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: (92) 3333-1111"
                placeholderTextColor="#64748B"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
            />

            <Text style={styles.label}>Diretor(a)</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: Maria Silva"
                placeholderTextColor="#64748B"
                value={principalName}
                onChangeText={setPrincipalName}
            />

            <TouchableOpacity style={styles.btnSubmit} onPress={handleSubmit}>
                <Text style={styles.btnText}>Salvar Escola</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnCancel} onPress={() => router.back()}>
                <Text style={styles.btnCancelText}>Cancelar</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    content: {
        padding: 24,
    },
    label: {
        color: '#94A3B8',
        fontSize: 13,
        fontWeight: '600',
        marginBottom: 6,
        marginTop: 16,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    input: {
        backgroundColor: '#1E293B',
        color: '#F8FAFC',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 15,
    },
    btnSubmit: {
        backgroundColor: '#2563EB',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
        marginTop: 32,
    },
    btnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 16,
    },
    btnCancel: {
        padding: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    btnCancelText: {
        color: '#64748B',
        fontSize: 15,
    },
});