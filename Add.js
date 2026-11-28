import React, { useState } from "react";
import { View, Text, Button, TextInput, StyleSheet, Alert } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { datasource } from "./Data";

const Add = ({ navigation }) => {
    const [name, setName] = useState("");
    const [card, setCard] = useState("");
    const [type, setType] = useState("Dark");

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Pokemon Name:</Text>
            <TextInput
                placeholder="e.g. Umbreon"
                value={name}
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Card Image URL (optional):</Text>
            <TextInput
                placeholder="https://..."
                value={card}
                style={styles.input}
                onChangeText={(text) => setCard(text)}
            />

            <Text style={styles.label}>Type:</Text>
            <Picker
                selectedValue={type}
                onValueChange={(value) => setType(value)}
                style={styles.picker}
            >
                <Picker.Item label="Dark" value="Dark" />
                <Picker.Item label="psychic" value="psychic" />
            </Picker>

            <Button
                title="Submit"
                onPress={() => {
                    if (!name.trim()) {
                        Alert.alert("Missing Name", "Please enter a Pokemon name.");
                        return;
                    }

                    const newItem = {
                        name: name.trim(),
                        card: card.trim(),
                    };

                    const sectionIndex = datasource.findIndex(
                        (section) => section.title === type
                    );
                    const targetIndex = sectionIndex !== -1 ? sectionIndex : 0;

                    datasource[targetIndex].data.push(newItem);
                    navigation.navigate("Home");
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        marginTop: 30,
        paddingHorizontal: 16,
    },
    label: {
        fontSize: 15,
        fontWeight: "bold",
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 4,
        padding: 8,
        marginBottom: 14,
    },
    picker: {
        marginBottom: 16,
    },
});

export default Add;