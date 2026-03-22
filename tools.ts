import * as z from "zod";
import {
  getPopularMovies,
  getNowPlayingMovies,
  getMovieDetails,
  getMovieCredits,
  searchMovies,
} from "./imdbApi";
import { CallToolResult } from "@modelcontextprotocol/sdk/types.js";

export function registerPopularMoviesTool(server: any): void {
  server.registerTool(
    "popular-movies",
    {
      description: "Get a list of popular movies from TMDB API",
      inputSchema: {
        language: z
          .string()
          .describe("Language code for the API response (default: en-US)")
          .default("en-US"),
        page: z
          .number()
          .describe("Page number for pagination (default: 1)")
          .default(1),
      },
    },
    async ({ language = "en-US", page = 1 }): Promise<CallToolResult> => {
      try {
        const data = await getPopularMovies();

        return {
          content: [
            {
              type: "text",
              text: `Popular Movies (Language: ${language}, Page: ${page})\n\n${JSON.stringify(
                data,
                null,
                2,
              )}`,
            },
          ],
        };
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error occurred";

        return {
          content: [
            {
              type: "text",
              text: `Error fetching popular movies: ${errorMessage}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}

export function registerNowPlayingMoviesTool(server: any): void {
  server.registerTool(
    "now-playing-movies",
    {
      description: "Get a list of movies currently in theaters",
      inputSchema: {
        language: z
          .string()
          .describe("Language code for the API response (default: en-US)")
          .default("en-US"),
        page: z
          .number()
          .describe("Page number for pagination (default: 1)")
          .default(1),
      },
    },
    async ({ language = "en-US", page = 1 }): Promise<CallToolResult> => {
      try {
        const data = await getNowPlayingMovies(language, page);

        return {
          content: [
            {
              type: "text",
              text: `Now Playing Movies (Language: ${language}, Page: ${page})\n\n${JSON.stringify(
                data,
                null,
                2,
              )}`,
            },
          ],
        };
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error occurred";

        return {
          content: [
            {
              type: "text",
              text: `Error fetching now playing movies: ${errorMessage}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}

export function registerMovieDetailsTool(server: any): void {
  server.registerTool(
    "movie-details",
    {
      description: "Get detailed information about a specific movie",
      inputSchema: {
        movie_id: z.number().describe("The TMDB movie ID"),
        language: z
          .string()
          .describe("Language code for the API response (default: en-US)")
          .default("en-US"),
      },
    },
    async ({
      movie_id,
      language = "en-US",
    }: {
      movie_id: number;
      language: string;
    }): Promise<CallToolResult> => {
      try {
        const data = await getMovieDetails(movie_id, language);

        return {
          content: [
            {
              type: "text",
              text: `Movie Details - ${data.title}\n\n${JSON.stringify(
                data,
                null,
                2,
              )}`,
            },
          ],
        };
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error occurred";

        return {
          content: [
            {
              type: "text",
              text: `Error fetching movie details: ${errorMessage}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}

export function registerMovieCreditsTool(server: any): void {
  server.registerTool(
    "movie-credits",
    {
      description: "Get cast and crew information for a specific movie",
      inputSchema: {
        movie_id: z.number().describe("The TMDB movie ID"),
      },
    },
    async ({ movie_id }: { movie_id: number }): Promise<CallToolResult> => {
      try {
        const data = await getMovieCredits(movie_id);

        return {
          content: [
            {
              type: "text",
              text: `Movie Credits (ID: ${movie_id})\n\nCast: ${data.cast?.length || 0} members\nCrew: ${data.crew?.length || 0} members\n\n${JSON.stringify(
                data,
                null,
                2,
              )}`,
            },
          ],
        };
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error occurred";

        return {
          content: [
            {
              type: "text",
              text: `Error fetching movie credits: ${errorMessage}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}

export function registerSearchMoviesTool(server: any): void {
  server.registerTool(
    "search-movies",
    {
      description: "Search for movies by title or query",
      inputSchema: {
        query: z.string().describe("The search query (movie name or title)"),
        language: z
          .string()
          .describe("Language code for the API response (default: en-US)")
          .default("en-US"),
        page: z
          .number()
          .describe("Page number for pagination (default: 1)")
          .default(1),
        year: z
          .number()
          .describe("Filter results by release year (optional)")
          .optional(),
        region: z
          .string()
          .describe("Filter results by region/country (optional)")
          .optional(),
      },
    },
    async ({
      query,
      language = "en-US",
      page = 1,
      year,
      region,
    }: {
      query: string;
      language: string;
      page: number;
      year?: number;
      region?: string;
    }): Promise<CallToolResult> => {
      try {
        const data = await searchMovies(query, language, page, year, region);

        return {
          content: [
            {
              type: "text",
              text: `Search Results for "${query}"\nFound: ${data.results?.length || 0} movies\n\n${JSON.stringify(
                data,
                null,
                2,
              )}`,
            },
          ],
        };
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error occurred";

        return {
          content: [
            {
              type: "text",
              text: `Error searching movies: ${errorMessage}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
