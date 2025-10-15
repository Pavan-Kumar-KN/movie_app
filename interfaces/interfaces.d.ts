// Base movie object from OMDb search API
interface Movie {
  Title: string;       // Movie title
  Year: string;        // Release year
  imdbID: string;      // Unique ID
  Type: "movie" | "series" | "episode"; // Type of media
  Poster: string;      // Poster URL (can be "N/A")
}

// Props for a MovieCard component
interface MovieCardProps {
  item: Movie;
}

interface MovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: {
    Source: string;
    Value: string;
  }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: "movie" | "series" | "episode";
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  Response: "True" | "False";
  Error?: string;
}

// Props for a TrendingCard (if you want a trending section)
interface TrendingCardProps {
  movie: Movie;
  index: number;
}


interface TrendingMovie {
  $id: string;          // Document ID in Appwrite
  searchTerm: string;  // The search term used
  movie_id: string;    // IMDb ID of the movie
  count: number;       // Number of times searched
  poster_url: string;  // URL to the movie poster
}