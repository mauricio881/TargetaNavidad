import { useState } from 'react';
import { View, Text, Button, Alert, Platform, Image, StyleSheet, ScrollView } from 'react-native';
import { Audio } from 'expo-av';

export default function App() {
  const [mostrar, setMostrar] = useState(false);
  const [sonido, setSonido] = useState<Audio.Sound | null>(null);

  const abrirTarjeta = () => {
    setMostrar(true);
    if (Platform.OS === 'web') {
      window.alert('Bienvenido a mi tarjeta de Navidad');
    } else {
      Alert.alert('Hola', 'Bienvenido a mi tarjeta de Navidad');
    }
  };

  const reproducir = async () => {
    if (sonido) {
      await sonido.playAsync();
      return;
    }
    const { sound } = await Audio.Sound.createAsync(
      require('./assets/chacha.mp3')
    );
    setSonido(sound);
    await sound.playAsync();
  };

  const pausar = async () => {
    if (sonido) {
      await sonido.pauseAsync();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.esquina}>
        <Text style={styles.subtitulo}>Presiona el botón para abrir la tarjeta</Text>
        <Button
          title="Abrir Tarjeta"
          color="#9b2226"
          onPress={abrirTarjeta}
        />
      </View>

      {mostrar && (
        <View style={styles.tarjeta}>
          <Text style={styles.titulo}>Feliz Navidad</Text>

          <Image
            source={require('./assets/image.png')}
            style={styles.imagen}
          />

          <Text style={styles.mensaje}>
            Les deseo una feliz Navidad y un buen inicio de año nuevo junto a su familia.
          </Text>

          <View style={styles.botonesAudio}>
            <Button
              title="Reproducir"
              color="#2d6a4f"
              onPress={reproducir}
            />
            <Button
              title="Pausar"
              color="#457b9d"
              onPress={pausar}
            />
          </View>

          <Text style={styles.autor}>Hecho por: Mauricio Aucapiña</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1b4332',
    padding: 20,
  },
  esquina: {
    position: 'absolute',
    top: 20,
    left: 20,
    alignItems: 'flex-start',
  },
  tarjeta: {
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitulo: {
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 8,
  },
  imagen: {
    width: 220,
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },
  mensaje: {
    fontSize: 15,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
  },
  botonesAudio: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 15,
  },
  autor: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffd166',
    textAlign: 'center',
  },
});    