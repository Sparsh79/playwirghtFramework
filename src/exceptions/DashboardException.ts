export class DashboardException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DashboardException';
  }
}
