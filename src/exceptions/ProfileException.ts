export class ProfileException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ProfileException';
  }
}
