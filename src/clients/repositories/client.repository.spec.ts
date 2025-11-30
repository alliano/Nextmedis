import { ClientRepository } from "./client.repository";

describe('Client', () => {
  it('should be defined', () => {
    expect(new ClientRepository()).toBeDefined();
  });
});
