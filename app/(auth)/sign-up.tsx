import { useAuth, useSignUp } from "@clerk/expo";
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
  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const isLoading = fetchStatus === "fetching";
  if (signUp.status === "complete" || isSignedIn) {
    return null;
  }
  const onSignUpPress = async () => {
    const { error } = await signUp.password({
      emailAddress: Email,
      password,
      firstName,
      lastName,
    });
    if (error) {
      alert(error.message);
      return;
    }
    if (!error) await signUp.verifications.sendEmailCode();
  };
  const onVerifyPress = async () => {
    await signUp.verifications.verifyEmailCode({
      code,
    });
    if (signUp.status === "complete") {
      await signUp.finalize({
        navigate: ({ decorateUrl }) => {
          const url = decorateUrl("/");
          router.replace(url as any);
        },
      });
    }
  };
  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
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
            onPress={() => signUp.verifications.sendEmailCode()}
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
            Create Account
          </Text>
          <Text style={{ fontSize: 16, color: "gray" }}>
            Find your dream home today
          </Text>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#ccc",
              padding: 12,
              borderRadius: 9,
              marginTop: 20,
            }}
            placeholder="First name"
            placeholderTextColor="#9CA3AF"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
          ></TextInput>
          <TextInput
            style={{
              borderWidth: 1,
              borderColor: "#ccc",
              padding: 12,
              borderRadius: 9,
              marginTop: 20,
            }}
            placeholder="Last name"
            placeholderTextColor="#9CA3AF"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
          ></TextInput>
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
          {errors.fields.emailAddress && (
            <Text style={{ color: "red", fontSize: 13, marginBottom: 20 }}>
              {errors.fields.emailAddress.message}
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
            onPress={onSignUpPress}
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
                Sign Up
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
            <Text style={{ color: "gray" }}>Already have an account?</Text>
            <Link href="/sign-in">
              <Text
                style={{
                  fontWeight: 600,
                  color: "blue",
                  marginTop: 8,
                }}
              >
                Sign In
              </Text>
            </Link>
          </View>
        </View>
        <View nativeID="clerk-captcha"></View>
      </ScrollView>
    </SafeAreaView>
  );
}
