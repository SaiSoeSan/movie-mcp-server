import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";

interface MovieListResponse {
  page: number;
  results: any[];
  total_pages: number;
  total_results: number;
}

interface NowPlayingResponse {
  dates: {
    maximum: string;
    minimum: string;
  };
  page: number;
  results: any[];
  total_pages: number;
  total_results: number;
}

interface MovieDetailsResponse {
  [key: string]: any;
}

interface CreditsResponse {
  id: number;
  cast: any[];
  crew: any[];
}

export async function getPopularMovies(): Promise<MovieListResponse> {
  const token = process.env.TMDB_TOKEN;

  if (!token) {
    throw new Error("TMDB_TOKEN environment variable is not set");
  }

  try {
    const response = await axios.get<MovieListResponse>(
      `${BASE_URL}/movie/popular?language=en-US&page=1`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch popular movies: ${error.message}`);
    }
    throw error;
  }
}

export async function getNowPlayingMovies(
  language: string = "en-US",
  page: number = 1,
): Promise<NowPlayingResponse> {
  const token = process.env.TMDB_TOKEN;

  if (!token) {
    throw new Error("TMDB_TOKEN environment variable is not set");
  }

  try {
    const response = await axios.get<NowPlayingResponse>(
      `${BASE_URL}/movie/now_playing?language=${language}&page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch now playing movies: ${error.message}`);
    }
    throw error;
  }
}

export async function getMovieDetails(
  movieId: number,
  language: string = "en-US",
): Promise<MovieDetailsResponse> {
  const token = process.env.TMDB_TOKEN;

  if (!token) {
    throw new Error("TMDB_TOKEN environment variable is not set");
  }

  try {
    const response = await axios.get<MovieDetailsResponse>(
      `${BASE_URL}/movie/${movieId}?language=${language}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch movie details: ${error.message}`);
    }
    throw error;
  }
}

export async function getMovieCredits(
  movieId: number,
): Promise<CreditsResponse> {
  const token = process.env.TMDB_TOKEN;

  if (!token) {
    throw new Error("TMDB_TOKEN environment variable is not set");
  }

  try {
    const response = await axios.get<CreditsResponse>(
      `${BASE_URL}/movie/${movieId}/credits`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch movie credits: ${error.message}`);
    }
    throw error;
  }
}

export async function searchMovies(
  query: string,
  language: string = "en-US",
  page: number = 1,
  year?: number,
  region?: string,
): Promise<MovieListResponse> {
  const token = process.env.TMDB_TOKEN;

  if (!token) {
    throw new Error("TMDB_TOKEN environment variable is not set");
  }

  try {
    let url = `${BASE_URL}/search/movie?query=${encodeURIComponent(
      query,
    )}&include_adult=false&language=${language}&page=${page}`;
    if (year) {
      url += `&year=${year}`;
    }
    if (region) {
      url += `&region=${region}`;
    }

    const response = await axios.get<MovieListResponse>(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
      },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to search movies: ${error.message}`);
    }
    throw error;
  }
}
