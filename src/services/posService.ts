import { TransactionRepository, TransactionItemRepository, PaymentRepository } from '../repositories/posRepository';
import { ProductRepository } from '../repositories/productRepository';
import { CustomerRepository } from '../repositories/CustomerRepository';

export class PosService {
  private transactionRepo = new TransactionRepository();
  private transactionItemRepo = new TransactionItemRepository();
  private paymentRepo = new PaymentRepository();
  private productRepo = new ProductRepository();
  private customerRepo = new CustomerRepository();

  async searchProducts(query: string) {
    return await this.productRepo.findAll(1, 10, {}, { name: { contains: query, mode: 'insensitive' } });
  }

  async searchCustomers(query: string) {
    return await this.customerRepo.findAll(1, 10, {}, { name: { contains: query, mode: 'insensitive' } });
  }

  async getRecentTransactions() {
    return await this.transactionRepo.findAll(1, 5, { createdAt: 'desc' });
  }

  async processPayment(data: any) {
    return await this.paymentRepo.create(data);
  }

  async completeTransaction(data: any) {
    const { items, ...transactionData } = data;
    const transaction = await this.transactionRepo.create(transactionData);
    for (const item of items) {
      await this.transactionItemRepo.create({ ...item, transactionId: (transaction as any).id });
    }
    return transaction;
  }
}
