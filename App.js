import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
  SafeAreaView
} from 'react-native';

const Stack = createNativeStackNavigator();

//Card del estudiante
const StudentCard = ({ age, Codigo, image }) => (
  <View style={styles.card}>
    <Image source={image} style={styles.image} />
    <Text style={styles.age}>Edad: {age} años</Text>
    <Text style={styles.Codigo}>Código: {Codigo}</Text>
  </View>
);

// Pantalla Principal
const HomeScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <Image
      source={require('./assets/imagen.png')}
      style={styles.homeImage}
      resizeMode="contain"
    />
    <Text style={styles.title}>Módulo 3.5</Text>
    <Text style={styles.subtitle}>
      Desarrollo de Componentes para Dispositivos Móviles
    </Text>
    <View style={styles.buttonContainer}>
      <Button
        title="Información del estudiante"
        color="#57C5E0"
        onPress={() => navigation.navigate('Estudiante')}
      />
    </View>
  </SafeAreaView>
);

// Pantalla del Estudiante
const StudentScreen = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <View style={styles.nameCard}>
      <Text style={styles.nameText}>Fabiola Alexandra Deleón Martínez</Text>
    </View>

    
    <StudentCard
      age={18}
      Codigo={20230033}
      image={require('./assets/Gatito.jpg')}
    />

    <View style={styles.buttonContainer}>
      <Button
        title="Volver al Inicio"
        color="#57C5E0"
        onPress={() => navigation.goBack()}
      />
    </View>
  </SafeAreaView>
);

// App principal con navegación
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Estudiante" component={StudentScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d0daff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#217B9A'
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
    color: '#3D9DB3'
  },
  buttonContainer: {
    marginTop: 20
  },
  card: {
    backgroundColor: '#C6F4FF',
    borderRadius: 16,
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
    width: '100%',
    maxWidth: 350,
    minHeight: 400,
    marginBottom: 20
  },
  image: {
    width: 150,
    height: 200,
    borderRadius: 50,
    marginBottom: 15
  },
  Codigo: {
    fontSize: 20,
    color: '#3D9DB3'
  },
  age: {
    fontSize: 20,
    color: '#3D9DB3'
  },

  nameCard: {
    backgroundColor: '#C6F4FF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 10,
    width: '100%',
    maxWidth: 320,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A0072',
    textAlign: 'center',
  },

  homeImage: {
    width: 150,
    height: 150,
    marginBottom: 20,
  }
});
