import { useAuth, useSignIn, useSignUp } from "@clerk/expo";
import { useState } from "react";
import { useRouter } from "expo-router";
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
export default function SignUp() {
  const { signIn, errors, fetchStatus } = useSignIn();
  const router = useRouter();
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const isLoading = fetchStatus === "fetching";

  const onSignInPress = async () => {
    const { error } = await signIn.password({
      emailAddress: Email,
      password,
    });
    if (error) {
      alert(error.message);
      return;
    }
    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session?.currentTask) {
            console.log(session?.currentTask);
            return;
          }
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    } else if (signIn.status === "needs_second_factor") {
      await signIn.mfa.sendPhoneCode();
    } else if (signIn.status === "needs_client_trust") {
      const emailCodeFactor = signIn.supportedSecondFactors.find(
        (factor) => factor.strategy === "email_code",
      );
      if (emailCodeFactor) {
        await signIn.mfa.sendEmailCode();
      }
    } else {
      console.error("Sign -in attempt not complete:", signIn);
    }
  };
  const onVerifyPress = async () => {
    await signIn.mfa.verifyEmailCode({
      code,
    });
    if (signIn.status === "complete") {
      await signIn.finalize({
        navigate: ({ session, decorateUrl }) => {
          if (session?.currentTask) {
            console.log(session?.currentTask);
            return;
          }
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    }
  };
  if (signIn.status === "needs_client_trust") {
    return (
      <SafeAreaView>
        <View style={{ justifyContent: "center", padding: 20 }}>
          <Image
            source={require("../../assets/images/kribb.png")}
            resizeMode="contain"
            style={{ width: 90, height: 45, marginBottom: 25 }}
          />
          <Text style={{ fontSize: 27, fontWeight: "bold", marginBottom: 7 }}>
            Verify your account{""}
          </Text>
          <Text style={{ fontSize: 16, color: "gray" }}>
            We sent a code to {Email}
          </Text>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#ccc",
              padding: 12,
              borderRadius: 9,
              marginTop: 20,
            }}
            placeholder="Enter Verification Code"
            placeholderTextColor="#9CA3AF"
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
          ></TextInput>
          {errors.fields.code && (
            <Text style={{ color: "red", marginBottom: 4, fontWeight: 300 }}>
              {errors.fields.code.message}
            </Text>
          )}
          <TouchableOpacity
            onPress={onVerifyPress}
            disabled={isLoading}
            style={{
              padding: 20,
              backgroundColor: "blue",
              borderRadius: 9,
              alignItems: "center",
              marginTop: 30,
            }}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={{ color: "white", fontWeight: "bold" }}>Verify</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => signIn.mfa.sendEmailCode()}
            style={{
              padding: 20,
            }}
          >
            <Text style={{ color: "blue", fontWeight: "bold" }}>
              I need a new code
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={{ backgroundColor: "white" }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        style={{ backgroundColor: "white" }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ justifyContent: "center", padding: 20 }}>
          <Image
            source={require("../../assets/images/kribb.png")}
            resizeMode="contain"
            style={{ width: 90, height: 45, marginBottom: 25 }}
          />
          <Text style={{ fontSize: 27, fontWeight: "bold", marginBottom: 7 }}>
            Welcome Back
          </Text>
          <Text style={{ fontSize: 16, color: "gray" }}>
            Sign in to Your Account
          </Text>

          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#ccc",
              padding: 12,
              borderRadius: 9,
              marginTop: 20,
            }}
            placeholder="Email address"
            placeholderTextColor="#9CA3AF"
            value={Email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="words"
          ></TextInput>
          {errors.fields.identifier && (
            <Text style={{ color: "red", fontSize: 13, marginBottom: 20 }}>
              {errors.fields.identifier.message}
            </Text>
          )}
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#ccc",
              padding: 12,
              borderRadius: 9,
              marginTop: 20,
            }}
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          ></TextInput>
          {errors.fields.password && (
            <Text style={{ color: "red", fontSize: 13, marginBottom: 20 }}>
              {errors.fields.password.message}
            </Text>
          )}
          <TouchableOpacity
            onPress={onSignInPress}
            disabled={isLoading}
            style={{
              padding: 20,
              backgroundColor: "blue",
              borderRadius: 9,
              alignItems: "center",
              marginTop: 30,
            }}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Sign In
              </Text>
            )}
          </TouchableOpacity>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 10,
            }}
          >
            <Text style={{ color: "gray" }}>Don't have aan account?</Text>
            <Link href="/sign-up">
              <Text
                style={{
                  fontWeight: 600,
                  color: "blue",
                  marginTop: 8,
                }}
              >
                Sign Up
              </Text>
            </Link>
          </View>
        </View>
        <View nativeID="clerk-captcha"></View>
      </ScrollView>
    </SafeAreaView>
  );
}
