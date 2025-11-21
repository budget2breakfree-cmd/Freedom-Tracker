import React, { useState } from ‘react’;
import { Check, Calendar, DollarSign, Target, Settings, Trophy } from ‘lucide-react’;

const DecemberFreedomTracker = () => {
const [checkedItems, setCheckedItems] = useState({});

const toggleCheck = (id) => {
setCheckedItems(prev => ({
…prev,
[id]: !prev[id]
}));
};

const weeks = [
{
week: “Week 1”,
title: “Face The Truth”,
icon: Calendar,
color: “bg-purple-100”,
borderColor: “border-purple-400”,
textColor: “text-purple-800”,
items: [
{ id: “w1-1”, task: “Download all 2025 bank statements” },
{ id: “w1-2”, task: “Total ALL spending from January-November 2025” },
{ id: “w1-3”, task: “Calculate total current debt (credit cards + loans)” },
{ id: “w1-4”, task: “Check credit score (Credit Karma/free tool)” },
{ id: “w1-5”, task: “List ALL subscriptions (including forgotten ones)” },
{ id: “w1-6”, task: “Write down 2025 financial wins & lessons” }
]
},
{
week: “Week 2-3”,
title: “Holiday Survival Mode”,
icon: DollarSign,
color: “bg-orange-100”,
borderColor: “border-orange-400”,
textColor: “text-orange-800”,
items: [
{ id: “w2-1”, task: “Set TOTAL holiday budget: $________” },
{ id: “w2-2”, task: “List everyone you’re buying gifts for” },
{ id: “w2-3”, task: “Set per-person gift budget (max $50-100)” },
{ id: “w2-4”, task: “Withdraw cash for all holiday spending” },
{ id: “w2-5”, task: “Hide/freeze credit cards (no holiday debt!)” },
{ id: “w2-6”, task: “Practice saying ‘no’ to expensive plans” },
{ id: “w2-7”, task: “Plan DIY/budget-friendly alternatives” },
{ id: “w2-8”, task: “Track every holiday dollar spent” }
]
},
{
week: “Week 4”,
title: “Final Money Push”,
icon: Target,
color: “bg-green-100”,
borderColor: “border-green-400”,
textColor: “text-green-800”,
items: [
{ id: “w4-1”, task: “Sell unused items (goal: $300-500)” },
{ id: “w4-2”, task: “List items on Facebook Marketplace/Poshmark” },
{ id: “w4-3”, task: “Pick up extra shifts/overtime if available” },
{ id: “w4-4”, task: “Complete side hustle work/gigs” },
{ id: “w4-5”, task: “Pause ALL non-essential spending” },
{ id: “w4-6”, task: “Redirect any bonuses to savings” },
{ id: “w4-7”, task: “Calculate total money earned this week” }
]
},
{
week: “Week 5”,
title: “Automate Everything”,
icon: Settings,
color: “bg-blue-100”,
borderColor: “border-blue-400”,
textColor: “text-blue-800”,
items: [
{ id: “w5-1”, task: “Set up auto-transfer to savings (even $50/paycheck)” },
{ id: “w5-2”, task: “Schedule automatic bill payments” },
{ id: “w5-3”, task: “Open investment account (Fidelity/Vanguard/Schwab)” },
{ id: “w5-4”, task: “Unsubscribe from ALL shopping emails” },
{ id: “w5-5”, task: “Delete shopping apps from phone” },
{ id: “w5-6”, task: “Remove saved credit card info from websites” },
{ id: “w5-7”, task: “Set up budget tracking system for 2026” }
]
},
{
week: “Week 6”,
title: “2026 Vision & Goals”,
icon: Trophy,
color: “bg-yellow-100”,
borderColor: “border-yellow-400”,
textColor: “text-yellow-800”,
items: [
{ id: “w6-1”, task: “Calculate total saved in December” },
{ id: “w6-2”, task: “Write 3 specific money goals for 2026” },
{ id: “w6-3”, task: “Set monthly savings target for 2026” },
{ id: “w6-4”, task: “Plan first investment for January 2026” },
{ id: “w6-5”, task: “Review and celebrate December wins” },
{ id: “w6-6”, task: “Share accountability post/story” },
{ id: “w6-7”, task: “Commit to 2026 freedom journey” }
]
}
];

const totalItems = weeks.reduce((acc, week) => acc + week.items.length, 0);
const completedItems = Object.values(checkedItems).filter(Boolean).length;
const progressPercentage = Math.round((completedItems / totalItems) * 100);

return (
<div className="max-w-4xl mx-auto p-6 bg-gradient-to-br from-purple-50 to-blue-50 min-h-screen">
{/* Header */}
<div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
<div className="text-center">
<h1 className="text-4xl font-bold text-gray-800 mb-2">
December Freedom Tracker
</h1>
<p className="text-xl text-gray-600 mb-4">
6 Weeks to Break Free Before 2026
</p>
<div className="text-sm text-gray-500 mb-6">
@budgettobreakfree
</div>

```
      {/* Progress Bar */}
      <div className="max-w-md mx-auto">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span className="font-bold">{completedItems}/{totalItems} tasks ({progressPercentage}%)</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-purple-500 to-blue-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
    </div>
  </div>

  {/* Week Sections */}
  {weeks.map((week) => {
    const Icon = week.icon;
    const weekCompleted = week.items.filter(item => checkedItems[item.id]).length;
    const weekTotal = week.items.length;
    
    return (
      <div key={week.week} className={`${week.color} rounded-2xl p-6 mb-6 border-2 ${week.borderColor}`}>
        {/* Week Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`${week.color} p-3 rounded-xl border-2 ${week.borderColor}`}>
              <Icon className={`w-6 h-6 ${week.textColor}`} />
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${week.textColor}`}>
                {week.week}
              </h2>
              <p className={`text-lg ${week.textColor} opacity-80`}>
                {week.title}
              </p>
            </div>
          </div>
          <div className={`text-sm font-semibold ${week.textColor} bg-white px-3 py-1 rounded-full`}>
            {weekCompleted}/{weekTotal}
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-3">
          {week.items.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleCheck(item.id)}
              className={`bg-white rounded-lg p-4 cursor-pointer transition-all hover:shadow-md border-2 ${
                checkedItems[item.id] ? week.borderColor : 'border-transparent'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`flex-shrink-0 w-6 h-6 rounded border-2 ${
                  checkedItems[item.id] 
                    ? `${week.borderColor} bg-gradient-to-br from-purple-500 to-blue-500` 
                    : 'border-gray-300'
                } flex items-center justify-center transition-all`}>
                  {checkedItems[item.id] && (
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  )}
                </div>
                <span className={`flex-1 ${
                  checkedItems[item.id] 
                    ? 'line-through text-gray-500' 
                    : 'text-gray-800'
                } transition-all`}>
                  {item.task}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  })}

  {/* Footer */}
  <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-xl p-8 text-white text-center">
    <h3 className="text-2xl font-bold mb-4">
      Your January 1, 2026 Declaration
    </h3>
    <p className="text-lg mb-6 leading-relaxed">
      "I refuse to enter 2026 the same way I entered 2025.<br/>
      I'm using these 6 weeks to break free."
    </p>
    <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
      <p className="font-semibold mb-2">Complete all tasks and you'll wake up January 1 with:</p>
      <ul className="text-left max-w-md mx-auto space-y-2">
        <li>✅ Zero holiday debt</li>
        <li>✅ Emergency fund started</li>
        <li>✅ Automated savings active</li>
        <li>✅ Clear 2026 goals</li>
        <li>✅ 6 weeks ahead of everyone else</li>
      </ul>
    </div>
    <div className="mt-6 text-sm opacity-90">
      Share your progress: @budgettobreakfree
    </div>
  </div>
</div>
```

);
};

export default DecemberFreedomTracker;
