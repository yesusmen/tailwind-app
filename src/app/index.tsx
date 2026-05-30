import { Image, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 bg-red-500">
      <View className="flex-[4] bg-red-600">
        <Image
          source={require("../../assets/images/burguer.jpg")}
          className="w-full h-full object-cover"
          resizeMode="contain"
        />
      </View>
      <View className="flex-[6] bg-white rounded-t-[50px]"></View>
    </View>
  );
}
