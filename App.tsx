import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarCode] = useState<string | null>();
  const [scanned, setScanned] = useState(false);


  if (!permission) {
    return <View />;
  };

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.resultText}>Your permission is needed to show the camera</Text>
          <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  };

  function handleBarCodeScanned({ type, data }: { type: string; data: string }) {
    if (scanned) return;
    setScanned(true);
    setBarCode(`Bar code type ${type} and data ${data} has been scanned.`);
  };


  return (
    <View style={styles.container}>
      <CameraView 
        style={styles.camera} 
        facing={facing} 
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8'],
        }}/>
        <Text style={styles.resultText}>{barcode}</Text>
          <Pressable
              style={styles.buttonContainer}
              onPress={() => {
                setScanned(false);
                setBarCode(null);
              }}>
              <Text style={styles.text}>Reset Scanner</Text>
          </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },

  resultText: {
    position: 'absolute',
    bottom: 120,
    alignSelf: 'center',
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },

  camera: {
    flex: 1,
  },

  buttonContainer: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    alignItems: 'center',
  },
  

  button: { 
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 30,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  

  text: {
    color: 'white',
  fontSize: 24,
  fontWeight: '600',
  letterSpacing: 0.5,
  },
});
