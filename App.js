import { useState } from 'react';
import { StyleSheet, View, TextInput } from 'react-native';
import Counter from './Counter';
import Profile from './Profile';

export default function App() {
    // State untuk logika Counter 
    const [count, setCount] = useState(0);
    
    // State untuk Input Teks Nama
    const [tempName, setTempName] = useState('');

    // State untuk Data yang ditampilkan di Profile 
    const [profileData, setProfileData] = useState({
        name: 'Anonymous',
        age: 0
    });

    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleDecrement = () => {
        setCount(count - 1);
    };

    // Fungsi saat tombol PASS VALUE diklik 
    const handlePassValue = () => {
        setProfileData({
            name: tempName === '' ? 'Anonymous' : tempName,
            age: count
        });
    };

    return (
        <View style={styles.container}>
            <Profile name={profileData.name} age={profileData.age} />
            
            <Counter 
                value={count}
                handleDecrement={handleDecrement}
                handleIncrement={handleIncrement}
                handlePassValue={handlePassValue}
            />

            <TextInput
                style={styles.input}
                placeholder="Input your name here"
                onChangeText={setTempName}
                value={tempName}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    input: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        width: 200,
        textAlign: 'center',
        marginTop: 20
    },
});