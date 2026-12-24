import {
  startTransition,
  Suspense,
  useContext,
  useEffect,
  useState,
} from "react";

import { AuthContext } from "../../store/auth-context";
import * as SecureStore from "expo-secure-store";

import {
  useRouter,
  useFocusEffect,
  useNavigation,
  useLocalSearchParams,
} from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommonActions } from "@react-navigation/native";

function AuthStack() {
  const router = useRouter();

  useFocusEffect(() => {
    // Redirect to /about
    router.replace("/authScreen");
  });

  return null;
  //return <Redirect href="/authScreen" />;
}

function AuthenticatedStack() {
  const auth = useContext(AuthContext);
  const router = useRouter();
  const navigation = useNavigation();
  // router.navigate("/categories");
  useFocusEffect(() => {
    if (auth && auth.token) {
      navigation.dispatch(
        CommonActions.reset({
          routes: [
            {
              key: "(tabs)",
              name: "(tabs)",
            },
          ],
        }),
      );
      if (auth.role == "Manufacturer" || auth.role == "Trader") {
        router.replace("/(pages)/categories");
      } else if (auth.role == "Admin") {
        router.replace("/(tabs)/(dashboard)/admin/dashboardAdminScreen");
      }
    }
  });
  return null;
}

function Navigation() {
  let result: any = null;
  const router = useRouter();
  let auth = useContext(AuthContext);
  useEffect(() => {
    async function load() {
      const initialUserData: any = {
        token: null,
        userId: null,
        userName: null,
        email: null,
        mobileNo: null,
        role: null,
        image: null,
        isLoggedIn: null,
        expiration: null,
      };
      result = (await SecureStore.getItemAsync("userData")) || initialUserData;
      let data = JSON.parse(result);
      if (data && data.isLoggedIn) {
        auth.login(
          data.userId,
          data.token,
          data.name,
          data.mobileNo,
          data.role,
          data.email,
          data.image,
          true,
          new Date(data.expiration),
        );
        if (data.role == "Manufacturer" || data.role == "Trader") {
          router.replace("/(pages)/categories");
        } else if (data.role == "Admin") {
          router.replace("/(tabs)/(dashboard)/admin/dashboardAdminScreen");
        }
      } else {
        router.replace("/authScreen");
      }
    }
    load();
  }, []);
  return null;
}

function Root(): any {
  return <Navigation />;
}

export default function PagesLayout() {
  return <Root />;
}
