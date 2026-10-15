import { Link, router } from "expo-router";
import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ScreenScroll } from "@/components/ui/screen";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const phoneDigits = phone.replace(/\D/g, "");
  const mismatch = confirmation.length > 0 && password !== confirmation;
  const valid =
    name.trim().length >= 3 &&
    phoneDigits.length >= 9 &&
    password.length >= 8 &&
    password === confirmation;

  return (
    <View className="flex-1 bg-background">
      <AppBar
        title="Register Mitra"
        stepLabel="1 dari 2"
        onBack={() => router.back()}
        className="pt-4 px-1"
      />
      <ScreenScroll
        contentClassName="px-5 pb-6 justify-center"
        keyboardDismissMode="on-drag"
      >
        <View className="pb-5 pt-4">
          <AppText
            variant="headline-bold"
            className="text-4xl leading-tight font-bold"
          >
            Buat akun mitra.
          </AppText>
          <AppText className="mt-2 max-w-[340px] leading-6 text-on-surface-variant">
            Lengkapi data akun sebelum verifikasi nomor WhatsApp.
          </AppText>
        </View>

        <View className="gap-4 rounded-2xl border border-outline-variant/40 bg-white p-4">
          <View className="gap-1.5">
            <AppText variant="body-bold" className="text-sm">
              Nama lengkap
            </AppText>
            <View className="h-14 flex-row items-center rounded-md border border-outline-variant/50 bg-surface-container-lowest px-4">
              <Icon name="account-outline" size={20} color="#018737" />
              <TextInput
                accessibilityLabel="Nama lengkap"
                className="h-full flex-1 px-3 font-body text-base text-on-surface"
                placeholder="Nama sesuai identitas"
                placeholderTextColor="#718076"
                autoCapitalize="words"
                textContentType="name"
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

          <View className="gap-1.5">
            <AppText variant="body-bold" className="text-sm">
              Nomor WhatsApp
            </AppText>
            <View className="h-12 flex-row items-center rounded-md border border-outline-variant/50 bg-surface-container-lowest">
              <View className="h-full justify-center border-r border-outline-variant/40 px-4">
                <AppText variant="body-bold">+62</AppText>
              </View>
              <TextInput
                accessibilityLabel="Nomor WhatsApp"
                className="h-full flex-1 px-4 font-body text-base text-on-surface"
                placeholder="812 3456 7890"
                placeholderTextColor="#718076"
                keyboardType="phone-pad"
                textContentType="telephoneNumber"
                value={phone}
                onChangeText={setPhone}
              />
            </View>
          </View>

          <View className="gap-1.5">
            <AppText variant="body-bold" className="text-sm">
              Kata sandi
            </AppText>
            <View className="h-14 flex-row items-center rounded-md border border-outline-variant/50 bg-surface-container-lowest pl-4">
              <Icon name="lock-outline" size={20} color="#018737" />
              <TextInput
                accessibilityLabel="Kata sandi"
                className="h-full flex-1 px-3 font-body text-base text-on-surface"
                placeholder="Minimal 8 karakter"
                placeholderTextColor="#718076"
                secureTextEntry={!showPassword}
                textContentType="newPassword"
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
                className="h-14 w-13 items-center justify-center"
                onPress={() => setShowPassword((value) => !value)}
              >
                <Icon
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="#3e4a3e"
                />
              </Pressable>
            </View>
          </View>

          <View className="gap-1.5">
            <AppText variant="body-bold" className="text-sm">
              Konfirmasi kata sandi
            </AppText>
            <View
              className={
                mismatch
                  ? "h-12 rounded-md border border-error bg-error-container/30"
                  : "h-12 rounded-md border border-outline-variant/50 bg-surface-container-lowest"
              }
            >
              <TextInput
                accessibilityLabel="Konfirmasi kata sandi"
                className="h-full px-4 font-body text-base text-on-surface"
                placeholder="Ulangi kata sandi"
                placeholderTextColor="#718076"
                secureTextEntry={!showPassword}
                textContentType="newPassword"
                value={confirmation}
                onChangeText={setConfirmation}
              />
            </View>
            {mismatch ? (
              <AppText variant="label" className="text-error">
                Kata sandi belum sama.
              </AppText>
            ) : null}
          </View>

          <Button
            size="lg"
            className="mt-1 rounded-md"
            disabled={!valid}
            onPress={() =>
              router.push({
                pathname: "/(auth)/register-verify",
                params: { name: name.trim(), phone: phoneDigits },
              })
            }
          >
            Kirim kode verifikasi
          </Button>
        </View>

        <AppText variant="label" className="mt-4 px-4 text-center leading-5">
          Dengan melanjutkan, kamu menyetujui Syarat Layanan dan Kebijakan
          Privasi.
        </AppText>

        <View className="mt-1 flex-row items-center justify-center gap-1">
          <AppText variant="label">Sudah punya akun?</AppText>
          <Link href="/(auth)/sign-in" asChild>
            <Pressable className="min-h-11 justify-center">
              <AppText variant="body-bold" className="text-sm text-primary">
                Masuk
              </AppText>
            </Pressable>
          </Link>
        </View>
      </ScreenScroll>
    </View>
  );
}
