import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Save: React.FC = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Saved</Text>
        </View>
    );
};

export default Save;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 22,
        fontWeight: "600",
    },
});
