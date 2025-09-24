export class TestException extends Error {
  private readonly code: number;
  constructor(message: string) {
    super(message);
    this.code = 200;
  }
}

export const throwException = () => {
  throw new TestException("test exception");
};
