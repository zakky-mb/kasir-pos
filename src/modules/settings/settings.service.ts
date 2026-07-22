import { SettingsRepository } from './settings.repository';

export class SettingsService {
  private repo = new SettingsRepository();

  async getAllSettings() { return this.repo.getSettings(); }
  async updateSetting(key: string, value: string) { return this.repo.updateSetting(key, value); }
  
  async getPrinters() { return this.repo.getPrinterConfigs(); }
  async addPrinter(data: any) { return this.repo.createPrinterConfig(data); }
}
