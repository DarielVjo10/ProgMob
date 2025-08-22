import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { changePassword } from '../services/api';

export default function ChangePasswordScreen() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      Alert.alert("Error", "Por favor completa todos los campos.");
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas nuevas no coinciden.");
      return;
    }
    try {
      await changePassword(oldPassword, newPassword);
      Alert.alert('Éxito', 'Contraseña cambiada correctamente');
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'No se pudo cambiar la contraseña');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cambiar Contraseña</Text>

      <TextInput style={styles.input} placeholder="Contraseña actual" secureTextEntry value={oldPassword} onChangeText={setOldPassword} />
      <TextInput style={styles.input} placeholder="Nueva contraseña" secureTextEntry value={newPassword} onChangeText={setNewPassword} />
      <TextInput style={styles.input} placeholder="Confirmar nueva contraseña" secureTextEntry value={confirmPassword} onChangeText={setConfirmPassword} />

      <Button title="Guardar cambios" onPress={handleChangePassword} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 5, marginBottom: 15 },
});
