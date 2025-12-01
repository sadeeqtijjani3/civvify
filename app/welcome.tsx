import { StyleSheet, Text, button, View } from "react-native";

export default function Welcome() {
    return (
        <View style={style.container}>
            <Text style={style.text1}>SADEEQ</Text>
            <Text style={style.text2}>TIJJANI</Text>
            <Text style={style.text3}>SALEH</Text>
            <Text style={style.text4}>welcome</Text>
        </View>

    )
}

const style = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: '#ffffff',
    },
    
    text1: {
        color: 'red',
        fontSize: 24,
        fontWeight: '600',
    },
    text2: {
        color: 'yellow',
        fontSize: 24,
        fontWeight: '500',
    },
    text3: {
        color: 'blue',
        fontSize: 30,
        fontWeight: 'bold',
    },
    text4: {
        color: 'green',
        fontSize: 40,
        fontStyle: 'italic',
        textAlign: 'center'
    }
})
