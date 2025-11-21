import axios from 'axios';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

export function DataProvider({ children }) {
  const API_URL = 'https://rickandmortyapi.com/api/character/';
  const url = new URL(document.location).searchParams;

  const statusParam = url.get('status');
  const genderParam = url.get('gender');
  const speciesParam = url.get('species');
  const nameParam = url.get('name');
  const typeParam = url.get('type');

  const [activePage, setActivePage] = useState(0);
  const [characters, setCharacters] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isError, setIsError] = useState(false);
  const [info, setInfo] = useState({});
  const [apiURL, setApiURL] = useState(API_URL);

  const fetchData = useCallback(
    async (url) => {
      setIsFetching(true);
      setIsError(false);

      axios
        .get(url, {
          params: {
            status: statusParam,
            gender: genderParam,
            species: speciesParam,
            name: nameParam,
            type: typeParam
          }
        })
        .then(({ data }) => {
          setIsFetching(false);
          setCharacters(data.results);
          setInfo(data.info);
        })
        .catch((e) => {
          setIsFetching(false);
          setIsError(true);
          console.error(e);
        });
    },
    [
      setIsFetching,
      setIsError,
      setCharacters,
      setInfo,
      statusParam,
      genderParam,
      speciesParam,
      nameParam,
      typeParam
    ]
  );

  useEffect(() => {
    fetchData(apiURL);
  }, [apiURL, fetchData]);

  const dataValue = useMemo(
    () => ({
      activePage,
      setActivePage,
      apiURL,
      setApiURL,
      characters,
      fetchData,
      isFetching,
      isError,
      info,
      statusParam,
      genderParam,
      speciesParam,
      nameParam,
      typeParam
    }),
    [
      activePage,
      apiURL,
      characters,
      isFetching,
      isError,
      info,
      fetchData,
      statusParam,
      genderParam,
      speciesParam,
      nameParam,
      typeParam
    ]
  );

  return (
    <DataContext.Provider value={dataValue}>{children}</DataContext.Provider>
  );
}

const DataContext = createContext({});

export const useData = () => useContext(DataContext);
