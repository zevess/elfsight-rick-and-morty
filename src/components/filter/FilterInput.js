import styled from 'styled-components';

export function FilterInput({ value, placeholder, onChange }) {
  return (
    <Input
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

const Input = styled.input`
  width: 180px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid #83bf46;
  background-color: #263750;
  padding: 12px 16px;
  color: #f5f5f5;
  font-size: 16px;

  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  &:focus,
  &:hover {
    background-color: #334466;
    outline: none;
  }

  @media (max-width: 950px) {
    width: 150px;
  }

  @media (max-width: 530px) {
    width: 240px;
  }
`;
