import BudgetPlanner from '@/components/interactive/BudgetPlanner';

export default function BudgetPage() {
    return (
        <div className="min-h-screen pt-40 pb-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-8">
                <div className="mb-12 text-center">
                    <h1 className="text-5xl font-bold font-amiri text-primary mb-4">Financial Budget Tools</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto font-cairo">
                        Plan your business expenses and revenue with our professional planning tool designed for the Omani regulatory environment.
                    </p>
                </div>

                <BudgetPlanner />

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-sm opacity-60">
                    <div className="p-6">
                        <h3 className="font-bold mb-2">Secure Calculation</h3>
                        <p>All data is processed locally in your browser. No financial data is stored on our servers.</p>
                    </div>
                    <div className="p-6">
                        <h3 className="font-bold mb-2">Oman Ready</h3>
                        <p>Aligned with standard reporting practices in the Sultanate for SMEs.</p>
                    </div>
                    <div className="p-6">
                        <h3 className="font-bold mb-2">Expert Review</h3>
                        <p>Need a professional audit of your budget? Contact our team for a consultation.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
