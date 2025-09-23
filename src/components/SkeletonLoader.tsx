import React from "react";
import { View } from "react-native";

const SkeletonLoader: React.FC = () => {
  return (
    <View style={{
      width: "90%",
      height: 120,
      backgroundColor: "#ddd",
      borderRadius: 12,
      marginVertical: 10
    }} />
  );
};

export default SkeletonLoader;
