import React from 'react';
import { Styles } from '../style/Style';
import {View, Text, Image, Button} from 'react-native';7
import { useNavigation } from '@react-navigation/native';

export default function Tela1() {
    let img = require('../../img/img2.jpg')
    const nav = useNavigation();
    function Next1() {
        nav.navigate('Tela2')
    }
    function Back() {
        nav.navigate('Principal')
    }
    return(
        <View style={Styles.BackMain}>
            <Text style={{fontSize: 34,marginBottom: 6, color: 'white', fontWeight: 'bold'}}>Mercúrio</Text>
            <Image source={img} style={{width: 200, height: 200}}/>
            <Text style={{fontSize: 20, color: 'white',textAlign: 'center'}}>Mercúrio é o planeta mais próximo do sol, com temperaturas diurnas de mais de 400 graus celsius, e noites de -180 graus. Mercúrio também é o menor planeta do sistema solar</Text>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Button title="Voltar" onPress={Back}/>
            <Button title="Próximo planeta" onPress={Next1}/>
            </View>
            <Text style={{marginTop: 4, fontSize: 15, color: 'blue'}}>DSV MOBILE</Text>
        </View>
    );
}

