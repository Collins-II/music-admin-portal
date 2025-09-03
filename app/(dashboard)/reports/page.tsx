"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const dummyData = {
  balanceSheet: {
    assets: 150000,
    liabilities: 90000,
    equity: 60000,
  },
  incomeStatement: {
    revenue: 120000,
    expenses: 80000,
    netIncome: 40000,
  },
  cashFlow: {
    operating: 30000,
    investing: -10000,
    financing: 20000,
    netCash: 40000,
  },
  trialBalance: [
    { account: "Cash", debit: 10000, credit: 0 },
    { account: "Sales", debit: 0, credit: 120000 },
    { account: "Rent Expense", debit: 20000, credit: 0 },
  ],
  generalLedger: [
    { date: "2025-08-01", account: "Cash", debit: 10000, credit: 0 },
    { date: "2025-08-02", account: "Sales", debit: 0, credit: 120000 },
  ],
};

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState({ from: "2025-08-01", to: "2025-08-31" });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Financial Reports</h1>

      <div className="flex gap-4">
        <Input type="date" value={dateRange.from} onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })} />
        <Input type="date" value={dateRange.to} onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })} />
        <Button onClick={() => alert("Filters applied")}>Apply Filters</Button>
      </div>

      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Balance Sheet</h2>
          <p>Assets: ${dummyData.balanceSheet.assets}</p>
          <p>Liabilities: ${dummyData.balanceSheet.liabilities}</p>
          <p>Equity: ${dummyData.balanceSheet.equity}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Income Statement</h2>
          <p>Revenue: ${dummyData.incomeStatement.revenue}</p>
          <p>Expenses: ${dummyData.incomeStatement.expenses}</p>
          <p>Net Income: ${dummyData.incomeStatement.netIncome}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Cash Flow</h2>
          <p>Operating Activities: ${dummyData.cashFlow.operating}</p>
          <p>Investing Activities: ${dummyData.cashFlow.investing}</p>
          <p>Financing Activities: ${dummyData.cashFlow.financing}</p>
          <p>Net Cash Flow: ${dummyData.cashFlow.netCash}</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">Trial Balance</h2>
          <ul className="space-y-1">
            {dummyData.trialBalance.map((item, i) => (
              <li key={i} className="flex justify-between">
                <span>{item.account}</span>
                <span>Dr: ${item.debit} | Cr: ${item.credit}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <h2 className="text-xl font-semibold">General Ledger</h2>
          <ul className="space-y-1">
            {dummyData.generalLedger.map((entry, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span>{entry.date} - {entry.account}</span>
                <span>Dr: ${entry.debit} | Cr: ${entry.credit}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
