import React from 'react';
import { Styles } from '../style/Style';
import {View, Text, Image, Button} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Tela2() {
    let img = require('../../img/img3.jpg')
    const nav = useNavigation();
    function Next() {
        nav.navigate('Tela3')
    }
    function Back() {
        nav.navigate('Tela1')
    }
    return(
        <View style={Styles.BackMain}>
            <Text style={{fontSize: 34,marginBottom: 6, color: 'white', fontWeight: 'bold'}}>Vênus</Text>
            <Image source={img} style={{width: 200, height: 200}}/>
            <Text style={{fontSize: 20, color: 'white', textAlign:'center'}}>Vênus é o planeta mais quente do sistema solar, possuindo uma atmosfera densa, e temperaturas que ultrapassam 460 graus celsius. O planeta também gira no sentido contrário a outros planetas no sistema.</Text>
            <View style={{flexDirection: 'row', justifyContent: 'space-around'}}>
                <Button title="Voltar" onPress={Back}/>
            <Button title="Próximo planeta" onPress={Next}/>
            </View>
            <Text style={{marginTop: 4, fontSize: 15, color: 'blue'}}>DSV MOBILE</Text>
        </View>
    );
}

