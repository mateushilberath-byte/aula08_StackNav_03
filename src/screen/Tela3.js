import React from 'react';
import { Styles } from '../style/Style';
import {View, Text, Image, Button} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Tela3() {
    let img = require('../../img/img4.jpg')
    const nav = useNavigation();
    function Next() {
        nav.navigate('Tela2')
    }
    return(
        <View style={Styles.BackMain}>
            <Text style={{fontSize: 34,marginBottom: 6, color: 'white', fontWeight: 'bold'}}>Marte</Text>
            <Image source={img} style={{width: 200, height: 200}}/>
            <Text style={{fontSize: 20, color: 'white', textAlign: 'center'}}>Marte é conhecido como o 'planeta vermelho', devido a sua mencionada coloração causada pelo óxido de ferro. Marte possui o maior vulcão no sistema.</Text>
                <Button title="Voltar" onPress={Next}/>
            <Text style={{marginTop: 4, fontSize: 15, color: 'blue'}}>DSV MOBILE</Text>
        </View>
    );
}

