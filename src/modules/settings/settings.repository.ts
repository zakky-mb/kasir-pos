import { prisma } from '../../lib/prisma';

export class SettingsRepository {
  async getSettings() { return prisma.setting.findMany(); }
  async updateSetting(key: string, value: string) {
    return prisma.setting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  async getPrinterConfigs() { return prisma.printerConfiguration.findMany(); }
  async createPrinterConfig(data: any) { return prisma.printerConfiguration.create({ data }); }
}
