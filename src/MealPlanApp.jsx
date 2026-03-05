import React, { useState } from 'react';
import { ChefHat, ShoppingCart, Calendar, Check, Clock, Dumbbell, Coffee, Sun, Moon, Apple } from 'lucide-react';

export default function MealPlanApp() {
  const [activeTab, setActiveTab] = useState('today');
  const [checkedItems, setCheckedItems] = useState({});
  const [currentDay, setCurrentDay] = useState(1);

  const toggleCheck = (category, item) => {
    const key = `${category}-${item}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isChecked = (category, item) => checkedItems[`${category}-${item}`];

  const groceryList = {
    protein: [
      '2.5 lbs chicken breast',
      '2 lbs flank steak or chuck roast',
      '1 lb salmon (2 filets)',
      '2 dozen eggs',
      '1 carton liquid egg whites',
      '2 large Fage 0% Greek yogurt',
      '1 cottage cheese container',
      'Protein powder'
    ],
    produce: [
      'Bag of spinach',
      'Container mixed greens',
      '2 heads broccoli',
      '1 bunch asparagus',
      '4 bell peppers',
      '1 onion',
      '1 head garlic',
      '4 avocados',
      '3 limes',
      '2 tomatoes'
    ],
    pantry: [
      '1 lb dry black beans (or 2 cans)',
      '1 can diced tomatoes',
      '1 box chicken broth',
      '1 jar salsa',
      'Cumin',
      'Chili powder',
      'Paprika',
      'Garlic powder'
    ],
    other: [
      'Olive oil',
      'Almonds (small bag)',
      'Everything bagel seasoning'
    ]
  };

  const mealPlan = {
    1: {
      day: 'Day 1',
      training: 'VO2 Max',
      includeCarbs: true,
      meals: {
        breakfast: {
          title: '3 Hard Boiled Eggs + Egg Whites',
          items: ['3 hard boiled eggs', '1 cup egg whites (scrambled)', '1/2 avocado', 'Handful spinach', 'Everything bagel seasoning'],
          protein: 50,
          calories: 450
        },
        lunch: {
          title: 'Shredded Chicken Power Bowl',
          items: ['8 oz shredded chicken', '1/2 cup black beans', 'Big handful mixed greens', '1/2 avocado', 'Salsa', 'Squeeze of lime'],
          protein: 55,
          calories: 520
        },
        snack: {
          title: 'Greek Yogurt + Almonds',
          items: ['1 cup Fage 0% Greek yogurt', 'Small handful almonds'],
          protein: 25,
          calories: 220
        },
        dinner: {
          title: 'Pan-Seared Salmon + Broccoli',
          items: ['8 oz salmon filet (4 min per side)', 'Large portion roasted broccoli', '1/2 cup rice (training day)'],
          protein: 60,
          calories: 550
        }
      }
    },
    2: {
      day: 'Day 2',
      training: 'Rest / Walk',
      includeCarbs: false,
      meals: {
        breakfast: {
          title: '3 Hard Boiled Eggs + Egg Whites',
          items: ['3 hard boiled eggs', '1 cup egg whites (scrambled)', '1/2 avocado', 'Handful spinach', 'Everything bagel seasoning'],
          protein: 50,
          calories: 450
        },
        lunch: {
          title: 'Shredded Chicken Power Bowl',
          items: ['8 oz shredded chicken', '1/2 cup black beans', 'Big handful mixed greens', '1/2 avocado', 'Salsa', 'Squeeze of lime'],
          protein: 55,
          calories: 520
        },
        snack: {
          title: 'Cottage Cheese',
          items: ['1 cup cottage cheese'],
          protein: 25,
          calories: 180
        },
        dinner: {
          title: 'Grilled Steak + Asparagus',
          items: ['8 oz sirloin or flank steak', 'Large portion roasted asparagus', 'No starchy carbs (rest day)'],
          protein: 60,
          calories: 480
        }
      }
    },
    3: {
      day: 'Day 3',
      training: 'Zone 2',
      includeCarbs: true,
      meals: {
        breakfast: {
          title: '3 Hard Boiled Eggs + Egg Whites',
          items: ['3 hard boiled eggs', '1 cup egg whites (scrambled)', '1/2 avocado', 'Handful spinach', 'Everything bagel seasoning'],
          protein: 50,
          calories: 450
        },
        lunch: {
          title: 'Carne Asada Power Bowl',
          items: ['6 oz carne asada beef', '1/2 cup black beans', 'Roasted peppers', 'Mixed greens', '1/2 avocado', 'Lime'],
          protein: 55,
          calories: 540
        },
        snack: {
          title: 'Greek Yogurt + Almonds',
          items: ['1 cup Fage 0% Greek yogurt', 'Small handful almonds'],
          protein: 25,
          calories: 220
        },
        dinner: {
          title: 'Shredded Chicken + Broccoli',
          items: ['8 oz shredded chicken', 'Large portion roasted broccoli', '1/2 sweet potato (training day)'],
          protein: 55,
          calories: 500
        }
      }
    },
    4: {
      day: 'Day 4',
      training: 'Outdoor Climb',
      includeCarbs: true,
      meals: {
        breakfast: {
          title: '3 Hard Boiled Eggs + Egg Whites',
          items: ['3 hard boiled eggs', '1 cup egg whites (scrambled)', '1/2 avocado', 'Handful spinach', 'Everything bagel seasoning'],
          protein: 50,
          calories: 450
        },
        lunch: {
          title: 'Carne Asada Power Bowl',
          items: ['6 oz carne asada beef', '1/2 cup black beans', 'Roasted peppers', 'Mixed greens', '1/2 avocado', 'Lime'],
          protein: 55,
          calories: 540
        },
        snack: {
          title: 'Protein Shake',
          items: ['1 scoop protein powder', 'Water or almond milk'],
          protein: 25,
          calories: 130
        },
        dinner: {
          title: 'Pan-Seared Salmon + Veggies',
          items: ['8 oz salmon filet', 'Roasted broccoli and asparagus', '1/2 cup rice (training day)'],
          protein: 60,
          calories: 550
        }
      }
    }
  };

  const prepInstructions = [
    {
      title: 'Prep #1: Shredded Chicken + Hard Boiled Eggs',
      time: '30 min',
      steps: [
        'Add 2.5 lbs chicken breast to Instant Pot',
        'Add 1 cup chicken broth',
        'Season with salt, pepper, garlic powder, paprika',
        'Place 12 eggs on trivet above chicken',
        'High pressure 12 minutes',
        'Natural release 10 minutes',
        'Remove eggs to ice bath',
        'Shred chicken with two forks',
        'Store separately in containers'
      ],
      yield: '~10 servings chicken, 12 eggs'
    },
    {
      title: 'Prep #2: Carne Asada Style Beef',
      time: '50 min',
      steps: [
        'Cube 2 lbs flank steak or chuck',
        'Add to Instant Pot with 1 can diced tomatoes',
        'Add 1/2 diced onion and 3 cloves garlic',
        'Add 1 tbsp each: cumin, chili powder, oregano',
        'Add juice of 1 lime',
        'High pressure 35 minutes',
        'Natural release 15 minutes',
        'Shred or leave chunked'
      ],
      yield: '~8 servings beef'
    },
    {
      title: 'Prep #3: Black Beans',
      time: '35 min',
      steps: [
        'Add 1 lb dry black beans to Instant Pot',
        'Cover with water (2 inches above beans)',
        'Add salt',
        'High pressure 25 minutes',
        'Natural release',
        'Drain and store'
      ],
      yield: '~8 servings beans'
    }
  ];

  const dailyTotals = mealPlan[currentDay];
  const totalProtein = Object.values(dailyTotals.meals).reduce((sum, meal) => sum + meal.protein, 0);
  const totalCalories = Object.values(dailyTotals.meals).reduce((sum, meal) => sum + meal.calories, 0);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-6">
        <h1 className="text-2xl font-bold mb-1">Comeback Fuel</h1>
        <p className="text-orange-100 text-sm">High protein meal plan &bull; 200g+ daily</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-700">
        {[
          { id: 'today', label: 'Today', icon: Calendar },
          { id: 'prep', label: 'Meal Prep', icon: ChefHat },
          { id: 'shop', label: 'Shopping', icon: ShoppingCart }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-orange-400 border-b-2 border-orange-400 bg-slate-800/50'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-4 pb-24">
        {/* Today Tab */}
        {activeTab === 'today' && (
          <div>
            {/* Day Selector */}
            <div className="flex gap-2 mb-4">
              {[1, 2, 3, 4].map(day => (
                <button
                  key={day}
                  onClick={() => setCurrentDay(day)}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                    currentDay === day
                      ? 'bg-orange-500 text-white'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  Day {day}
                </button>
              ))}
            </div>

            {/* Day Info */}
            <div className="bg-slate-800 rounded-xl p-4 mb-4">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h2 className="text-lg font-bold">{mealPlan[currentDay].day}</h2>
                  <div className="flex items-center gap-2 text-sm">
                    <Dumbbell className="w-4 h-4 text-orange-400" />
                    <span className="text-slate-400">{mealPlan[currentDay].training}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  mealPlan[currentDay].includeCarbs
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-slate-700 text-slate-400'
                }`}>
                  {mealPlan[currentDay].includeCarbs ? 'Include Carbs' : 'Low Carb'}
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1 bg-slate-700/50 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-orange-400">{totalProtein}g</div>
                  <div className="text-xs text-slate-400">Protein</div>
                </div>
                <div className="flex-1 bg-slate-700/50 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-white">{totalCalories}</div>
                  <div className="text-xs text-slate-400">Calories</div>
                </div>
                <div className="flex-1 bg-slate-700/50 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-blue-400">4</div>
                  <div className="text-xs text-slate-400">Meals</div>
                </div>
              </div>
            </div>

            {/* Meals */}
            <div className="space-y-3">
              {Object.entries(mealPlan[currentDay].meals).map(([mealType, meal]) => {
                const icons = {
                  breakfast: Sun,
                  lunch: Apple,
                  snack: Coffee,
                  dinner: Moon
                };
                const Icon = icons[mealType];
                const mealKey = `day${currentDay}-${mealType}`;
                const isComplete = isChecked('meal', mealKey);

                return (
                  <div
                    key={mealType}
                    className={`bg-slate-800 rounded-xl p-4 border-l-4 transition-all ${
                      isComplete ? 'border-green-500 opacity-60' : 'border-orange-500'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isComplete ? 'bg-green-500/20' : 'bg-orange-500/20'
                        }`}>
                          <Icon className={`w-5 h-5 ${isComplete ? 'text-green-400' : 'text-orange-400'}`} />
                        </div>
                        <div>
                          <div className="text-xs text-slate-400 uppercase tracking-wide">{mealType}</div>
                          <div className={`font-semibold ${isComplete ? 'line-through text-slate-500' : ''}`}>
                            {meal.title}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleCheck('meal', mealKey)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isComplete
                            ? 'bg-green-500 text-white'
                            : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                    <ul className="space-y-1 mb-3">
                      {meal.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-slate-400 flex items-center gap-2">
                          <span className="w-1 h-1 bg-slate-600 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-4 text-xs">
                      <span className="text-orange-400 font-medium">{meal.protein}g protein</span>
                      <span className="text-slate-500">{meal.calories} cal</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Prep Tab */}
        {activeTab === 'prep' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-orange-500/20 to-orange-600/10 rounded-xl p-4 border border-orange-500/30">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-orange-400" />
                <span className="font-semibold">Total Prep Time: ~2 hours</span>
              </div>
              <p className="text-sm text-slate-400">Do all prep on Day 1. Meals ready for the whole week.</p>
            </div>

            {prepInstructions.map((prep, idx) => {
              const prepKey = `prep-${idx}`;
              const isComplete = isChecked('prep', prepKey);

              return (
                <div
                  key={idx}
                  className={`bg-slate-800 rounded-xl p-4 transition-all ${
                    isComplete ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className={`font-bold ${isComplete ? 'line-through text-slate-500' : ''}`}>
                        {prep.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <Clock className="w-4 h-4" />
                        {prep.time}
                      </div>
                    </div>
                    <button
                      onClick={() => toggleCheck('prep', prepKey)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isComplete
                          ? 'bg-green-500 text-white'
                          : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                  <ol className="space-y-2 mb-3">
                    {prep.steps.map((step, stepIdx) => (
                      <li key={stepIdx} className="text-sm text-slate-400 flex items-start gap-2">
                        <span className="w-5 h-5 bg-slate-700 rounded-full flex items-center justify-center text-xs text-slate-500 shrink-0 mt-0.5">
                          {stepIdx + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                  <div className="bg-slate-700/50 rounded-lg px-3 py-2 text-sm">
                    <span className="text-slate-400">Yield:</span>{' '}
                    <span className="text-orange-400 font-medium">{prep.yield}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Shopping Tab */}
        {activeTab === 'shop' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-500/20 to-blue-600/10 rounded-xl p-4 border border-blue-500/30">
              <div className="flex items-center gap-2 mb-1">
                <ShoppingCart className="w-5 h-5 text-blue-400" />
                <span className="font-semibold">Sprouts Shopping List</span>
              </div>
              <p className="text-sm text-slate-400">
                {Object.values(groceryList).flat().filter(item =>
                  !isChecked('grocery', item)
                ).length} items remaining
              </p>
            </div>

            {Object.entries(groceryList).map(([category, items]) => (
              <div key={category} className="bg-slate-800 rounded-xl p-4">
                <h3 className="font-bold capitalize mb-3 text-slate-300">{category}</h3>
                <div className="space-y-2">
                  {items.map((item, idx) => {
                    const itemChecked = isChecked('grocery', item);
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleCheck('grocery', item)}
                        className={`w-full flex items-center gap-3 p-2 rounded-lg transition-all text-left ${
                          itemChecked
                            ? 'bg-green-500/10'
                            : 'bg-slate-700/50 hover:bg-slate-700'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          itemChecked
                            ? 'bg-green-500 text-white'
                            : 'bg-slate-600'
                        }`}>
                          {itemChecked && <Check className="w-4 h-4" />}
                        </div>
                        <span className={`text-sm ${
                          itemChecked ? 'line-through text-slate-500' : 'text-slate-300'
                        }`}>
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Stats Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 p-4">
        <div className="flex justify-between items-center">
          <div className="text-center">
            <div className="text-lg font-bold text-orange-400">200g+</div>
            <div className="text-xs text-slate-400">Daily Protein</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-white">1,800-2,000</div>
            <div className="text-xs text-slate-400">Daily Calories</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-400">-52 lbs</div>
            <div className="text-xs text-slate-400">Progress</div>
          </div>
        </div>
      </div>
    </div>
  );
}
