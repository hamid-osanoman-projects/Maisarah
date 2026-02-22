'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, ChevronRight, ChevronLeft } from 'lucide-react';

const questions = [
    {
        id: 1,
        question: "Do you have a VAT registration number in Oman?",
        options: ["Yes", "No"],
    },
    {
        id: 2,
        question: "Are you currently using an ERP or accounting software that supports XML generation?",
        options: ["Yes", "No", "Not Sure"],
    },
    {
        id: 3,
        question: "Is your business revenue over 100,000 OMR annually?",
        options: ["Yes", "No"],
    },
    {
        id: 4,
        question: "Have you integrated your system with the TAJ Tax portal yet?",
        options: ["Yes", "Currently Integrated", "No"],
    }
];

export default function EInvoicingQuiz() {
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<string[]>([]);
    const [showResult, setShowResult] = useState(false);

    const handleAnswer = (answer: string) => {
        const newAnswers = [...answers];
        newAnswers[step] = answer;
        setAnswers(newAnswers);

        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            setShowResult(true);
        }
    };

    const getResult = () => {
        if (answers[0] === 'Yes' && answers[1] === 'Yes' && answers[3] === 'Yes') {
            return {
                status: 'Ready',
                icon: <CheckCircle2 className="text-green-500" size={48} />,
                msg: "You are fully prepared for the August 2026 Oman Fawtara rollout.",
                color: "border-green-500/50 bg-green-500/10"
            };
        }
        if (answers[0] === 'No') {
            return {
                status: 'Action Required',
                icon: <XCircle className="text-red-500" size={48} />,
                msg: "VAT registration is likely required before you can comply with E-Invoicing.",
                color: "border-red-500/50 bg-red-500/10"
            };
        }
        return {
            status: 'Partially Ready',
            icon: <AlertTriangle className="text-yellow-500" size={48} />,
            msg: "Urgent action required! You need to upgrade your accounting systems by August 2026.",
            color: "border-yellow-500/50 bg-yellow-500/10"
        };
    };

    return (
        <div className="w-full max-w-xl bg-primary-light border border-accent/20 rounded-2xl p-8 shadow-2xl">
            <AnimatePresence mode="wait">
                {!showResult ? (
                    <motion.div
                        key="quiz"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                    >
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-accent font-bold">Step {step + 1} of {questions.length}</span>
                            <div className="h-2 w-32 bg-primary rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-accent transition-all duration-300"
                                    style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                                />
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold mb-8 font-amiri min-h-[4rem]">
                            {questions[step].question}
                        </h3>

                        <div className="space-y-3">
                            {questions[step].options.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => handleAnswer(option)}
                                    className="w-full text-left p-4 rounded-xl border border-accent/10 hover:border-accent hover:bg-accent/5 transition-all group flex justify-between items-center"
                                >
                                    <span className="font-medium">{option}</span>
                                    <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            ))}
                        </div>

                        {step > 0 && (
                            <button
                                onClick={() => setStep(step - 1)}
                                className="mt-8 text-sm opacity-50 hover:opacity-100 flex items-center gap-1"
                            >
                                <ChevronLeft size={16} /> Back
                            </button>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`text-center p-6 rounded-xl border ${getResult().color}`}
                    >
                        <div className="flex justify-center mb-4">{getResult().icon}</div>
                        <h3 className="text-2xl font-bold mb-2">{getResult().status}</h3>
                        <p className="opacity-80 mb-6">{getResult().msg}</p>
                        <button
                            onClick={() => { setShowResult(false); setStep(0); setAnswers([]); }}
                            className="px-6 py-2 bg-accent text-primary font-bold rounded-lg hover:bg-accent-hover"
                        >
                            Restart Quiz
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
