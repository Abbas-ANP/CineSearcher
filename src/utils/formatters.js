import {
  compose,
  either,
  equals,
  isEmpty,
  isNil,
  map,
  split,
  trim,
} from "ramda";

export const isMissingValue = either(either(isNil, isEmpty), equals("N/A"));

export const parseGenres = compose(map(trim), split(","));

export const formatYear = year =>
  year ? year.replace(/[\u2013\u2014-]$/, " – Present") : year;
