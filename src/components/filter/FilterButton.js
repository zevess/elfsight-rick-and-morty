import styled, { css } from 'styled-components';

export function FilterButton({ variant, onClick }) {
  return (
    <StyledButton onClick={onClick} variant={variant}>
      {variant === 'apply' && 'Apply'}
      {variant === 'reset' && 'Reset'}
    </StyledButton>
  );
}

const StyledButton = styled.button`
  width: 85px;
  height: 40px;
  border-radius: 8px;
  background-color: transparent;

  border: 1px solid transparent;
  color: inherit;
  cursor: pointer;
  font-size: 16px;

  ${({ variant }) =>
    variant === 'apply' &&
    css`
      border: 1px solid #83bf46;
      color: #83bf46;

      &:hover {
        background-color: #83bf46;
        color: #f5f5f5;
      }
    `}

  ${({ variant }) =>
    variant === 'reset' &&
    css`
      border: 1px solid #ff5152;
      color: #ff5152;

      &:hover {
        background-color: #ff5152;
        color: #f5f5f5;
      }
    `}

  @media (max-width: 950px) {
    width: 70px;
  }

  @media (max-width: 530px) {
    width: 240px;
  }
`;
