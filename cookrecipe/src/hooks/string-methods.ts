class StringMethods {
  static capitalize(
    str: string,
    separator: string = "_",
    joiner: string = " ",
  ): string {
    return str
      .split(separator)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(joiner);
  }
}

export default StringMethods;
