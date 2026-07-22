import { BaseRepository } from './baseRepository';
import { Transaction, TransactionItem, Payment } from '../../generated/prisma/client';

export class TransactionRepository extends BaseRepository<Transaction> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().transaction);
  }
}

export class TransactionItemRepository extends BaseRepository<TransactionItem> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().transactionItem);
  }
}

export class PaymentRepository extends BaseRepository<Payment> {
  constructor() {
    super(new (require('../../generated/prisma/client').PrismaClient)().payment);
  }
}
