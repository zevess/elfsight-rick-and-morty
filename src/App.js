import styled from 'styled-components';
import { Pagination, ItemsGrid, useData, Header, AppState } from './components';
import { Filter } from './components/filter';

export function App() {
  const { isFetching, isError } = useData();

  return (
    <Main>
      <HeaderWithFilters>
        <Header />
        <Filter />
      </HeaderWithFilters>

      <AppState />

      {!isFetching && !isError && (
        <>
          <ItemsGrid />

          <Pagination />
        </>
      )}
    </Main>
  );
}

const Main = styled.main`
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 20px 0;
  max-width: 80%;
  margin: 0 auto;

  @media (max-width: 1200px) {
    max-width: 95%;
  }

  @media (max-width: 930px) {
    max-width: 85%;
  }

  @media (max-width: 600px) {
    max-width: 90%;
  }
`;

const HeaderWithFilters = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-around;
  gap: 30px;

  @media (max-width: 950px) {
    flex-direction: column;
    justify-content: center;
  }
`;
