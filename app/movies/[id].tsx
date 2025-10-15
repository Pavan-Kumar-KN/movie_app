import {
  View,
  Text,
  Image,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { icons } from "@/constants/icons";
import useFetch from "@/services/usefetch";
import { fetchMovieDetails } from "@/services/api";

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className="flex-col items-start justify-center mt-5">
    <Text className="text-light-200 font-normal text-sm">{label}</Text>
    <Text className="text-light-100 font-bold text-sm mt-2">
      {value || "N/A"}
    </Text>
  </View>
);

const Details = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const { data: movie, loading, error } = useFetch(() =>
    fetchMovieDetails(id as string)
  );

  if (loading) {
    return (
      <SafeAreaView className="bg-primary flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#fff" />
      </SafeAreaView>
    );
  }

  if (error || !movie || movie.Response === "False") {
    return (
      <SafeAreaView className="bg-primary flex-1 justify-center items-center">
        <Text className="text-white text-base">Movie not found</Text>
        <TouchableOpacity
          className="mt-4 bg-accent rounded-lg px-5 py-3"
          onPress={router.back}
        >
          <Text className="text-white font-semibold text-base">Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View className="bg-primary flex-1">
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Poster */}
        <View>
          <Image
            source={{
              uri:
                movie.Poster && movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://placehold.co/600x400/1a1a1a/FFFFFF.png",
            }}
            className="w-full h-[550px]"
            resizeMode="cover"
          />

          <TouchableOpacity className="absolute bottom-5 right-5 rounded-full size-14 bg-white flex items-center justify-center">
            <Image
              source={icons.play}
              className="w-6 h-7 ml-1"
              resizeMode="stretch"
            />
          </TouchableOpacity>
        </View>

        {/* Info Section */}
        <View className="flex-col items-start justify-center mt-5 px-5">
          <Text className="text-white font-bold text-xl">{movie.Title}</Text>

          <View className="flex-row items-center gap-x-1 mt-2">
            <Text className="text-light-200 text-sm">{movie.Year} •</Text>
            <Text className="text-light-200 text-sm">{movie.Runtime}</Text>
          </View>

          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className="size-4" />
            <Text className="text-white font-bold text-sm">
              {movie.imdbRating}/10
            </Text>
            <Text className="text-light-200 text-sm">
              ({movie.imdbVotes} votes)
            </Text>
          </View>

          <MovieInfo label="Genre" value={movie.Genre} />
          <MovieInfo label="Director" value={movie.Director} />
          <MovieInfo label="Writer" value={movie.Writer} />
          <MovieInfo label="Actors" value={movie.Actors} />
          <MovieInfo label="Language" value={movie.Language} />
          <MovieInfo label="Country" value={movie.Country} />
          <MovieInfo label="Awards" value={movie.Awards} />
          <MovieInfo label="Plot" value={movie.Plot} />

          {movie.BoxOffice && (
            <MovieInfo label="Box Office" value={movie.BoxOffice} />
          )}
          {movie.Production && (
            <MovieInfo label="Production" value={movie.Production} />
          )}
        </View>
      </ScrollView>

      {/* Back Button */}
      <TouchableOpacity
        className="absolute bottom-5 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
        onPress={router.back}
      >
        <Image
          source={icons.arrow}
          className="size-5 mr-1 mt-0.5 rotate-180"
          tintColor="#fff"
        />
        <Text className="text-white font-semibold text-base">Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Details;
