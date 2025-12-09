/** @type {import("ts-jest").JestConfigWithTsJest} **/
export default {
  testEnvironment: "node",
  moduleFileExtensions:["ts","tsx","js"],
  transform:{
  "^.+\\.tsx?$":"ts-jest"
  },
  testMatch : ["**/__tests__/**/*.test.ts"]
};

