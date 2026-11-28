import AsyncStorage from "@react-native-async-storage/async-storage";
import reducer, {
  addFavourite,
  removeFavourite,
  setFavourites,
  loadFromAsyncStorage,
} from "../favouritesSlice";
import { Sign } from "../../types/Sign";

jest.mock("@react-native-async-storage/async-storage", () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

const mockedAsyncStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

describe("favouritesSlice", () => {
  const signA: Sign = { name: "100", title: "100. HALT - Stand" };
  const signB: Sign = { name: "200", title: "200. HALT - Fast From Sit" };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("loads an empty array when AsyncStorage returns null", async () => {
    mockedAsyncStorage.getItem.mockResolvedValueOnce(null);

    const result = await loadFromAsyncStorage();
    expect(result).toEqual([]);
  });

  it("loads an empty array when AsyncStorage returns an empty string", async () => {
    mockedAsyncStorage.getItem.mockResolvedValueOnce("");

    const result = await loadFromAsyncStorage();
    expect(result).toEqual([]);
  });

  it("loads saved favourites and filters out empty entries", async () => {
    mockedAsyncStorage.getItem.mockResolvedValueOnce("100,200,");

    const result = await loadFromAsyncStorage();
    expect(result).toEqual(["100", "200"]);
  });

  it("adds, deduplicates, and removes favourites correctly", () => {
    let state = reducer(undefined, setFavourites([]));
    state = reducer(state, addFavourite(signA));
    expect(state.favourites).toEqual(["100"]);

    // Duplicate add should not duplicate entry
    state = reducer(state, addFavourite(signA));
    expect(state.favourites).toEqual(["100"]);

    state = reducer(state, addFavourite(signB));
    expect(state.favourites).toEqual(["100", "200"]);

    state = reducer(state, removeFavourite(signA));
    expect(state.favourites).toEqual(["200"]);

    state = reducer(state, removeFavourite(signB));
    expect(state.favourites).toEqual([]);
  });
});
