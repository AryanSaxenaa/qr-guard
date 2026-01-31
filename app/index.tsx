import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function Scanner() {
    const [permission, requestPermission] = useCameraPermissions();
    const router = useRouter();
    const [scanned, setScanned] = useState(false);
    const [torch, setTorch] = useState(false);
    const scanLineY = useSharedValue(0);

    useEffect(() => {
        scanLineY.value = withRepeat(
            withTiming(250, { duration: 2000, easing: Easing.linear }),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: scanLineY.value }],
    }));

    const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
        if (scanned) return;
        setScanned(true);
        router.push({ pathname: "/result", params: { url: data } });
        setTimeout(() => setScanned(false), 2000);
    };

    if (!permission) return <View />;
    if (!permission.granted) {
        return (
            <View className="flex-1 justify-center items-center bg-[#0f0f23]">
                <Text className="text-white mb-4">No access to camera</Text>
                <TouchableOpacity onPress={requestPermission} className="bg-neon-blue px-4 py-2 rounded">
                    <Text className="text-white font-bold">Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-[#0f0f23]">
            <CameraView
                style={StyleSheet.absoluteFill}
                facing="back"
                enableTorch={torch}
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr"],
                }}
            />

            {/* Overlay */}
            <View className="flex-1 justify-center items-center">
                {/* Top Glass Panel */}
                <View className="absolute top-16 px-6">
                    <BlurView intensity={20} tint="dark" style={{ overflow: 'hidden', borderRadius: 999, borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 }}>
                        <View className="px-6 py-3 flex-row items-center gap-3 bg-[#0f0f23]/70">
                            <View className="relative w-3 h-3 justify-center items-center">
                                <View className="absolute w-full h-full bg-[#0A84FF] rounded-full opacity-75" />
                                <View className="w-2 h-2 bg-[#0A84FF] rounded-full" />
                            </View>
                            <Text className="text-white text-sm font-bold">Shield Active: Scanner Ready</Text>
                        </View>
                    </BlurView>
                </View>

                {/* Scanner Frame */}
                <View className="w-64 h-64 relative">
                    <View className="absolute inset-0 border-2 border-[#0A84FF]/30 rounded-xl" />

                    {/* Corners */}
                    <View className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#0A84FF] rounded-tl-lg" />
                    <View className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#0A84FF] rounded-tr-lg" />
                    <View className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#0A84FF] rounded-bl-lg" />
                    <View className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#0A84FF] rounded-br-lg" />

                    <Animated.View style={[{ height: 2, backgroundColor: '#0A84FF', width: '100%', borderRadius: 1, shadowColor: '#0A84FF', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 10 }, animatedStyle]} />
                </View>

                <View className="mt-8">
                    <Text className="text-[#0A84FF] font-bold tracking-[0.15em] uppercase text-sm">Align QR Code</Text>
                </View>

                {/* Bottom Control */}
                <View className="absolute bottom-12 flex-row gap-6">
                    <TouchableOpacity
                        onPress={() => setTorch(!torch)}
                        className="w-12 h-12 rounded-full border border-white/20 items-center justify-center bg-[#0f0f23]/50"
                    >
                        <Ionicons name={torch ? "flash" : "flash-off"} size={20} color="white" />
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    );
}
