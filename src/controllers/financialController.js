const FinancialRecord = require('../models/FinancialRecord');

// Create record
exports.createRecord = async (req, res) => {
  try {
    const record = await FinancialRecord.create(req.body);
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all records
exports.getRecords = async (req, res) => {
  try {
    const records = await FinancialRecord.find();
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Dashboard Summary
exports.getSummary = async (req, res) => {
  try {
    const records = await FinancialRecord.find();

    let income = 0;
    let expense = 0;

    records.forEach(record => {
      if (record.type === 'income') income += record.amount;
      if (record.type === 'expense') expense += record.amount;
    });

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};