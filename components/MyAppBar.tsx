import { StackHeaderProps } from '@react-navigation/stack';
import * as React from 'react';
import { Appbar } from 'react-native-paper';

const MyAppBar = ({navigation, back, route}: StackHeaderProps) => (
  <Appbar.Header>
    {back ? <Appbar.BackAction onPress={navigation.goBack} /> : null}
    <Appbar.Content title="Navigation MD" />
    {route.name === "Home" ? (
        <Appbar.Action 
            icon="arrow-right"
            onPress={() => navigation.navigate('SecondScreen')}
        />
    ): null }
  </Appbar.Header>
);

export default MyAppBar;