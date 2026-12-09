const crypto = require('crypto');

const id = () => crypto.randomUUID();

class Client {
  constructor(fullName, phone, email = null) {
    this.clientId = id();
    this.fullName = fullName;
    this.phone = phone;
    this.email = email;
  }
}

class Instrument {
  constructor(owner, category, manufacturer, modelName, serialNumber, receivedCondition) {
    this.instrumentId = id();
    this.ownerClientId = owner.clientId;
    this.category = category;
    this.manufacturer = manufacturer;
    this.modelName = modelName;
    this.serialNumber = serialNumber;
    this.receivedCondition = receivedCondition;
  }
}

class RepairOrder {
  constructor(instrument, diagnosis = null) {
    this.orderId = id();
    this.instrumentId = instrument.instrumentId;
    this.diagnosis = diagnosis;
    this.status = 'received';
    this.estimatedPrice = null;
    this.finalPrice = null;
  }
}

class Technician {
  constructor(fullName, specialization, phone) {
    this.technicianId = id();
    this.fullName = fullName;
    this.specialization = specialization;
    this.phone = phone;
    this.isActive = true;
  }
}

class WorkRecord {
  constructor(order, technician, description) {
    this.workRecordId = id();
    this.orderId = order.orderId;
    this.technicianId = technician.technicianId;
    this.description = description;
    this.startedAt = new Date();
  }
}

class Part {
  constructor(name, sku, unitPrice, stockQuantity) {
    this.partId = id();
    this.name = name;
    this.sku = sku;
    this.unitPrice = unitPrice;
    this.stockQuantity = stockQuantity;
  }
}

class RepairPartUsage {
  constructor(order, part, quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Кількість комплектуючої має бути цілим числом більшим за нуль');
    }

    this.usageId = id();
    this.orderId = order.orderId;
    this.partId = part.partId;
    this.quantity = quantity;
    this.unitPriceAtUsage = part.unitPrice;
  }
}

module.exports = {
  Client,
  Instrument,
  RepairOrder,
  Technician,
  WorkRecord,
  Part,
  RepairPartUsage
};
