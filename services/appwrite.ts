// track the searches made by the user
import { Client, Databases, ID, Query } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!) // Your Appwrite Endpoint
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!); // Your project ID

const database = new Databases(client);

export const updateSearchCount = async (searchQuery: string, movie: Movie) => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal("searchTerm", searchQuery),
    ]);

    if (result.documents.length > 0) {
      // document found
      const doc = result.documents[0];
      const newCount = (doc.count || 0) + 1;

      console.log("Updating search count for ", searchQuery, " to ", newCount);
      await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, {
        count: newCount,
      });
    } else {
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), {
        searchTerm: searchQuery,
        movie_id: movie.imdbID,
        count: 1,
        poster_url: movie.Poster,
      });
    }
    // check if a record of that search has already been stored
    // if document is found increment search count by 1
    // if no document is foun create a new document with search count set to 1
  } catch (error) {
    console.log("Error updating search count: ", error);
    throw error;
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc("count"),
    ]);

    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.log("Error fetching trending movies: ", error);
    throw error;
  }
};
