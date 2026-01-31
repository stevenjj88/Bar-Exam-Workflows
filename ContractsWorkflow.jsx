import React, { useState, useCallback } from 'react';
import { ChevronRight, ChevronDown, CheckCircle, Circle, RotateCcw, BookOpen, Scale, FileText, Shield, AlertTriangle, DollarSign, Users, Sparkles, Zap, Target, Award } from 'lucide-react';

const ContractsWorkflow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [expandedSections, setExpandedSections] = useState({});
  const [showSummary, setShowSummary] = useState(false);

// Moved out of component to avoid recreating on every render
const STEPS = [
  {
    id: 'governing-law',
    title: 'Governing Law',
    emoji: '⚖️',
    icon: Scale,
    color: 'purple',
    question: 'What type of contract is this?',
    mnemonic: {
      title: '🏛️ CL vs 📦 UCC',
      content: 'Think: "SERVICES stay in COURT (Common Law), GOODS get SHIPPED (UCC)"'
    },
    options: [
      { value: 'ucc', label: '📦 Sale of Goods (UCC Article 2)', description: 'Movable, tangible items at time of identification', emoji: '🚚' },
      { value: 'common-law', label: '🏛️ Common Law', description: 'Services, real estate, employment, IP', emoji: '⚖️' },
      { value: 'mixed', label: '🔀 Mixed (Goods + Services)', description: 'Apply "predominant purpose" test', emoji: '🤔' }
    ],
    info: {
      title: '💡 Why This Matters First',
      content: 'UCC and Common Law have DIFFERENT rules for acceptance, modification, and performance. Get this right or your whole analysis goes sideways!'
    }
  },
  {
    id: 'formation-offer',
    title: 'Valid Offer?',
    emoji: '📝',
    icon: FileText,
    color: 'blue',
    question: 'Is there a valid offer?',
    mnemonic: {
      title: '🎯 "I.D.C." - Intent, Definite, Communicated',
      content: 'Every valid offer needs: Intent to be bound + Definite terms + Communicated to offeree'
    },
    options: [
      { value: 'yes', label: '✅ Yes - Valid Offer Exists', description: 'Intent + definite terms + communicated', emoji: '🎯' },
      { value: 'no-intent', label: '❌ No - Lacking Intent', description: 'Jokes, negotiations, or ads (usually)', emoji: '😄' },
      { value: 'no-terms', label: '❌ No - Terms Too Indefinite', description: 'CL: parties, subject, price needed', emoji: '❓' },
      { value: 'terminated', label: '💨 Offer Was Terminated', description: 'Lapse, revocation, rejection, death', emoji: '⏰' }
    ],
    conditionalInfo: {
      ucc: '📦 UCC is FLEXIBLE: Only QUANTITY is essential! Courts can supply reasonable price.',
      'common-law': '🏛️ CL is STRICT: Need parties, subject matter, AND price. Real estate? Add land description!'
    },
    info: {
      title: '🚨 Ads as Offers - The Exception',
      content: 'Ads are usually invitations to deal, BUT can be offers if: (1) Specific as to quantity, AND (2) Specific as to who can accept. Example: "$500 to any student who wins the competition"'
    }
  },
  {
    id: 'offer-irrevocable',
    title: 'Irrevocable?',
    emoji: '🔒',
    icon: Shield,
    color: 'amber',
    question: 'Can the offeror revoke?',
    mnemonic: {
      title: '🔐 "O.F.D.P." - Options, Firm offers, Detrimental reliance, Performance begun',
      content: 'Four ways to LOCK IN an offer!'
    },
    options: [
      { value: 'revocable', label: '🔓 Freely Revocable', description: 'Can revoke anytime before acceptance', emoji: '👋' },
      { value: 'option', label: '🔒 Option Contract (CL)', description: 'Promise + separate consideration = locked', emoji: '💰' },
      { value: 'firm-offer', label: '📝 Firm Offer (UCC §2-205)', description: 'Merchant + signed writing + assurance', emoji: '✍️' },
      { value: 'reliance', label: '🏗️ Detrimental Reliance', description: 'Subcontractor bid scenarios', emoji: '👷' },
      { value: 'performance', label: '🏃 Performance Begun', description: 'Started unilateral K = locked in', emoji: '▶️' }
    ],
    conditionalInfo: {
      ucc: '📦 FIRM OFFER MAGIC: No consideration needed! But MAX 3 MONTHS even if it says longer.',
      'common-law': '🏛️ OPTION = PAY TO PLAY: Must have separate consideration. Rejection during option period? Still valid!'
    },
    info: {
      title: '⚡ Quick Compare',
      content: '• Option (CL): Needs $$$, no time limit\n• Firm Offer (UCC): No $$$, MAX 3 months\n• Reliance: Common in GC/subcontractor bids\n• Performance: Brooklyn Bridge hypo!'
    }
  },
  {
    id: 'formation-acceptance',
    title: 'Valid Acceptance?',
    emoji: '🤝',
    icon: CheckCircle,
    color: 'green',
    question: 'Was the offer properly accepted?',
    mnemonic: {
      title: '🪞 CL = Mirror Image | 📦 UCC = Battle of Forms',
      content: 'Common Law wants a PERFECT MATCH. UCC says "close enough, let\'s deal!"'
    },
    options: [
      { value: 'mirror', label: '🪞 Mirror Image Match (CL)', description: 'Acceptance matches exactly - done!', emoji: '✨' },
      { value: 'counteroffer', label: '🔄 Counteroffer = Rejection', description: 'Different terms kill the original offer', emoji: '💀' },
      { value: 'battle-forms', label: '⚔️ Battle of the Forms (UCC)', description: 'Different terms? Contract still forms!', emoji: '📋' },
      { value: 'performance', label: '🎬 Acceptance by Performance', description: 'Actions speak louder than words', emoji: '🏃' },
      { value: 'silence', label: '🤫 Silence as Acceptance', description: 'Rarely! Prior dealings or benefit retained', emoji: '🙊' }
    ],
    conditionalInfo: {
      ucc: '⚔️ BATTLE OF FORMS (§2-207):\n• Between MERCHANTS: New terms AUTO-INCLUDED unless:\n  1️⃣ Offer limits to its terms\n  2️⃣ Material alteration\n  3️⃣ Offeror objects timely\n• Non-merchant? New terms = mere proposals',
      'common-law': '🪞 MIRROR IMAGE is STRICT:\n• ANY change = rejection + counteroffer\n• "Last Shot Rule": If parties perform anyway, last form sent wins!'
    },
    info: {
      title: '🎯 Material Alteration Examples',
      content: '❌ Material (knocked out): Liability caps, arbitration clauses, warranty disclaimers\n✅ Not Material (stays in): Reasonable shipping terms, interest on overdue invoices'
    }
  },
  {
    id: 'consideration',
    title: 'Consideration?',
    emoji: '💎',
    icon: Scale,
    color: 'indigo',
    question: 'Is there valid consideration?',
    mnemonic: {
      title: '⚖️ "B.L.D." - Bargained-for, Legal Detriment',
      content: 'Promise induces detriment, detriment induces promise - it\'s a TWO-WAY STREET!'
    },
    options: [
      { value: 'yes', label: '✅ Yes - Bargained-for Exchange', description: 'Both sides give something up', emoji: '🤝' },
      { value: 'past', label: '⏮️ No - Past Consideration', description: 'Already did it? Too late!', emoji: '🕰️' },
      { value: 'preexisting', label: '📋 No - Pre-existing Duty', description: 'Already owed it anyway', emoji: '🔁' },
      { value: 'illusory', label: '💨 No - Illusory Promise', description: '"I\'ll buy if I feel like it"', emoji: '🌫️' },
      { value: 'estoppel', label: '🛡️ Promissory Estoppel Saves It', description: 'Promise + reliance + injustice', emoji: '⚡' }
    ],
    conditionalInfo: {
      ucc: '📦 UCC MODIFICATION MAGIC (§2-209):\n🚫 No new consideration needed!\n✅ Just need GOOD FAITH\nExample: Merchant agrees to new price = binding!',
      'common-law': '🏛️ PRE-EXISTING DUTY RULE:\n❌ Can\'t get more $ for what you already owe\n✅ EXCEPTION: Unforeseen circumstances make it fair\nExample: Contractor finds unexpected rock = can renegotiate'
    },
    info: {
      title: '🛡️ Promissory Estoppel Elements',
      content: '1️⃣ Promisor should expect reliance\n2️⃣ Promisee ACTUALLY relies\n3️⃣ Injustice only avoided by enforcement\n\n📖 Classic: "I\'ll give you a loan" → Person demolishes building → Enforceable!'
    }
  },
  {
    id: 'defenses',
    title: 'Defenses?',
    emoji: '🛡️',
    icon: Shield,
    color: 'red',
    question: 'Are there defenses to enforcement?',
    mnemonic: {
      title: '🦵 "MY LEGS" - Statute of Frauds',
      content: 'Marriage, Year (can\'t do in 1), Land, Executor, Goods $500+, Suretyship'
    },
    options: [
      { value: 'none', label: '✅ No Defenses', description: 'Contract is good to go!', emoji: '👍' },
      { value: 'sof', label: '📜 Statute of Frauds', description: 'MY LEGS needs writing!', emoji: '🦵' },
      { value: 'mistake', label: '😵 Mutual Mistake', description: 'Both wrong about existing fact', emoji: '🤷' },
      { value: 'misrep', label: '🎭 Misrepresentation/Fraud', description: 'Lies induced the contract', emoji: '🤥' },
      { value: 'duress', label: '😰 Duress/Undue Influence', description: 'Improper pressure', emoji: '💪' },
      { value: 'unconscionable', label: '😱 Unconscionability', description: 'Shocks the conscience!', emoji: '⚖️' },
      { value: 'capacity', label: '👶 Lack of Capacity', description: 'Minor, mental, intoxicated', emoji: '🍼' },
      { value: 'illegality', label: '🚫 Illegality', description: 'Violates law/public policy', emoji: '⛔' }
    ],
    info: {
      title: '🦵 MY LEGS Breakdown',
      content: '💒 Marriage - contracts in consideration of\n📅 Year - CAN\'T perform within 1 year\n🏠 Land - sale of interest in real property\n⚰️ Executor - promises to pay estate debts personally\n📦 Goods - $500 or more (UCC)\n🤝 Suretyship - answering for another\'s debt\n\n⚡ EXCEPTION: Main Purpose Rule - if surety\'s main purpose is OWN benefit!'
    }
  }
];

const COLOR_CLASSES = {
  purple: { bg: 'bg-purple-500', light: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', gradient: 'from-purple-500 to-purple-600', ring: 'ring-purple-300' },
  blue: { bg: 'bg-blue-500', light: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', gradient: 'from-blue-500 to-blue-600', ring: 'ring-blue-300' },
  amber: { bg: 'bg-amber-500', light: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', gradient: 'from-amber-500 to-amber-600', ring: 'ring-amber-300' },
  green: { bg: 'bg-green-500', light: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', gradient: 'from-green-500 to-green-600', ring: 'ring-green-300' },
  indigo: { bg: 'bg-indigo-500', light: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700', gradient: 'from-indigo-500 to-indigo-600', ring: 'ring-indigo-300' },
  red: { bg: 'bg-red-500', light: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', gradient: 'from-red-500 to-red-600', ring: 'ring-red-300' },
  yellow: { bg: 'bg-yellow-500', light: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', gradient: 'from-yellow-500 to-yellow-600', ring: 'ring-yellow-300' },
  teal: { bg: 'bg-teal-500', light: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', gradient: 'from-teal-500 to-teal-600', ring: 'ring-teal-300' },
  orange: { bg: 'bg-orange-500', light: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', gradient: 'from-orange-500 to-orange-600', ring: 'ring-orange-300' },
  slate: { bg: 'bg-slate-500', light: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-700', gradient: 'from-slate-500 to-slate-600', ring: 'ring-slate-300' },
  emerald: { bg: 'bg-emerald-500', light: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', gradient: 'from-emerald-500 to-emerald-600', ring: 'ring-emerald-300' },
  violet: { bg: 'bg-violet-500', light: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700', gradient: 'from-violet-500 to-violet-600', ring: 'ring-violet-300' },
  pink: { bg: 'bg-pink-500', light: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-700', gradient: 'from-pink-500 to-pink-600', ring: 'ring-pink-300' },
};

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleAnswer = useCallback((stepId, value) => {
    setAnswers(prev => ({
      ...prev,
      [stepId]: value
    }));
  }, []);

  const handleOptionKeyDown = useCallback((e, stepId, value) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleAnswer(stepId, value);
    }
  }, [handleAnswer]);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowSummary(true);
    }
  }; 

  const prevStep = () => {
    if (showSummary) {
      setShowSummary(false);
    } else if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowSummary(false);
    setExpandedSections({});
  };

  const getAnswerLabel = (stepId, value) => {
    const step = STEPS.find(s => s.id === stepId);
    const option = step?.options.find(o => o.value === value);
    return option?.label || value;
  }; 

  const step = STEPS[currentStep];
  const colors = COLOR_CLASSES[step?.color] || COLOR_CLASSES.blue;
  const governingLaw = answers['governing-law'];

  if (showSummary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl">📋</span>
                <h1 className="text-2xl font-bold text-slate-800">Analysis Summary</h1>
              </div>
              <button
                onClick={reset}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-xl transition-all shadow-sm"
              >
                <RotateCcw size={18} />
                Start Over
              </button>
            </div>
            
            <div className="grid gap-3">
              {STEPS.map((s, index) => {
                const answer = answers[s.id];
                const stepColors = COLOR_CLASSES[s.color];
                return (
                  <div 
                    key={s.id}
                    className={`p-4 rounded-xl border-2 transition-all ${answer ? `${stepColors.light} ${stepColors.border}` : 'bg-slate-50 border-slate-200'}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{s.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-slate-800">{s.title}</h3>
                        <p className={`text-sm mt-1 truncate ${answer ? `${stepColors.text} font-medium` : 'text-slate-500 italic'}`}>
                          {answer ? getAnswerLabel(s.id, answer) : 'Not answered'}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setCurrentStep(index);
                          setShowSummary(false);
                        }}
                        className={`text-sm px-3 py-1 rounded-lg ${stepColors.light} ${stepColors.text} hover:opacity-80`}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border-2 border-blue-200">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="text-blue-600" size={24} />
                <h3 className="font-bold text-blue-900 text-lg">🎯 Key Analysis Points</h3>
              </div>
              <div className="space-y-3 text-sm">
                {answers['governing-law'] && (
                  <div className="flex items-start gap-2">
                    <span className="text-lg">⚖️</span>
                    <p className="text-blue-800">
                      <strong>Governing Law:</strong> {answers['governing-law'] === 'ucc' ? '📦 UCC Article 2 (sale of goods)' : answers['governing-law'] === 'common-law' ? '🏛️ Common Law (services/real estate)' : '🔀 Mixed - apply predominant purpose test'}
                    </p>
                  </div>
                )}
                {answers['defenses'] && answers['defenses'] !== 'none' && (
                  <div className="flex items-start gap-2">
                    <span className="text-lg">🛡️</span>
                    <p className="text-blue-800">
                      <strong>Defense Issue:</strong> Analyze {getAnswerLabel('defenses', answers['defenses'])}
                    </p>
                  </div>
                )}
                {answers['performance'] && (
                  <div className="flex items-start gap-2">
                    <span className="text-lg">⚡</span>
                    <p className="text-blue-800">
                      <strong>Performance:</strong> {getAnswerLabel('performance', answers['performance'])}
                    </p>
                  </div>
                )}
                {answers['remedies'] && (
                  <div className="flex items-start gap-2">
                    <span className="text-lg">💰</span>
                    <p className="text-blue-800">
                      <strong>Remedy:</strong> {getAnswerLabel('remedies', answers['remedies'])}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
            📜 Contracts Analysis Workflow
          </h1>
          <p className="text-slate-600">Bar Exam Master Framework ⚖️</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 bg-white rounded-xl p-4 shadow-sm">
          <div className="flex justify-between text-sm text-slate-600 mb-2">
            <span className="font-medium">Step {currentStep + 1} of {STEPS.length}</span>
            <span className="font-medium">{Math.round(((currentStep + 1) / STEPS.length) * 100)}% Complete 🎯</span>
          </div>
          <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${colors.gradient} transition-all duration-500 ease-out`}
              style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Navigation Pills */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {STEPS.map((s, index) => {
            const isCompleted = answers[s.id];
            const isCurrent = index === currentStep;
            const stepColors = COLOR_CLASSES[s.color];
            return (
              <button
                key={s.id}
                onClick={() => setCurrentStep(index)}
                aria-label={s.title}
                aria-current={isCurrent ? 'step' : undefined}
                className={`w-10 h-10 rounded-full text-sm font-bold transition-all transform hover:scale-110 shadow-sm ${
                  isCurrent 
                    ? `bg-gradient-to-r ${stepColors.gradient} text-white ring-4 ring-offset-2 ${stepColors.ring}` 
                    : isCompleted 
                      ? `${stepColors.light} ${stepColors.text} border-2 ${stepColors.border}` 
                      : 'bg-white text-slate-400 border-2 border-slate-200 hover:border-slate-300'
                }`}
                title={s.title}
              >
                {isCompleted && !isCurrent ? '✓' : s.emoji}
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Step Header */}
          <div className={`bg-gradient-to-r ${colors.gradient} p-6 text-white`}>
            <div className="flex items-center gap-4">
              <div className="text-5xl">{step.emoji}</div>
              <div>
                <div className="text-white/80 text-sm font-medium">Step {currentStep + 1}</div>
                <h2 id={`step-${step.id}-title`} className="text-2xl font-bold">{step.title}</h2>
                <p className="text-white/90 mt-1">{step.question}</p>
              </div>
            </div>
          </div>

          {/* Mnemonic Banner */}
          {step.mnemonic && (
            <div className={`${colors.light} border-b-2 ${colors.border} p-4`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl">🧠</span>
                <div>
                  <h4 className={`font-bold ${colors.text}`}>{step.mnemonic.title}</h4>
                  <p className="text-sm text-slate-600 mt-1">{step.mnemonic.content}</p>
                </div>
              </div>
            </div>
          )}

          {/* Options */}
          <div className="p-6">
            <div className="space-y-3" role="radiogroup" aria-labelledby={`step-${step.id}-title`}>
              {step.options.map((option) => {
                const isSelected = answers[step.id] === option.value;
                return (
                  <button
                    key={option.value}
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={option.label}
                    tabIndex={isSelected ? 0 : -1}
                    onKeyDown={(e) => handleOptionKeyDown(e, step.id, option.value)}
                    onClick={() => handleAnswer(step.id, option.value)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all transform hover:scale-[1.01] ${
                      isSelected 
                        ? `${colors.border} ${colors.light} shadow-md` 
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{option.emoji}</span>
                      <div className="flex-1">
                        <div className={`font-semibold ${isSelected ? colors.text : 'text-slate-800'}`}>
                          {option.label}
                        </div>
                        <div className={`text-sm mt-1 ${isSelected ? 'text-slate-600' : 'text-slate-500'}`}>
                          {option.description}
                        </div>
                      </div>
                      <div className={`mt-1 ${isSelected ? colors.text : 'text-slate-300'}`}>
                        {isSelected ? <CheckCircle size={24} /> : <Circle size={24} />}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Conditional Info based on governing law */}
            {step.conditionalInfo && governingLaw && step.conditionalInfo[governingLaw] && (
              <div className={`mt-6 p-4 rounded-xl border-2 ${governingLaw === 'ucc' ? 'bg-blue-50 border-blue-200' : 'bg-amber-50 border-amber-200'}`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{governingLaw === 'ucc' ? '📦' : '🏛️'}</span>
                  <div>
                    <h4 className={`font-bold ${governingLaw === 'ucc' ? 'text-blue-900' : 'text-amber-900'}`}>
                      {governingLaw === 'ucc' ? 'UCC Rule' : 'Common Law Rule'}
                    </h4>
                    <p className={`text-sm mt-1 whitespace-pre-line ${governingLaw === 'ucc' ? 'text-blue-800' : 'text-amber-800'}`}>
                      {step.conditionalInfo[governingLaw]}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Info Section */}
            {step.info && (
              <div className="mt-6">
                <button
                  onClick={() => toggleSection(step.id)}
                  className={`flex items-center gap-2 ${colors.text} hover:opacity-80 font-semibold transition-all`}
                >
                  {expandedSections[step.id] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                  <BookOpen size={20} />
                  {step.info.title}
                </button>
                {expandedSections[step.id] && (
                  <div className={`mt-3 p-4 rounded-xl ${colors.light} border-2 ${colors.border}`}>
                    <p className="text-sm text-slate-700 whitespace-pre-line">{step.info.content}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="p-6 bg-slate-50 border-t-2 border-slate-100 flex flex-wrap gap-3 justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all ${
                currentStep === 0 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-white text-slate-700 hover:bg-slate-100 shadow-sm border-2 border-slate-200'
              }`}
            >
              ← Previous
            </button>
            <button
              onClick={reset}
              className="px-5 py-2.5 rounded-xl font-semibold bg-white text-slate-700 hover:bg-slate-100 shadow-sm border-2 border-slate-200 transition-all"
            >
              🔄 Reset
            </button>
            <button
              onClick={nextStep}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold bg-gradient-to-r ${colors.gradient} text-white hover:opacity-90 shadow-lg transition-all transform hover:scale-105`}
            >
              {currentStep === STEPS.length - 1 ? '📋 View Summary' : 'Next →'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-slate-500 text-sm">
          💡 Tip: Click any step number to jump directly to that section
        </div>
      </div>
    </div>
  );
};

export default ContractsWorkflow;
