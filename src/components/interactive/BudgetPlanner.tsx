'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Plus, Trash2, PieChart } from 'lucide-react';

export default function BudgetPlanner() {
    const [income, setIncome] = useState<number>(0);
    const [expenses, setExpenses] = useState<{ id: string; name: string; amount: number }[]>([
        { id: '1', name: 'Office Rent', amount: 500 },
        { id: '2', name: 'Salaries', amount: 1200 },
    ]);

    const addExpense = () => {
        setExpenses([...expenses, { id: Math.random().toString(), name: 'New Expense', amount: 0 }]);
    };

    const removeExpense = (id: string) => {
        setExpenses(expenses.filter(e => e.id !== id));
    };

    const updateExpense = (id: string, field: 'name' | 'amount', value: any) => {
        setExpenses(expenses.map(e => e.id === id ? { ...e, [field]: value } : e));
    };

    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const margin = income - totalExpenses;

    return (
        <div className="max-w-4xl mx-auto p-4">
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-primary p-8 text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 bg-white/10 rounded-xl">
                            <Wallet size={24} />
                        </div>
                        <h2 className="text-3xl font-bold font-amiri">Business Budget Planner</h2>
                    </div>
                    <p className="opacity-80">Calculate your monthly operational margin for the Oman market.</p>
                </div>

                <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Total Monthly Revenue (OMR)</label>
                            <input
                                type="number"
                                value={income}
                                onChange={(e) => setIncome(Number(e.target.value))}
                                className="w-full text-3xl font-bold bg-gray-50 border-0 rounded-2xl p-6 focus:ring-4 focus:ring-primary/10 transition-all"
                                placeholder="0.000"
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-wider">Monthly Expenses</label>
                                <button
                                    onClick={addExpense}
                                    className="p-2 bg-primary/5 text-primary rounded-lg hover:bg-primary/10 transition-colors flex items-center gap-2 text-sm font-bold"
                                >
                                    <Plus size={16} /> Add Item
                                </button>
                            </div>

                            {expenses.map((expense) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={expense.id}
                                    className="flex gap-4 items-center"
                                >
                                    <input
                                        type="text"
                                        value={expense.name}
                                        onChange={(e) => updateExpense(expense.id, 'name', e.target.value)}
                                        className="flex-1 bg-gray-50 border-0 rounded-xl p-4 text-sm font-medium focus:ring-2 focus:ring-primary/20"
                                    />
                                    <div className="relative w-32">
                                        <input
                                            type="number"
                                            value={expense.amount}
                                            onChange={(e) => updateExpense(expense.id, 'amount', Number(e.target.value))}
                                            className="w-full bg-gray-50 border-0 rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary/20"
                                        />
                                    </div>
                                    <button
                                        onClick={() => removeExpense(expense.id)}
                                        className="p-3 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-gray-50 p-8 rounded-3xl space-y-6 border border-gray-100">
                            <div className="flex items-center gap-2 text-primary">
                                <PieChart size={20} />
                                <h3 className="font-bold uppercase tracking-widest text-xs">Summary Breakdown</h3>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Total Income</span>
                                    <span className="font-bold">{income.toFixed(3)} OMR</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Total Expenses</span>
                                    <span className="font-bold text-red-600">{totalExpenses.toFixed(3)} OMR</span>
                                </div>
                                <div className="h-px bg-gray-200" />
                                <div className="flex justify-between">
                                    <span className="font-bold">Net Margin</span>
                                    <span className={`text-2xl font-black ${margin >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {margin.toFixed(3)} OMR
                                    </span>
                                </div>
                            </div>

                            <div className="pt-4">
                                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-500 ${margin >= 0 ? 'bg-green-500' : 'bg-red-500'}`}
                                        style={{ width: `${Math.min(Math.max((margin / (income || 1)) * 100, 0), 100)}%` }}
                                    />
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2 text-center uppercase font-bold tracking-tighter">Budget Utilization Ratio</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
