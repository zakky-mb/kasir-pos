import { BackupRepository } from './backups.repository';

export class BackupService {
  private repo = new BackupRepository();
  async getHistory() { return this.repo.getHistory(); }
  async triggerBackup(userId: string) { 
    // Mock backup logic
    return this.repo.createRecord({ filename: 'backup.sql', path: '/backups/', size: 1024, createdBy: userId }); 
  }
}
