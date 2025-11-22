import Select from 'react-select';

export function FilterSelect({ options, placeholder, value, onChange }) {
  return (
    <Select
      placeholder={placeholder}
      maxMenuHeight={175}
      isClearable
      options={options}
      value={value}
      onChange={onChange}
      styles={FilterSelectStyles}
    />
  );
}

const FilterSelectStyles = {
  control: (baseStyles) => ({
    ...baseStyles,
    width: '180px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '8px',
    border: '1px solid #83bf46',
    backgroundColor: '#263750',
    color: '#f5f5f5',
    outline: 'none',
    boxShadow: 'none',
    '&:hover': {
      backgroundColor: '#334466'
    },
    '@media (max-width: 950px)': {
      width: '150px'
    },
    '@media (max-width: 530px)': {
      width: '240px'
    }
  }),
  option: (baseStyles, state) => ({
    ...baseStyles,
    backgroundColor: state.isFocused ? 'rgba(131, 191, 70, 0.2)' : '#fff',
    color: '#000',
    height: '35px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    fontWeight: state.isSelected ? 'bold' : 'normal'
  }),
  singleValue: (baseStyles) => ({
    ...baseStyles,
    color: '#f5f5f5'
  }),
  dropdownIndicator: (baseStyles, state) => {
    const hasValue = Boolean(state.selectProps.value);
    const isOpen = state.selectProps.menuIsOpen;

    return {
      ...baseStyles,
      color: isOpen ? '#f5f5f5' : '#b2b2b2',
      display: isOpen || !hasValue ? 'flex' : 'none',
      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
      '&:hover': {
        color: isOpen ? '#f5f5f5' : '#b2b2b2'
      },
      alignItems: 'center'
    };
  },
  clearIndicator: (baseStyles, state) => ({
    ...baseStyles,
    color: '#f5f5f5',
    '&:hover': {
      color: '#83bf46'
    },
    cursor: 'pointer',
    display: state.selectProps.menuIsOpen ? 'none' : 'flex'
  }),
  indicatorSeparator: (baseStyles) => ({
    ...baseStyles,
    display: 'none',
    cursor: 'pointer'
  }),

  menu: (baseStyles) => ({
    ...baseStyles,
    border: '1px solid #d9d9d9',
    borderRadius: '8px',
    marginTop: '5px'
  }),
  menuList: (baseStyles) => ({
    ...baseStyles,
    marginTop: '0px',
    borderRadius: '8px',
    padding: '0px',
    '&::-webkit-scrollbar': {
      width: '4px'
    },
    '&::-webkit-scrollbar-track': {
      background: 'transparent',
      marginRight: '2px'
    },
    '&::-webkit-scrollbar-thumb': {
      background: '#D9D9D9',
      borderRadius: '4px',
      height: '80px'
    }
  }),
  input: (baseStyles) => ({
    ...baseStyles,
    color: '#f5f5f5'
  })
};
