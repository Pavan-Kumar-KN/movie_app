import { Link } from "expo-router";
import { Text, Image, TouchableOpacity, View } from "react-native";
import { icons } from "@/constants/icons";

type MovieCardProps = {
  item: {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
  };
};

const MovieCard = ({ item }: MovieCardProps) => {
  return (
    <Link href={`/movies/${item.imdbID}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri: item.Poster
                ? item.Poster
                : "https://placehold.co/600x400/1a1a1a/FFFFFF.png",
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />

        <Text
          className="text-sm font-bold text-white mt-2"
          numberOfLines={1}
        >
          {item.Title}
        </Text>

        <View className="flex-row items-center justify-start gap-x-1">
          <Image source={icons.star} className="size-4" />
          <Text className="text-xs text-white font-bold uppercase">
            {Math.floor(Math.random() * 5) + 1} {/* fake rating for OMDb cards */}
          </Text>
        </View>

        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-light-300 font-medium mt-1">
            {item.Year}
          </Text>
          <Text className="text-xs font-medium text-light-300 uppercase">
            {item.Type}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
