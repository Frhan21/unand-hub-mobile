import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ScreenScroll } from "@/components/ui/screen";
import { cn } from "@/lib/utils";

const styles = StyleSheet.create({
  activeRole: {
    shadowColor: "#003d16",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },
  panel: {
    shadowColor: "#003d16",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 28,
    elevation: 5,
  },
});

export default function SignInScreen() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"mitra" | "dosen">("mitra");

  return (
    <ScreenScroll
      className="bg-primary"
      contentClassName="min-h-full bg-primary"
    >
      <View className="px-6 pb-10 pt-10">
        <View className="mb-10 flex-row items-center gap-3">
          <View className="h-12 w-12 items-center justify-center rounded-xl bg-white/15">
            <Icon name="school-outline" size={27} color="#ffffff" />
          </View>
          <View>
            <AppText variant="headline-bold" className="text-xl text-white">
              Unand Hub
            </AppText>
            <AppText className="text-sm text-white/70">
              Kolaborasi yang berdampak
            </AppText>
          </View>
        </View>
        <AppText
          variant="headline-bold"
          className="max-w-[310px] text-4xl leading-tight text-white font-bold"
        >
          Selamat datang kembali.
        </AppText>
        <AppText className="mt-3 max-w-[320px] leading-6 text-white/75">
          Masuk untuk melanjutkan kolaborasi bersama Universitas Andalas.
        </AppText>
      </View>

      <View
        className="flex-1 rounded-t-[32px] bg-background px-5 pb-8 pt-7"
        style={styles.panel}
      >
        <View
          accessibilityRole="tablist"
          className="mb-7 flex-row rounded-xl bg-surface-container p-2.5"
        >
          {(["mitra", "dosen"] as const).map((item) => (
            <Pressable
              key={item}
              accessibilityRole="tab"
              accessibilityState={{ selected: role === item }}
              className={cn(
                "min-h-12 flex-1 items-center justify-center rounded-lg active:opacity-80",
                role === item && "bg-white",
              )}
              style={role === item ? styles.activeRole : undefined}
              onPress={() => {
                setRole(item);
                setIdentifier("");
              }}
            >
              <AppText
                variant="body-bold"
                className={
                  role === item
                    ? "text-primary font-bold text-xl"
                    : "text-on-surface-variant"
                }
              >
                {item === "mitra" ? "Mitra" : "Dosen"}
              </AppText>
            </Pressable>
          ))}
        </View>

        <View className="gap-2 p-2">
          <View className="gap-2">
            <AppText variant="body-bold" className="text-sm">
              {role === "mitra" ? "Nomor WhatsApp" : "Email institusi"}
            </AppText>
            <View className="h-14 flex-row items-center rounded-xl border border-outline-variant/50 bg-white px-4">
              <Icon
                name={role === "mitra" ? "whatsapp" : "email-outline"}
                size={21}
                color="#006b2a"
              />
              <TextInput
                accessibilityLabel={
                  role === "mitra" ? "Nomor WhatsApp" : "Email institusi"
                }
                className="h-full flex-1 px-3 font-body text-base text-on-surface text-bold"
                placeholder={
                  role === "mitra" ? "08xx xxxx xxxx" : "nama@unand.ac.id"
                }
                placeholderTextColor="#6e7a6d"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType={role === "mitra" ? "phone-pad" : "email-address"}
                value={identifier}
                onChangeText={setIdentifier}
              />
            </View>
          </View>

          <View className="gap-1">
            <View className="flex-row items-center justify-between">
              <AppText variant="body-bold" className="text-sm">
                Kata sandi
              </AppText>
              {role === "mitra" ? (
                <Pressable
                  className="min-h-11 justify-center"
                  onPress={() => router.push("/(auth)/forgot-password")}
                >
                  <AppText variant="body-bold" className="text-sm text-primary">
                    Lupa sandi?
                  </AppText>
                </Pressable>
              ) : null}
            </View>
            <View className="h-14 flex-row items-center rounded-xl border border-outline-variant/50 bg-white pl-4">
              <Icon name="lock-outline" size={21} color="#006b2a" />
              <TextInput
                accessibilityLabel="Kata sandi"
                className="h-full flex-1 px-3 font-body text-base text-on-surface"
                placeholder="Masukkan kata sandi"
                placeholderTextColor="#6e7a6d"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword
                    ? "Sembunyikan kata sandi"
                    : "Tampilkan kata sandi"
                }
                className="h-14 w-14 items-center justify-center"
                onPress={() => setShowPassword((value) => !value)}
              >
                <Icon
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={21}
                  color="#3e4a3e"
                />
              </Pressable>
            </View>
          </View>

          <Button
            size="lg"
            disabled={!identifier || !password}
            onPress={() => router.push("/(tabs)")}
            className="mt-2"
          >
            Masuk
          </Button>

          {role === "mitra" ? (
            <View className="flex-row items-center justify-center gap-1 py-1">
              <AppText variant="label">Belum punya akun?</AppText>
              <Pressable
                className="min-h-11 justify-center"
                onPress={() => router.push("/(auth)/register")}
              >
                <AppText variant="body-bold" className="text-sm text-primary">
                  Daftar sebagai Mitra
                </AppText>
              </Pressable>
            </View>
          ) : null}
        </View>
      </View>
    </ScreenScroll>
  );
}
