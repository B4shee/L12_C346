import React, { useState, useCallback } from 'react';
import {
    StatusBar,
    Button,
    SectionList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { datasource } from './Data';

const Home = ({ navigation }) => {
    const [, setRefreshKey] = useState(0);

    useFocusEffect(
        useCallback(() => {
            setRefreshKey((prev) => prev + 1);
        }, [])
    );

    const renderItem = ({ item, index, section }) => {
        return (
            <TouchableOpacity
                style={styles.opacityStyle}
                onPress={() => {
                    navigation.navigate('Edit', {
                        index,
                        type: section.title,
                        name: item.name,
                        card: item.card,
                    });
                }}
            >
                <Text style={styles.textStyle}>{item.name}</Text>
                <View style={styles.middleColumn} />
                {item.card ? (
                    <Image
                        style={styles.image}
                        source={{ uri: item.card }}
                        resizeMode="contain"
                    />
                ) : null}
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 30, textAlign: 'center', marginBottom: 10 }}>
                L10 Pokemon
            </Text>

            <View style={styles.buttonContainer}>
                <Button
                    title="Add Pokemon"
                    color="blue"
                    onPress={() => navigation.navigate('Add')}
                />
            </View>

            <SectionList
                sections={datasource}
                keyExtractor={(item, index) => `${item.name}-${index}`}
                renderItem={renderItem}
                renderSectionHeader={({ section: { title, bgColor, icon } }) => (
                    <View style={[styles.headerContainer, { backgroundColor: bgColor }]}>
                        <Ionicons
                            name={icon}
                            size={22}
                            color="black"
                            style={styles.headerIcon}
                        />
                        <Text style={styles.headerText}>{title}</Text>
                    </View>
                )}
            />

            <StatusBar style="auto" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 40,
        marginBottom: 40,
        marginHorizontal: 20,
        paddingTop: 30,
    },
    buttonContainer: {
        marginBottom: 10,
    },
    opacityStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 5,
        borderRadius: 4,
        padding: 10,
    },
    textStyle: {
        fontSize: 15,
        textAlign: 'left',
    },
    middleColumn: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 8,
    },
    image: {
        width: 300,
        height: 340,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        margin: 10,
        padding: 8,
        borderRadius: 4,
    },
    headerIcon: {
        marginRight: 8,
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});

export default Home;