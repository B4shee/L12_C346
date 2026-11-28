import React, { useState } from "react";
import { View, Text, Button, TextInput, StyleSheet, Alert } from "react-native";
import { datasource } from "./Data";

const Edit = ({ navigation, route }) => {
    const { index, type, name: initialName = "", card: initialCard = "" } =
        route.params;

    const [name, setName] = useState(initialName);
    const [card, setCard] = useState(initialCard);

    const getSectionIndex = () => {
        const idx = datasource.findIndex((section) => section.title === type);
        return idx !== -1 ? idx : 0;
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Pokemon Name:</Text>
            <TextInput
                value={name}
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Card Image URL:</Text>
            <TextInput
                value={card}
                style={styles.input}
                onChangeText={(text) => setCard(text)}
            />

            <View style={styles.buttonRow}>
                <View style={styles.buttonWrapper}>
                    <Button
                        title="Save"
                        onPress={() => {
                            if (!name.trim()) {
                                Alert.alert("Missing Name", "Pokemon name cannot be empty.");
                                return;
                            }

                            const sectionIndex = getSectionIndex();
                            datasource[sectionIndex].data[index] = {
                                ...datasource[sectionIndex].data[index],
                                name: name.trim(),
                                card: card.trim(),
                            };
                            navigation.navigate("Home");
                        }}
                    />
                </View>

                <View style={styles.buttonWrapper}>
                    <Button
                        title="Delete"
                        color="red"
                        onPress={() => {
                            const sectionIndex = getSectionIndex();
                            Alert.alert("Confirm Delete", "Are you sure?", [
                                {
                                    text: "Yes",
                                    onPress: () => {
                                        datasource[sectionIndex].data.splice(index, 1);
                                        navigation.navigate("Home");
                                    },
                                },
                                { text: "No", style: "cancel" },
                            ]);
                        }}
                    />
                </View>
            </View>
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
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 12,
        marginTop: 8,
    },
    buttonWrapper: {
        flex: 1,
    },
});

export default Edit;