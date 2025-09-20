module.exports = {
  preset: 'react-native',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@ui/(.*)$': '<rootDir>/src/shared/ui/$1',
    '^@api/(.*)$': '<rootDir>/src/shared/api/$1',
    '^@hooks/(.*)$': '<rootDir>/src/shared/hooks/$1',
    '^@typings/(.*)$': '<rootDir>/src/shared/types/$1',
    '^@utils/(.*)$': '<rootDir>/src/shared/utils/$1',
  },
};
