import styled from 'styled-components';
import { FilterSelect } from './FilterSelect';
import { FilterInput } from './FilterInput';
import { FilterButton } from './FilterButton';
import { useCallback, useEffect, useState } from 'react';
import { genderValues, speciesValues, statusValues } from './FilterValues';
import { useData } from '../providers';

export function Filter() {
  const {
    statusParam,
    genderParam,
    speciesParam,
    nameParam,
    typeParam
  } = useData();
  const [status, setStatus] = useState(null);
  const [gender, setGender] = useState(null);
  const [species, setSpecies] = useState(null);
  const [name, setName] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    if (statusParam) {
      const foundStatus = statusValues.find((s) => s.value === statusParam);
      setStatus(foundStatus);
    }
    if (genderParam) {
      const foundGender = genderValues.find((g) => g.value === genderParam);
      setGender(foundGender);
    }
    if (speciesParam) {
      const foundSpecies = speciesValues.find((s) => s.value === speciesParam);
      setSpecies(foundSpecies);
    }

    if (nameParam) {
      setName(nameParam);
    }

    if (typeParam) {
      setType(typeParam);
    }
  }, [genderParam, nameParam, speciesParam, typeParam, statusParam]);

  const handleSetQueryParams = useCallback(() => {
    const sp = new URLSearchParams(document.location.search);

    if (status && status.value) {
      sp.set('status', status.value);
    } else {
      sp.delete('status');
    }

    if (gender && gender.value) {
      sp.set('gender', gender.value);
    } else {
      sp.delete('gender');
    }

    if (species && species.value) {
      sp.set('species', species.value);
    } else {
      sp.delete('species');
    }

    if (name) {
      sp.set('name', name);
    } else {
      sp.delete('name');
    }

    if (type) {
      sp.set('type', type);
    } else {
      sp.delete('type');
    }

    document.location.search = sp;
  }, [status, gender, species, name, type]);

  const handleResetQueryParams = useCallback(() => {
    const sp = new URLSearchParams();
    sp.delete('status');
    sp.delete('gender');
    sp.delete('species');
    sp.delete('name');
    sp.delete('type');
    document.location.search = sp;
  }, []);

  const handleNameChange = useCallback(
    (e) => {
      setName(e.target.value);
    },
    [setName]
  );

  const handleTypeChange = useCallback(
    (e) => {
      setType(e.target.value);
    },
    [setType]
  );

  return (
    <FilterContainer>
      <FilterSelect
        value={status}
        onChange={setStatus}
        options={statusValues}
        placeholder="Status"
      />
      <FilterSelect
        value={gender}
        onChange={setGender}
        options={genderValues}
        placeholder="Gender"
      />
      <FilterSelect
        value={species}
        onChange={setSpecies}
        options={speciesValues}
        placeholder="Species"
      />
      <FilterInput
        value={name}
        onChange={handleNameChange}
        placeholder="Name"
      />
      <FilterInput
        value={type}
        onChange={handleTypeChange}
        placeholder="Type"
      />
      <FilterButton onClick={handleSetQueryParams} variant="apply" />
      <FilterButton onClick={handleResetQueryParams} variant="reset" />
    </FilterContainer>
  );
}

const FilterContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  max-width: 561px;
`;
