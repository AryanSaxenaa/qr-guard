import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Result() {
    const { url } = useLocalSearchParams();
    const router = useRouter();

    const urlString = Array.isArray(url) ? url[0] : (url || '');

    const isBitly = urlString.includes('bit.ly') || urlString.includes('tinyurl.com') || urlString.includes('t.co');
    const isRu = urlString.endsWith('.ru') || urlString.includes('.ru/');
    const isSuspiciousChar = urlString.includes('paypa1') || (urlString.includes('0') && urlString.includes('oogle'));

    const isSuspicious = isBitly || isRu || isSuspiciousChar;

    const statusColor = isSuspicious ? '#ef4444' : '#22c55e';
    const statusText = isSuspicious ? 'High Risk Detected' : 'Safe to Proceed';
    const iconName = isSuspicious ? "warning" : "checkmark-circle";

    const handleOpen = () => {
        Linking.openURL(urlString);
    };

    return (
        <View className="flex-1 bg-[#0f0f23] p-6 justify-between pt-20">

            <View className="items-center">
                <View
                    className="w-24 h-24 rounded-full justify-center items-center border-4 border-white/10 mb-6"
                    style={{ backgroundColor: isSuspicious ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)' }}
                >
                    <Ionicons name={iconName} size={48} color={statusColor} />
                </View>
                <Text className="text-2xl font-bold mb-2" style={{ color: statusColor }}>{statusText}</Text>
                <Text className="text-white/50 text-center">
                    {isSuspicious ? "Caution: This link has flags." : "This domain looks okay."}
                </Text>
            </View>

            <View className="bg-white/5 p-6 rounded-xl border border-white/10 w-full">
                <Text className="text-gray-400 text-xs uppercase tracking-wider mb-2">Decoded Destination</Text>
                <Text className="text-white text-lg font-bold" style={{ flexWrap: 'wrap' }}>{urlString}</Text>
            </View>

            <View className="gap-4 w-full">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="bg-red-500 h-16 rounded-xl justify-center items-center shadow-lg shadow-red-500/30 flex-row gap-2"
                >
                    <Ionicons name="close-circle" size={24} color="white" />
                    <Text className="text-white font-bold text-lg">NOPE! (Close)</Text>
                </TouchableOpacity>

                {!isSuspicious && (
                    <TouchableOpacity
                        onPress={handleOpen}
                        className="bg-[#0A84FF] h-16 rounded-xl justify-center items-center shadow-lg shadow-blue-500/30 flex-row gap-2"
                    >
                        <Ionicons name="open-outline" size={24} color="white" />
                        <Text className="text-white font-bold text-lg">Open Link</Text>
                    </TouchableOpacity>
                )}

                {isSuspicious && (
                    <TouchableOpacity
                        onPress={handleOpen}
                        className="bg-gray-700 h-16 rounded-xl justify-center items-center flex-row gap-2"
                    >
                        <Text className="text-white/50 font-bold text-lg">Open Anyway (Unsafe)</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}
