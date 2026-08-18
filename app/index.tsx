import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
} from "react-native-vision-camera";

// Minimal reproduction: mounting <Camera> crashes the app with SIGABRT as soon
// as the native view is created, with NO outputs attached at all (outputs={[]})
// and NO custom frame-processing code involved. See the crashed thread's stack
// trace in the linked GitHub issue for the assertion location
// (HybridPreviewViewProps' `previewOutput` prop parsing).
export default function Index() {
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice("back");

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  if (!hasPermission || !device) {
    return (
      <View style={styles.center}>
        <Text>Waiting for camera permission / device…</Text>
      </View>
    );
  }

  // Crashes on mount, every time.
  return (
    <Camera
      style={StyleSheet.absoluteFill}
      device={device}
      outputs={[]}
      isActive={true}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
