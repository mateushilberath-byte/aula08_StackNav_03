import React from 'react';
import { Styles } from '../style/Style';
import {View, Text, Image, Button} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Principal() {
    let img = require('../../img/img1.jpg');
    const nav = useNavigation();
    function Next() {
        nav.navigate('Tela1')
    }
    return(
        <View style={Styles.BackMain}>
            <Text style={{fontSize: 20,marginBottom: 6}}>Stack Navigation - Parte 2</Text>
            <Image source={img} style={{width: 200, height: 200}}/>
            <Text style={{fontSize: 35, fontWeight: 'bold'}}>SISTEMA SOLAR</Text>
            <Button title="Iniciar Viagem" onPress={Next}/>
            <Text style={{marginTop: 4, fontSize: 15, color: 'blue'}}>DSV MOBILE</Text>
        </View>
    );
}

