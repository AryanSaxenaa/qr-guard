import { View, Text, TouchableOpacity, Linking, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useEffect } from 'react';

export default function Result() {
    const { url } = useLocalSearchParams();
    const router = useRouter();

    const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const initialUrl = Array.isArray(url) ? url[0] : (url || '');

    useEffect(() => {
        let isMounted = true;
        const resolveUrl = async () => {
            try {
                // Safety: Use HEAD request to follow redirects without downloading body content (scripts/malware)
                const response = await fetch(initialUrl, { method: 'HEAD', redirect: 'follow' });
                if (isMounted) {
                    setResolvedUrl(response.url);
                }
            } catch (error) {
                console.log("Resolution failed, falling back to initial", error);
                if (isMounted) {
                    setResolvedUrl(initialUrl);
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        resolveUrl();
        return () => { isMounted = false; };
    }, [initialUrl]);

    const targetUrl = resolvedUrl || initialUrl;

    const checkSpoofing = (str: string) => {
        const lower = str.toLowerCase();
        if (lower.includes('paypa1')) return true;
        if (lower.includes('g00gle') || lower.includes('googie')) return true;
        if (lower.includes('app1e')) return true;
        if (lower.includes('amazon') && lower.includes('arnazon')) return true;

        const variants = [/g00gle/, /faceb00k/, /micr0s0ft/];
        if (variants.some(r => r.test(lower))) return true;

        return false;
    };

    const isBitly = targetUrl.includes('bit.ly') || targetUrl.includes('tinyurl.com') || targetUrl.includes('t.co') || targetUrl.includes('goo.gl');
    const isRu = targetUrl.endsWith('.ru') || targetUrl.includes('.ru/');
    const isSuspiciousChar = checkSpoofing(targetUrl);

    // If completely resolved and still generic shortener, it might be a double redirect or just the shortener homepage, but usually means risk if it didn't expand. 
    // However, if we resolved it, 'isBitly' usually becomes false because it changes to the destination (e.g. google.com).
    // So if 'isBitly' is STILL true after resolution, it means it didn't resolve or the destination IS a shortener.

    // Safety check: specific shorteners are suspicious if they are the FINAL destination (unresolved)
    const isSuspicious = (isBitly && !loading) || isRu || isSuspiciousChar;

    const statusColor = loading ? '#0A84FF' : (isSuspicious ? '#ef4444' : '#22c55e');
    const statusText = loading ? 'Tracing Link...' : (isSuspicious ? 'High Risk Detected' : 'Safe to Proceed');
    const iconName = loading ? "search" : (isSuspicious ? "warning" : "checkmark-circle");

    const handleOpen = () => {
        Linking.openURL(targetUrl);
    };

    return (
        <View className="flex-1 bg-[#0f0f23] p-6 justify-between pt-20">

            <View className="items-center">
                <View
                    className="w-24 h-24 rounded-full justify-center items-center border-4 border-white/10 mb-6"
                    style={{ backgroundColor: isSuspicious ? 'rgba(239, 68, 68, 0.2)' : (loading ? 'rgba(10, 132, 255, 0.2)' : 'rgba(34, 197, 94, 0.2)') }}
                >
                    {loading ? (
                        <ActivityIndicator size="large" color="#0A84FF" />
                    ) : (
                        <Ionicons name={iconName} size={48} color={statusColor} />
                    )}
                </View>
                <Text className="text-2xl font-bold mb-2" style={{ color: statusColor }}>{statusText}</Text>
                <Text className="text-white/50 text-center">
                    {loading ? "Following the path to find the true destination..." : (isSuspicious ? "Caution: This link has flags." : "This domain looks okay.")}
                </Text>
            </View>

            <View className="bg-white/5 p-6 rounded-xl border border-white/10 w-full">
                <Text className="text-gray-400 text-xs uppercase tracking-wider mb-2">Final Destination</Text>
                <Text className="text-white text-lg font-bold" style={{ flexWrap: 'wrap' }}>{targetUrl}</Text>
                {targetUrl !== initialUrl && (
                    <Text className="text-white/40 text-xs mt-2">Redirected from: {initialUrl}</Text>
                )}
            </View>

            <View className="gap-4 w-full">
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="bg-red-500 h-16 rounded-xl justify-center items-center shadow-lg shadow-red-500/30 flex-row gap-2"
                >
                    <Ionicons name="close-circle" size={24} color="white" />
                    <Text className="text-white font-bold text-lg">NOPE! (Close)</Text>
                </TouchableOpacity>

                {!loading && !isSuspicious && (
                    <TouchableOpacity
                        onPress={handleOpen}
                        className="bg-[#0A84FF] h-16 rounded-xl justify-center items-center shadow-lg shadow-blue-500/30 flex-row gap-2"
                    >
                        <Ionicons name="open-outline" size={24} color="white" />
                        <Text className="text-white font-bold text-lg">Open Link</Text>
                    </TouchableOpacity>
                )}

                {!loading && isSuspicious && (
                    <TouchableOpacity
                        onPress={handleOpen}
                        className="bg-gray-700 h-16 rounded-xl justify-center items-center flex-row gap-2"
                    >
                        <Text className="text-white/50 font-bold text-lg">Open Anyway (Unsafe)</Text>
                    </TouchableOpacity>
                )}

                {loading && (
                    <View
                        className="bg-white/10 h-16 rounded-xl justify-center items-center flex-row gap-2"
                    >
                        <Text className="text-white/50 font-bold text-lg">Analyzing...</Text>
                    </View>
                )}
            </View>
        </View>
    );
}
