import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PostList from "./screens/PostList";
import PostDetails from "./screens/PostDetails";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Posts" component={PostList} />
        <Stack.Screen name="Details" component={PostDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
