import React from "react";
import { StatusBar } from "react-native";
import AppNavigator from "../frontend/src/component/navigation/AppNavigator.js";

const App = ()=> {
  return (
    <>
      <StatusBar barStyle="light-content" />
      <AppNavigator />
    </>
  );
}
export default App
